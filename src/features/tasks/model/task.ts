import { z } from 'zod';

export const taskStatusSchema = z.enum(['pending', 'done']);
export const taskSchema = z.object({
  id: z.string().min(1),
  title: z.string().trim().min(1),
  status: taskStatusSchema,
});
export const tasksSchema = z.array(taskSchema);

export type Task = z.infer<typeof taskSchema>;
export type TaskStatus = z.infer<typeof taskStatusSchema>;
