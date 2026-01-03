type Props = {
  total: number;
  completed: number;
  pending: number;
};

export default function TaskStats({ total, completed, pending }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <StatCard title="Total Tasks" value={total} />
      <StatCard title="Completed" value={completed} color="green" />
      <StatCard title="Pending" value={pending} color="yellow" />
    </div>
  );
}

function StatCard({
  title,
  value,
  color,
}: {
  title: string;
  value: number;
  color?: "green" | "yellow";
}) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm border">
      <p className="text-sm text-gray-500">{title}</p>
      <p
        className={`text-3xl font-bold mt-1 ${
          color === "green"
            ? "text-green-600"
            : color === "yellow"
            ? "text-yellow-600"
            : "text-gray-900"
        }`}
      >
        {value}
      </p>
    </div>
  );
}

