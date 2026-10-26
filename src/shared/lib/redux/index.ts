// Not re-exported from '@shared/lib': react-redux cannot load in server components,
// and that barrel is imported by them. Client code imports '@shared/lib/redux'.
export { useAppDispatch, useAppSelector } from './hooks';
