#!/usr/bin/env node
import assert from 'node:assert/strict';

const BASE_URL = (process.env.BASE_URL || process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');

const EXPECTED_PATHS = [
  '/',
  '/programs',
  '/pricing',
  '/book',
  '/teachers',
  '/teachers/ahmed-yahya-zakaria',
  '/teachers/mohamed-badr',
  '/teachers/hamada-attia-nady',
  '/programs/quran-tajweed',
  '/programs/arabic-grammar',
  '/programs/islamic-fiqh',
  '/blog/history-of-quranic-recitations',
];

const FORBIDDEN_PATHS = ['/programs/quran', '/programs/arabic', '/programs/islamic', '/thank-you', '/en/'];

async function main() {
  const res = await fetch(`${BASE_URL}/sitemap.xml`);
  assert.equal(res.status, 200, `Expected 200 for /sitemap.xml, got ${res.status}`);
  const xml = await res.text();

  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  const lastmods = [...xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1].trim());

  assert.ok(locs.length > 0, 'Sitemap must contain at least one <loc> URL');
  const uniqueLastmods = new Set(lastmods);
  assert.ok(uniqueLastmods.size > 5, `Sitemap <lastmod> timestamps look too uniform (${uniqueLastmods.size} distinct)`);

  for (const forbidden of FORBIDDEN_PATHS) {
    const hit = locs.find((u) => {
      const path = new URL(u).pathname;
      return forbidden.endsWith('/') ? path.startsWith(forbidden) : path === forbidden;
    });
    assert.ok(!hit, `Forbidden redirect/noindex URL found in sitemap: ${hit}`);
  }

  for (const required of EXPECTED_PATHS) {
    const found = locs.some((u) => new URL(u).pathname === required);
    assert.ok(found, `Expected URL missing from sitemap: ${required}`);
  }

  const failures = [];
  for (const loc of locs) {
    const targetPath = new URL(loc).pathname + new URL(loc).search;
    const probeUrl = `${BASE_URL}${targetPath}`;
    const pageRes = await fetch(probeUrl, { redirect: 'manual' });
    if (pageRes.status !== 200) {
      failures.push(`${probeUrl} -> HTTP ${pageRes.status}`);
    }
  }

  if (failures.length > 0) {
    console.error('Sitemap verification failed for URLs:\n' + failures.join('\n'));
    process.exit(1);
  }

  console.log(`VERIFIED ${locs.length} sitemap URLs return HTTP 200 with zero redirects (${uniqueLastmods.size} distinct lastmods).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
