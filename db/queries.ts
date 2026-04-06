import { db } from './index';
import { tasks, NewTask } from './schema';
import { eq } from 'drizzle-orm';

export async function getAllTasks() {
  return await db.select().from(tasks);
}

export async function createTask(data: NewTask) {
  return await db.insert(tasks).values(data).returning();
}

export async function deleteTask(id: number) {
  return await db.delete(tasks).where(eq(tasks.id, id)).returning();
}

export async function toggleTaskStatus(id: number, completed: boolean) {
  return await db
    .update(tasks)
    .set({ completed })
    .where(eq(tasks.id, id))
    .returning();
}