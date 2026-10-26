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
  password: z.string().trim().min(FIELDS_RESTRICTIONS.password.min).max(FIELDS_RESTRICTIONS.password.max),
});

export type SignInFormFieldsType = z.infer<typeof schema>;

export const defaultValues: SignInFormFieldsType = {
  email: '',
  password: '',
};

export const resolver = zodResolver(schema);
