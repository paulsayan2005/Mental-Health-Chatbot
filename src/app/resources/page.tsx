const resources = [
  { id: "r1", title: "10-min Relaxation Audio", type: "audio", language: "English", duration: "10:12" },
  { id: "r2", title: "Grounding Exercise (5-4-3-2-1)", type: "guide", language: "English", duration: "3 min" },
  { id: "r3", title: "Study Stress Tips before Exams", type: "video", language: "Hindi", duration: "4:55" },
  { id: "r4", title: "Sleep Hygiene Checklist", type: "guide", language: "Bengali", duration: "5 min" },
];

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Psychoeducational Resources</h2>
        <p className="text-sm text-black/60 dark:text-white/60">Quick guides, audios, and videos curated for students.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map((r) => (
          <div key={r.id} className="border rounded-lg p-4">
            <div className="text-sm uppercase tracking-wide text-black/50 dark:text-white/50">{r.type}</div>
            <div className="font-medium mt-1">{r.title}</div>
            <div className="text-sm text-black/60 dark:text-white/60 mt-1">{r.language} • {r.duration}</div>
            <button className="mt-3 border rounded-md px-3 py-1.5 text-sm hover:bg-black/[.05] dark:hover:bg-white/[.08]">Open</button>
          </div>
        ))}
      </div>
    </div>
  );
}




