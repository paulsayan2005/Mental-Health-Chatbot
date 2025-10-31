export default function ForumPage() {
  const posts = [
    { id: "p1", author: "anon-4821", content: "Feeling stressed about upcoming exams. Any tips to manage time?" },
    { id: "p2", author: "anon-9012", content: "Sleep is all over the place lately. What worked for you?" },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Peer Support Forum</h2>
        <p className="text-sm text-black/60 dark:text-white/60">Anonymous, moderated space. Be kind and supportive. No medical advice.</p>
      </div>
      <div className="space-y-3">
        {posts.map((p) => (
          <div key={p.id} className="border rounded-lg p-4">
            <div className="text-sm text-black/60 dark:text-white/60">{p.author}</div>
            <div className="mt-1">{p.content}</div>
            <div className="mt-2 flex gap-2">
              <button className="text-sm border rounded-md px-3 py-1 hover:bg-black/[.05] dark:hover:bg-white/[.08]">Support</button>
              <button className="text-sm border rounded-md px-3 py-1 hover:bg-black/[.05] dark:hover:bg-white/[.08]">Report</button>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[12px] text-black/50 dark:text-white/50">Moderators review reports. Crisis content is escalated to counselors per policy.</p>
    </div>
  );
}




