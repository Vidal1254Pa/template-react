import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

import { taskFiltersReducer } from '@/features/tasks/model/task-filters';

export function makeStore() {
  return configureStore({ reducer: { taskFilters: taskFiltersReducer } });
}

type AppStore = ReturnType<typeof makeStore>;
type RootState = ReturnType<AppStore['getState']>;

export const useAppDispatch = useDispatch.withTypes<AppStore['dispatch']>();
export const useAppSelector = useSelector.withTypes<RootState>();
