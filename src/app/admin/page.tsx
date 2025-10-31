export default function AdminPage() {
  const stats = [
    { label: "Assessments completed (30d)", value: 184 },
    { label: "Avg. wait time (days)", value: 3.2 },
    { label: "Moderation escalations", value: 12 },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Admin Dashboard</h2>
        <p className="text-sm text-black/60 dark:text-white/60">Anonymous aggregates to help plan interventions.</p>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="border rounded-lg p-4">
            <div className="text-sm text-black/60 dark:text-white/60">{s.label}</div>
            <div className="text-2xl font-semibold mt-2">{s.value}</div>
          </div>
        ))}
      </div>
      <div className="border rounded-lg p-4">
        <div className="font-medium mb-2">Severity Mix (sample)</div>
        <div className="h-3 w-full bg-black/[.06] dark:bg-white/[.12] rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500" style={{ width: "40%" }} />
          <div className="h-full bg-yellow-500" style={{ width: "35%" }} />
          <div className="h-full bg-orange-500" style={{ width: "20%" }} />
          <div className="h-full bg-red-500" style={{ width: "5%" }} />
        </div>
        <div className="text-xs text-black/60 dark:text-white/60 mt-2">None/Mild/Moderate/Severe</div>
      </div>
    </div>
  );
}




