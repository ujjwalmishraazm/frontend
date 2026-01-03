"use client";

import { useEffect, useState } from "react";
import { updateTaskStatus, deleteTask, getTasks } from "@/lib/api";
import { Task } from "@/types/task";
import TaskForm from "./Taskform";
import TaskCard from "./TaskCard";
import TaskFilters from "./TaskFilter";
import TaskStats from "./TaskStats";

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const [statusFilter, setStatusFilter] = useState<
    "All" | "Pending" | "Completed"
  >("All");

  const [priorityFilter, setPriorityFilter] = useState<
    "All" | "Low" | "Medium" | "High"
  >("All");

  // 🔥 Overdue logic
  const isOverdue = (task: Task) => {
    if (task.status === "Completed") return false;
    return new Date(task.dueDate) < new Date();
  };

  // Fetch tasks
  useEffect(() => {
    getTasks()
      .then((data) => setTasks(data))
      .finally(() => setLoading(false));
  }, []);

  // Add task instantly
  const handleTaskCreated = (task: Task) => {
    setTasks((prev) => [task, ...prev]);
  };

  // ✅ TOGGLE STATUS (FIX)
  const toggleStatus = async (task: Task) => {
    const newStatus = task.status === "Pending" ? "Completed" : "Pending";

    try {
      await updateTaskStatus(task._id, newStatus);

      setTasks((prev) =>
        prev.map((t) =>
          t._id === task._id ? { ...t, status: newStatus } : t
        )
      );
    } catch (err) {
      console.error("Failed to toggle status", err);
    }
  };

  // ✅ DELETE TASK (FIX)
  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  // Filters
  const filteredTasks = tasks.filter((task) => {
    const statusMatch =
      statusFilter === "All" || task.status === statusFilter;

    const priorityMatch =
      priorityFilter === "All" || task.priority === priorityFilter;

    return statusMatch && priorityMatch;
  });

  // Stats
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = total - completed;

  if (loading) {
    return <p className="text-center text-gray-500">Loading tasks...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <TaskStats total={total} completed={completed} pending={pending} />

      <TaskFilters
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
      />

      <TaskForm onTaskCreated={handleTaskCreated} />

      <div className="space-y-4">
        {filteredTasks.length === 0 && (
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
  );
}
