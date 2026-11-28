import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import TasksPage from './pages/TasksPage';
import UsersPage from './pages/UsersPage';
import AboutPage from './pages/AboutPage';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 py-10 px-4 text-slate-100">
        <div className="mx-auto max-w-xl rounded-2xl bg-slate-900 p-6 shadow-xl border border-slate-800">
          <nav className="mb-6 flex gap-3 border-b border-slate-800 pb-4">
            <Link
              to="/"
              className="rounded-lg bg-slate-800 px-3.5 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-700"
            >
              Tasks
            </Link>
            <Link
              to="/users"
              className="rounded-lg bg-slate-800 px-3.5 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-700"
            >
              Users
            </Link>
            <Link
              to="/about"
              className="rounded-lg bg-slate-800 px-3.5 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-700"
            >
              About
            </Link>
          </nav>

          <Routes>
            <Route path="/" element={<TasksPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;