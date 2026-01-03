export const updateTaskStatus = async (
    id: string,
    status: "Pending" | "Completed"
) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${id}/status`,
        {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status }),
        }
    );

    if (!res.ok) {
        throw new Error("Failed to update task");
    }

    return res.json();
};

export const deleteTask = async (id: string) => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tasks/${id}`,
        { method: "DELETE" }
    );

    if (!res.ok) {
        throw new Error("Failed to delete task");
    }
};
import { Task } from "@/types/task";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const getTasks = async (): Promise<Task[]> => {
  const res = await fetch(`${API_URL}/api/tasks`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store", // important for Next.js (no stale data)
  });

  if (!res.ok) {
    throw new Error("Failed to fetch tasks");
  }

  return res.json();
};
