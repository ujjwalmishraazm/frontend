type Props = {
  statusFilter: 'All' | 'Pending' | 'Completed'
  setStatusFilter: (value: 'All' | 'Pending' | 'Completed') => void
  priorityFilter: 'All' | 'Low' | 'Medium' | 'High'
  setPriorityFilter: (value: 'All' | 'Low' | 'Medium' | 'High') => void
}

export default function TaskFilters({
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
}: Props) {
  return (
    <div className="flex gap-4 my-4">
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as any)}
        className="border p-2 rounded"
      >
        <option>All</option>
        <option>Pending</option>
        <option>Completed</option>
      </select>

      <select
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value as any)}
        className="border p-2 rounded"
      >
        <option>All</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
    </div>
  )
}
