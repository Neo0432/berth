import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';

import type { ValidationTranslator } from '@shared/i18n';

export const FIELDS_RESTRICTIONS = {
  email: {
    min: 1,
    max: 254,
  },
  password: {
    min: 1,
    max: 128,
  },
};
export const createSchema = (t: ValidationTranslator) =>
  z.object({
    email: z
      .string({ error: t('required') })
      .trim()
      .min(FIELDS_RESTRICTIONS.email.min, t('required'))
      .max(FIELDS_RESTRICTIONS.email.max, t('maxLength', { count: FIELDS_RESTRICTIONS.email.max })),
    password: z
      .string({ error: t('required') })
      .min(FIELDS_RESTRICTIONS.password.min, t('required'))
      .refine((password) => [...password].length <= FIELDS_RESTRICTIONS.password.max, {
        error: t('maxLength', { count: FIELDS_RESTRICTIONS.password.max }),
      }),
  });

export type SignInFormFieldsType = z.infer<ReturnType<typeof createSchema>>;

export const defaultValues: SignInFormFieldsType = {
  email: '',
  password: '',
};

export const createResolver = (t: ValidationTranslator) => zodResolver(createSchema(t));
