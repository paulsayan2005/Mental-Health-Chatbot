export default function Home() {
  const cards = [
    { title: "AI First-Aid Chat", href: "/chat", desc: "Coping strategies and gentle guidance" },
    { title: "Assessments", href: "/assessments", desc: "PHQ-9, GAD-7, GHQ with instant scoring" },
    { title: "Resources", href: "/resources", desc: "Videos, audios, and guides in local languages" },
    { title: "Booking", href: "/booking", desc: "Confidential counselor appointments" },
    { title: "Peer Forum", href: "/forum", desc: "Anonymous, moderated peer support" },
    { title: "Admin Dashboard", href: "/admin", desc: "Anonymous trends and reports" },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome</h1>
        <p className="text-sm text-black/60 dark:text-white/60 mt-1">Your private space for mental wellness at your institution.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <a key={c.href} href={c.href} className="border rounded-lg p-4 hover:shadow-sm transition">
            <div className="font-medium">{c.title}</div>
            <div className="text-sm text-black/60 dark:text-white/60 mt-1">{c.desc}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
