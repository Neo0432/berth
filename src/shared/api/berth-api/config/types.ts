import type { berthApiCore } from './berth-api-core';

/** The `builder` of `injectEndpoints`, so every request can live in its own file. */
export type BerthApiBuilder = Parameters<Parameters<(typeof berthApiCore)['injectEndpoints']>[0]['endpoints']>[0];
