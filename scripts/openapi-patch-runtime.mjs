import { readFile, writeFile } from 'node:fs/promises';

const runtimePath = new URL('../src/shared/api/berth-api/types/generated/runtime.ts', import.meta.url);
const runtime = await readFile(runtimePath, 'utf8');

// Error.cause is declared in ES2022 and newer, so noImplicitOverride requires the modifier.
const fetchErrorConstructor =
  /(^export class FetchError extends Error\s*\{[^{}]*?\bconstructor\(public )(override )?cause: Error\b/m;
const match = runtime.match(fetchErrorConstructor);

if (!match) {
  console.error('openapi:generate: FetchError constructor changed in runtime.ts. Review the runtime patch.');
  process.exitCode = 1;
} else if (!match[2]) {
  await writeFile(runtimePath, runtime.replace(fetchErrorConstructor, '$1override cause: Error'));
}
