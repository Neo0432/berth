import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';

import { REGEXP } from '@shared/constants/regexp';

export const FIELDS_RESTRICTIONS = {
  email: {
    min: 1,
    max: 255,
  },
  username: {
    min: 1,
    max: 255,
  },
  password: {
    min: 7,
    max: 64,
  },
};
const schema = z.object({
  email: z.email().trim().min(FIELDS_RESTRICTIONS.email.min).max(FIELDS_RESTRICTIONS.email.max).toLowerCase(),
  username: z
    .string()
    .trim()
    .regex(REGEXP.latinsOrNumbers)
    .min(FIELDS_RESTRICTIONS.username.min)
    .max(FIELDS_RESTRICTIONS.username.max),

  terms: z.boolean().refine((value) => value, {
    message: 'Accept Terms of Service and Privacy Policy',
  }),
  password: z.string().trim().min(FIELDS_RESTRICTIONS.password.min).max(FIELDS_RESTRICTIONS.password.max),
});

export type SignUpFormFieldsType = z.infer<typeof schema>;

export const defaultValues: SignUpFormFieldsType = {
  email: '',
  username: '',
  terms: false,
  password: '',
};

export const resolver = zodResolver(schema);
