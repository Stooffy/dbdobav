import { getAllTasks } from '@/db/queries';
import TaskList from '@/components/TaskList';
import AddTaskForm from '@/components/AddTaskForm';

export default async function Home() {
  const tasks = await getAllTasks();

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-800 mb-8 text-center">
          📋 Список задач
        </h1>
        
        <AddTaskForm />
        
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-slate-700 mb-4">
            Задачи ({tasks.length})
          </h2>
          <TaskList tasks={tasks} />
        </div>
      </div>
    </main>
  );
}