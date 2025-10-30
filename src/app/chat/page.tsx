"use client";

import { useState } from "react";

type Message = { id: string; role: "user" | "assistant"; content: string };

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m0",
      role: "assistant",
      content:
        "Hi, I'm here to listen. What's on your mind today?",
    },
  ]);

  const [isSending, setIsSending] = useState(false);

  async function sendMessage() {
    const text = input.trim();
    if (!text) return;
    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsSending(true);
    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, messages: [...messages, userMsg] }),
      });
      if (!resp.ok) {
        throw new Error("Failed to fetch reply");
      }
      const data = await resp.json();
      const reply: string = data.reply ?? "Sorry, I couldn't generate a response.";
      const assistantMsg: Message = { id: crypto.randomUUID(), role: "assistant", content: reply };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e) {
      const assistantMsg: Message = { id: crypto.randomUUID(), role: "assistant", content: "There was an error getting a reply. Please try again." };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="grid grid-rows-[1fr_auto] h-[calc(100vh-120px)] gap-4">
      <div className="space-y-3 overflow-y-auto pr-1">
        {messages.map((m) => (
          <div key={m.id} className={m.role === "user" ? "text-right" : "text-left"}>
            <div
              className={
                "inline-block max-w-[80%] rounded-lg px-3 py-2 text-sm " +
                (m.role === "user"  ? "bg-white text-black"
                  : "bg-white text-black")}
            >
              {m.content}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className="flex-1 border rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
          placeholder="Type how you're feeling..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} disabled={isSending} className="border rounded-md px-4 text-sm hover:bg-black/[.05] dark:hover:bg-white/[.08] disabled:opacity-60">
          {isSending ? "Sending..." : "Send"}
        </button>
      </div>
      <p className="text-[12px] text-black/50 dark:text-black/50 mt-1">
        This is a demo. In production, responses are AI-guided with strong safety and crisis routing.
      </p>
    </div>
  );
}

function generateSupportiveReply(text: string): string {
  const lower = text.toLowerCase();
  if (/(harm|suicide|kill|end it)/.test(lower)) {
    return "I'm really sorry you're feeling this way. If you might be in danger or considering self-harm, please seek immediate help: campus helpline, 112/108, or a trusted person nearby. I can also show you breathing and grounding exercises—would you like that?";
  }
  if (/(anx|panic|worry|stress)/.test(lower)) {
    return "That sounds overwhelming. A quick 4-7-8 breathing can help: inhale 4, hold 7, exhale 8—repeat 4 times. Want a few short tips for managing stress during studies?";
  }
  if (/(sleep|insomnia|tired)/.test(lower)) {
    return "Sleep issues are common under stress. Try a wind-down routine, dim lights, and avoid screens 60 minutes before bed. Would you like a 10-minute relaxation audio from the resources?";
  }
  return "Thank you for sharing. I hear you. Would you like a short coping exercise, take an assessment (PHQ‑9/GAD‑7), or book a counselor slot?";
}



