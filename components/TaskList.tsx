'use client';

import { Task } from '@/db/schema';
import { removeTask, toggleTask } from '@/app/actions';

export default function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-lg">
        <p className="text-slate-500 text-lg">Пока нет задач</p>
        <p className="text-slate-400 text-sm mt-2">Создайте свою первую задачу!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-white rounded-xl shadow-lg p-6 transition-all hover:shadow-xl"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4 flex-1">
              <form action={toggleTask}>
                <input type="hidden" name="id" value={task.id} />
                <input type="hidden" name="completed" value={String(!task.completed)} />
                <button
                  type="submit"
                  className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    task.completed
                      ? 'bg-green-500 border-green-500'
                      : 'border-slate-300 hover:border-blue-500'
                  }`}
                >
                  {task.completed && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>
              </form>
              
              <div className="flex-1">
                <h3 className={`text-lg font-semibold ${
                  task.completed ? 'line-through text-slate-400' : 'text-slate-800'
                }`}>
                  {task.title}
                </h3>
                {task.description && (
                  <p className={`mt-1 ${
                    task.completed ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {task.description}
                  </p>
                )}
                {task.createdAt && (
                  <p className="text-xs text-slate-400 mt-2">
                    Создано: {new Date(task.createdAt).toLocaleString('ru-RU')}
                  </p>
                )}
              </div>
            </div>
            
            <form action={removeTask}>
              <input type="hidden" name="id" value={task.id} />
              <button
                type="submit"
                className="text-slate-400 hover:text-red-600 transition-colors p-2"
                title="Удалить задачу"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}