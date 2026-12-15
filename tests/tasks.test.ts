import { describe, expect, it } from 'vitest';

import { tasksSchema } from '@/features/tasks/model/task';
import {
  filterTasks,
  setSearch,
  setStatus,
  taskFiltersReducer,
} from '@/features/tasks/model/task-filters';

const tasks = tasksSchema.parse([
  { id: '1', title: 'Revisar API', status: 'pending' },
  { id: '2', title: 'Documentar API', status: 'done' },
  { id: '3', title: 'Preparar despliegue', status: 'pending' },
]);

describe('tareas', () => {
  it('combina el estado y la búsqueda sin distinguir mayúsculas', () => {
    const filters = taskFiltersReducer(
      taskFiltersReducer(undefined, setSearch(' API ')),
      setStatus('pending'),
    );
    expect(filterTasks(tasks, filters)).toEqual([tasks[0]]);
  });

  it('rechaza estados de la API que el módulo no reconoce', () => {
    expect(tasksSchema.safeParse([{ id: '5', title: 'Revisar', status: 'unknown' }]).success).toBe(
      false,
    );
  });
});
