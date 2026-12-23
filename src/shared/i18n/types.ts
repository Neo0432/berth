import type { createTranslator, Messages } from 'next-intl';

import type { routing } from './routing';

export type Locales = (typeof routing.locales)[number];
export type ValidationTranslator = ReturnType<typeof createTranslator<Messages, 'validation'>>;
