// Downloads the OpenAPI document from a running API into packages/api-client/openapi.json.
// Usage: API_URL=http://localhost:8080 node scripts/fetch-openapi.mjs   (then `pnpm --filter @medibyte/api-client generate`)
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const apiUrl = (process.env.API_URL ?? 'http://localhost:8080').replace(/\/$/, '');
const out = fileURLToPath(new URL('../packages/api-client/openapi.json', import.meta.url));

const res = await fetch(`${apiUrl}/v3/api-docs`);
if (!res.ok) {
  console.error(`Failed to fetch ${apiUrl}/v3/api-docs: ${res.status}. Is the API running? (pnpm stack:up)`);
  process.exit(1);
}
const spec = await res.json();
// Stable output for clean diffs: servers depend on how the API was reached, so drop them.
delete spec.servers;
await writeFile(out, `${JSON.stringify(spec, null, 2)}\n`);
console.log(`Wrote ${out}`);
