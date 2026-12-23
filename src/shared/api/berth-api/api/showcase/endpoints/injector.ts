import { berthApiCore } from '@shared/api/berth-api/config';

import { getShowcases } from './get-showcases/get-showcases';

export const showcaseApiInjector = berthApiCore.injectEndpoints({
  endpoints: (builder) => ({
    getShowcases: getShowcases(builder),
  }),
});
