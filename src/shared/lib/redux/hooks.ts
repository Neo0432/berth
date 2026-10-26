import { useDispatch, useSelector } from 'react-redux';

// RootState and AppDispatch are declared globally by the store in `app`
// (app/store/global.d.ts): FSD does not let lower layers import from it.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
