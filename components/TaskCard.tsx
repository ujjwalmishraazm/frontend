import { Task } from "@/types/task";

type Props = {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
};

export default function TaskCard({ task, onToggle, onDelete }: Props) {
  const overdue =
    task.status === "Pending" &&
    new Date(task.dueDate) < new Date();

  return (
    <div
      className={`rounded-xl border bg-white p-4 shadow-sm flex justify-between items-start gap-4
      ${overdue ? "border-red-400 bg-red-50" : ""}`}
    >
      <div>
        <h3
          className={`font-semibold text-lg ${
            task.status === "Completed"
              ? "line-through text-gray-400"
              : ""
          }`}
        >
          {task.title}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>

        <div className="flex gap-2 mt-2">
          <Badge>{task.priority}</Badge>
          <Badge variant={task.status === "Completed" ? "success" : "default"}>
            {task.status}
          </Badge>
          {overdue && <Badge variant="danger">Overdue</Badge>}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <button
          onClick={onToggle}
          className="text-sm px-3 py-1 rounded border hover:bg-gray-100"
        >
          {task.status === "Pending" ? "Mark Done" : "Undo"}
        </button>

        <button
          onClick={onDelete}
          className="text-sm px-3 py-1 rounded border text-red-600 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function Badge({
  children,
  variant,
}: {
  children: React.ReactNode;
  variant?: "success" | "danger" | "default";
}) {
  return (
    <span
      className={`text-xs px-2 py-1 rounded-full border
      ${
        variant === "success"
          ? "bg-green-100 text-green-700"
          : variant === "danger"
          ? "bg-red-100 text-red-700"
          : "bg-gray-100 text-gray-700"
      }`}
    >
      {children}
    </span>
  );
}

