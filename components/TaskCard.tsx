'use client'

import { Task } from '@/types/task'

type Props = {
  task: Task
  isOverdue: boolean
  onToggle: () => void
  onDelete: () => void
}

export default function TaskCard({ task, isOverdue, onToggle, onDelete }: Props) {
  return (
    <div
      className={`p-4 border rounded-lg flex justify-between items-center shadow-sm
        ${task.status === 'Completed' ? 'bg-green-50' : ''}
        ${isOverdue ? 'border-red-500 bg-red-50' : ''}
      `}
    >
      <div>
        <h3
          className={`font-semibold text-lg ${
            task.status === 'Completed' ? 'line-through text-gray-500' : ''
          }`}
        >
          {task.title}
        </h3>

        <p
          className={`text-sm font-medium ${
            task.priority === 'High'
              ? 'text-red-600'
              : task.priority === 'Medium'
              ? 'text-yellow-600'
              : 'text-green-600'
          }`}
        >
          {task.priority} • {task.status}
        </p>

        {isOverdue && (
          <p className="text-xs text-red-600 font-semibold">⚠ Overdue</p>
        )}

        <p className="text-xs text-gray-500">
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onToggle}
          className="text-sm px-3 py-1 border rounded hover:bg-gray-100"
        >
          {task.status === 'Pending' ? 'Mark Done' : 'Undo'}
        </button>

        <button
          onClick={onDelete}
          className="text-sm px-3 py-1 border rounded text-red-500 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  )
}


