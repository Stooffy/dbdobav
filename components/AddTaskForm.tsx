'use client';

import { addTask } from '@/app/actions';
import { useRef } from 'react';

export default function AddTaskForm() {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    await addTask(formData);
    formRef.current?.reset();
  }

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-6 mb-8"
    >
      <div className="space-y-4">
        <div>
          <label 
            htmlFor="title" 
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Название задачи
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="Введите название задачи..."
          />
        </div>
        
        <div>
          <label 
            htmlFor="description" 
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Описание (необязательно)
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            placeholder="Введите описание задачи..."
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200 font-medium"
        >
          Добавить задачу
        </button>
      </div>
    </form>
  );
}