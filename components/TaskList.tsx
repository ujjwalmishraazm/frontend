'use client'

import { useEffect, useState } from 'react'
import { Task } from '@/types/task'
import { getTasks, updateTaskStatus, deleteTask } from '@/lib/api'

import TaskCard from './TaskCard'
import TaskStats from './TaskStats'
import TaskFilters from './TaskFilter'
import TaskForm from './Taskform'
import toast from 'react-hot-toast'

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Completed'>('All')
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All')

  useEffect(() => {
    getTasks().then((data) => {
      setTasks(data)
      setLoading(false)
    })
  }, [])

  const handleTaskCreated = (task: Task) => setTasks((prev) => [task, ...prev])

  const toggleStatus = async (task: Task) => {
    const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending'

    setTasks((prev) =>
      prev.map((t) => (t._id === task._id ? { ...t, status: newStatus } : t))
    )

    try {
      await updateTaskStatus(task._id, newStatus)
      toast.success('Task status updated')
    } catch {
     toast.error('Failed to update task status')
     // revert UI change
     setTasks((prev) =>
       prev.map((t) => (t._id === task._id ? { ...t, status: task.status } : t))
     )
    }
  }

  const handleDelete = async (id: string) => {
    const confirmed = confirm('Delete this task?')
    if (!confirmed) return

    setTasks((prev) => prev.filter((t) => t._id !== id))

    try {
      await deleteTask(id)
      toast.success('Task deleted')
    } catch {
      alert('Failed to delete task')
    }
  }

  const isOverdue = (task: Task) => task.status !== 'Completed' && new Date(task.dueDate) < new Date()

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = statusFilter === 'All' || task.status === statusFilter
    const priorityMatch = priorityFilter === 'All' || task.priority === priorityFilter
    return statusMatch && priorityMatch
  })

  const total = tasks.length
  const completed = tasks.filter((t) => t.status === 'Completed').length
  const pending = total - completed

  return (
    <div className="max-w-3xl mx-auto space-y-6 p-4">
      <TaskStats total={total} completed={completed} pending={pending} />
      
      <TaskFilters
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />
      <TaskForm onTaskCreated={handleTaskCreated} />
      {loading && <p className="text-center text-gray-500">Loading tasks...</p>}
      <div className="space-y-4">
        {filteredTasks.length === 0 && !loading && (
          <p className="text-center text-gray-500">No tasks found</p>
        )}
        {filteredTasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            isOverdue={isOverdue(task)}
            onToggle={() => toggleStatus(task)}
            onDelete={() => handleDelete(task._id)}
          />
        ))}
      </div>
    </div>
  )
}

