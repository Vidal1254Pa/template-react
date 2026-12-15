import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { Task, TaskStatus } from './task';

type TaskFilters = { search: string; status: 'all' | TaskStatus };

const initialState: TaskFilters = { search: '', status: 'all' };

const taskFilters = createSlice({
  name: 'taskFilters',
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setStatus(state, action: PayloadAction<TaskFilters['status']>) {
      state.status = action.payload;
    },
  },
});

export const { setSearch, setStatus } = taskFilters.actions;
export const taskFiltersReducer = taskFilters.reducer;

export function filterTasks(tasks: readonly Task[], filters: TaskFilters): Task[] {
  const search = filters.search.trim().toLowerCase();
  return tasks.filter(
    ({ status, title }) =>
      (filters.status === 'all' || status === filters.status) &&
      title.toLowerCase().includes(search),
  );
}
