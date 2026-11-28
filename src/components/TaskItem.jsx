
function TaskItem({ task, onDelete }) {
  return (
    <li className="flex items-center justify-between rounded-lg bg-slate-800 px-4 py-2.5 text-slate-100 shadow-sm">
      <span>{task.text}</span>
      <button
        onClick={() => onDelete(task.id)}
        className="rounded-md bg-rose-600 px-3 py-1 text-sm font-medium text-white transition hover:bg-rose-500 cursor-pointer"
      >
        Delete
      </button>
    </li>
  );
}


export default TaskItem;