type Props = {
  statusFilter: string;
  setStatusFilter: (v: any) => void;
  priorityFilter: string;
  setPriorityFilter: (v: any) => void;
};

export default function TaskFilters({
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
}: Props) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-xl border shadow-sm">
      <FilterGroup
        label="Status"
        options={["All", "Pending", "Completed"]}
        value={statusFilter}
        onChange={setStatusFilter}
      />

      <FilterGroup
        label="Priority"
        options={["All", "Low", "Medium", "High"]}
        value={priorityFilter}
        onChange={setPriorityFilter}
      />
    </div>
  );
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: any) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-500">{label}</span>
      {options.map((opt: string) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-3 py-1 text-sm rounded-full border ${
            value === opt
              ? "bg-black text-white"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
