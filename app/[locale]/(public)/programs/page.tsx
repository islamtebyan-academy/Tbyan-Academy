import { ProgramsCatalog, programsMetadata, type ProgramsProps } from './catalog';

export const revalidate = 86400;

export function generateMetadata(props: ProgramsProps) {
  return programsMetadata(props);
}

export default function ProgramsPage(props: ProgramsProps) {
  return <ProgramsCatalog {...props} />;
}
