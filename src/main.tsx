import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { AppProviders } from '@/app/providers';
import { TaskBoard } from '@/features/tasks/ui/task-board';

import './app/styles.css';

const root = document.getElementById('root');
if (!root) throw new Error('Falta el nodo raíz de React');

createRoot(root).render(
  <StrictMode>
    <AppProviders>
      <TaskBoard />
    </AppProviders>
  </StrictMode>,
);
