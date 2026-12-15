import { useQuery } from '@tanstack/react-query';

import { useAppDispatch, useAppSelector } from '@/app/store';
import { Button } from '@/components/ui/button';

import { tasksQuery } from '../api/task-queries';
import { filterTasks, setSearch, setStatus } from '../model/task-filters';

const statuses = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendientes' },
  { value: 'done', label: 'Completadas' },
] as const;

export function TaskBoard() {
  const { data, isPending, isError, isFetching, refetch } = useQuery(tasksQuery);
  const filters = useAppSelector((state) => state.taskFilters);
  const dispatch = useAppDispatch();
  const tasks = filterTasks(data ?? [], filters);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-20">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold text-muted-foreground">Espacio de trabajo</p>
          <h1 className="text-4xl font-bold tracking-tight">Tareas</h1>
        </div>
        <Button disabled={isFetching} onClick={() => void refetch()}>
          {isFetching ? 'Actualizando…' : 'Actualizar tareas'}
        </Button>
      </header>

      <section
        aria-label="Lista de tareas"
        className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm"
      >
        <div className="space-y-4 border-b border-border p-5">
          <label className="block text-sm font-semibold" htmlFor="task-search">
            Buscar por título
          </label>
          <input
            className="w-full rounded-md border border-input bg-background px-3 py-2 focus-visible:outline-2 focus-visible:outline-ring"
            id="task-search"
            onChange={(event) => dispatch(setSearch(event.target.value))}
            type="search"
            value={filters.search}
          />
          <div aria-label="Estado" className="flex flex-wrap gap-2" role="group">
            {statuses.map(({ value, label }) => (
              <button
                aria-pressed={filters.status === value}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-accent aria-pressed:text-accent-foreground"
                key={value}
                onClick={() => dispatch(setStatus(value))}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {isPending && (
          <p className="p-5" role="status">
            Cargando tareas…
          </p>
        )}
        {isError && (
          <p className="p-5 text-destructive" role="alert">
            No se pudieron actualizar las tareas.
          </p>
        )}
        {data && (
          <>
            <p aria-live="polite" className="px-5 py-3 text-sm text-muted-foreground">
              {tasks.length === 0
                ? 'No hay tareas con estos filtros.'
                : `${tasks.length} de ${data.length} tareas`}
            </p>
            <ul className="divide-y divide-border">
              {tasks.map((task) => (
                <li
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                  key={task.id}
                >
                  <span className="font-medium">{task.title}</span>
                  <span className="text-sm text-muted-foreground">
                    {task.status === 'done' ? 'Completada' : 'Pendiente'}
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </main>
  );
}
