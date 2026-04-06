'use server';

import { revalidatePath } from 'next/cache';
import { createTask, deleteTask, toggleTaskStatus } from '@/db/queries';

export async function addTask(formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;

  if (!title || title.trim() === '') {
    return { error: 'Title is required' };
  }

  await createTask({
    title: title.trim(),
    description: description?.trim() || null,
  });

  revalidatePath('/');
}

export async function removeTask(formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  await deleteTask(id);
  revalidatePath('/');
}

export async function toggleTask(formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  const completed = formData.get('completed') === 'true';
  await toggleTaskStatus(id, completed);
  revalidatePath('/');
}