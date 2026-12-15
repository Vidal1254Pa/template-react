import { queryOptions } from '@tanstack/react-query';

import { httpClient } from '@/shared/http/client';

import { tasksSchema } from '../model/task';

export const tasksQuery = queryOptions({
  queryKey: ['tasks'],
  queryFn: async ({ signal }) => {
    const response = await httpClient.get<unknown>(`${import.meta.env.BASE_URL}tasks.json`, {
      signal,
    });
    return tasksSchema.parse(response.data);
  },
});
