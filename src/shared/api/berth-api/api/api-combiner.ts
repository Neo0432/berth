import { authApiInjector } from './auth';
import { showcaseApiInjector } from './showcase';

/** Every request family in one place: `berthApi.showcase.useGetShowcasesQuery(...)`. */
export const berthApi = {
  auth: authApiInjector,
  showcase: showcaseApiInjector,
} as const;
