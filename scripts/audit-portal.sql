-- Read-only review for the project owner. Returns schema metadata only.
begin read only;
set local statement_timeout = '5s';

select c.relname, c.relrowsecurity as rls_enabled, c.relforcerowsecurity as force_rls,
       roles.role_name,
       has_table_privilege(roles.role_name, c.oid, 'SELECT') as can_select,
       has_table_privilege(roles.role_name, c.oid, 'INSERT') as can_insert,
       has_table_privilege(roles.role_name, c.oid, 'UPDATE') as can_update,
       has_table_privilege(roles.role_name, c.oid, 'DELETE') as can_delete
from pg_catalog.pg_class c
cross join (values ('anon'), ('authenticated'), ('service_role')) as roles(role_name)
where c.relnamespace = 'public'::regnamespace and c.relname in ('students', 'admin_profiles', 'settings')
order by 1, 4;

select tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_catalog.pg_policies
where schemaname = 'public' and tablename in ('students', 'admin_profiles', 'settings')
order by tablename, cmd, policyname;

select tablename, indexname, indexdef
from pg_catalog.pg_indexes
where schemaname = 'public' and tablename in ('students', 'admin_profiles', 'settings')
order by tablename, indexname;

select conrelid::regclass as table_name, conname, pg_get_constraintdef(oid) as definition
from pg_catalog.pg_constraint
where conrelid in ('public.students'::regclass, 'public.admin_profiles'::regclass)
order by 1, 2;
-- Verify who can list or remove shared public media. No object names or contents.
select policyname, roles, cmd, qual, with_check
from pg_catalog.pg_policies
where schemaname = 'storage' and tablename = 'objects'
order by cmd, policyname;
rollback;
