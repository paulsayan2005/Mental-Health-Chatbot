"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function BookingPage() {
  const params = useSearchParams();
  const prefillReason = params.get("reason") ?? "";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState(prefillReason);
  const [slot, setSlot] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const slots = [
    "Mon 10:00", "Mon 15:00", "Tue 11:30", "Wed 14:00", "Thu 10:30", "Fri 13:00",
  ];

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="space-y-2">
        <h2 className="text-xl font-semibold">Booking Request Submitted</h2>
        <p className="text-sm text-black/60 dark:text-black/60">You will receive an email confirmation from the counseling center.</p>
        <a href="/" className="inline-block mt-2 border rounded-md px-4 py-2 text-sm hover:bg-black/[.05] dark:hover:bg-white/[.08]">Back to Home</a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Confidential Booking</h2>
        <p className="text-sm text-black/60 dark:text-white/60">Your details are private and shared only with the assigned counselor.</p>
      </div>
      <form onSubmit={submit} className="space-y-4 max-w-lg">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input className="w-full border rounded-md px-3 py-2 text-sm" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input type="email" className="w-full border rounded-md px-3 py-2 text-sm" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Reason (optional)</label>
          <textarea className="w-full border rounded-md px-3 py-2 text-sm" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm mb-1">Preferred Slot</label>
          <select className="w-full border rounded-md px-3 py-2 text-sm" value={slot} onChange={(e) => setSlot(e.target.value)} required>
            <option value="" disabled>Select a slot</option>
            {slots.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <button className="border rounded-md px-4 py-2 text-sm hover:bg-black/[.05] dark:hover:bg-white/[.08]">Submit</button>
      </form>
    </div>
  );
}



