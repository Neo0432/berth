// Saves the backend's OpenAPI spec for `yarn openapi:generate`.
// The backend serves it outside production: start it first, or point OPENAPI_URL elsewhere.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const OPENAPI_URL = process.env.OPENAPI_URL ?? 'http://localhost:8080/api/docs-json';
const OUTPUT = 'src/shared/api/berth-api/types/openapi.json';

/** A short message instead of a stack trace: the cause is always the same few things. */
const fail = (message) => {
  console.error(`openapi:download: ${message}`);
  process.exit(1);
};

const response = await fetch(OPENAPI_URL).catch(() =>
  fail(`cannot reach ${OPENAPI_URL}. Start the backend (yarn dev in barth-backend) or set OPENAPI_URL.`),
);

if (!response.ok) {
  fail(`${OPENAPI_URL} answered ${response.status}. Is Swagger enabled (SWAGGER_ENABLED)?`);
}

const spec = await response.json();

await mkdir(dirname(OUTPUT), { recursive: true });
// Pretty-printed with a trailing newline, so a spec change reads well in a diff.
await writeFile(OUTPUT, `${JSON.stringify(spec, null, 2)}\n`);

console.log(`OpenAPI spec saved to ${OUTPUT}`);
