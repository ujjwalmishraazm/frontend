'use client'

import { useState } from 'react'
import { Task } from '@/types/task'
import toast from 'react-hot-toast'

type Props = {
  onTaskCreated: (task: Task) => void
}

export default function TaskForm({ onTaskCreated }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Low')
  const [dueDate, setDueDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const isFormValid = title.trim() !== '' && dueDate !== ''

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isFormValid) return

    setLoading(true)
    setError('')

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tasks`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title,
            description,
            priority,
            dueDate,
          }),
        }
      )
      toast.success("Task added successfully");

      if (!res.ok) {
        throw new Error('Failed to create task')
      }

      const newTask: Task = await res.json()
      onTaskCreated(newTask)

      // reset form
      setTitle('')
      setDescription('')
      setPriority('Low')
      setDueDate('')
    } catch (err) {
      setError('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-lg shadow space-y-4"
    >
      <h2 className="text-xl font-semibold">Add New Task</h2>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <input
        type="text"
        placeholder="Task title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <div className="flex gap-4">
        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as 'Low' | 'Medium' | 'High')
          }
          className="border p-2 rounded"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="border p-2 rounded"
        />
      </div>

      <button
        type="submit"
        disabled={!isFormValid || loading}
        className={`w-full py-2 rounded text-white ${
          !isFormValid || loading
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-black hover:bg-gray-800'
        }`}
      >
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  )
}
