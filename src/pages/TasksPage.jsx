import { useState } from 'react';
import TaskItem from '../components/TaskItem';

function TasksPage() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React Components' },
    { id: 2, text: 'Push project to GitHub' }
  ]);
  const [input, setInput] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newTask = { id: Date.now(), text: input };
    setTasks([...tasks, newTask]);
    setInput('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-white mb-4">
        Task Manager
      </h1>

      <form onSubmit={addTask} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a task..."
          className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-500 cursor-pointer"
        >
          Add
        </button>
      </form>

      <ul className="mt-5 space-y-2.5">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onDelete={deleteTask} />
        ))}
      </ul>
    </div>
  );
}

export default TasksPage;