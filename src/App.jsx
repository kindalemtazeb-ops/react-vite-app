import { useState } from 'react';
import TaskItem from './components/TaskItem';
import UsersList from './components/UsersList';

function App() {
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
    <div className="min-h-screen bg-slate-950 py-10 px-4 text-slate-100">
      <div className="mx-auto max-w-xl rounded-2xl bg-slate-900 p-6 shadow-xl border border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-white mb-4">
          React Task Manager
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

        <hr className="my-8 border-slate-800" />

        <h2 className="text-xl font-semibold text-white mb-3">
          Users List (Fetched from API)
        </h2>
        <UsersList />
      </div>
    </div>
  );
}

export default App;