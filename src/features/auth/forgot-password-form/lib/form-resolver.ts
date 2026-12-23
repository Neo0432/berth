import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';

export const FIELDS_RESTRICTIONS = {
  email: {
    min: 1,
    max: 255,
  },
  password: {
    min: 1,
    max: 64,
  },
};
const schema = z.object({
  email: z.email().trim().min(FIELDS_RESTRICTIONS.email.min).max(FIELDS_RESTRICTIONS.email.max).toLowerCase(),
});

export type ForgotPasswordFormFieldsType = z.infer<typeof schema>;

export const defaultValues: ForgotPasswordFormFieldsType = {
  email: '',
};

export const resolver = zodResolver(schema);
