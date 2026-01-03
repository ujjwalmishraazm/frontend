type Props = {
  total: number
  completed: number
  pending: number
}

export default function TaskStats({ total, completed, pending }: Props) {
  return (
    <div className="grid grid-cols-3 gap-4 text-center">
      <div className="p-3 bg-gray-100 rounded shadow">
        <p className="text-sm">Total Tasks</p>
        <p className="text-xl font-bold">{total}</p>
      </div>

      <div className="p-3 bg-green-100 rounded shadow">
        <p className="text-sm">Completed</p>
        <p className="text-xl font-bold">{completed}</p>
      </div>

      <div className="p-3 bg-yellow-100 rounded shadow">
        <p className="text-sm">Pending</p>
        <p className="text-xl font-bold">{pending}</p>
      </div>
    </div>
  )
}

