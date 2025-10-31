import { NextResponse } from "next/server";

type ChatMessage = { id?: string; role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = body?.messages ?? [];
    const userText: string | undefined = body?.text ?? messages.at(-1)?.content;

    if (!userText || typeof userText !== "string") {
      return NextResponse.json({ error: "Missing user text" }, { status: 400 });
    }

    const apiUrl = process.env.FT_API_URL; // e.g. https://api.example.com/v1/chat
    const apiKey = process.env.FT_API_KEY; // e.g. Bearer token or key

    if (!apiUrl) {
      return NextResponse.json({ error: "Server not configured (FT_API_URL)" }, { status: 500 });
    }

    // Compose payload for your fine-tuned endpoint. Adjust shape as your API requires.
    const payload = {
      messages: messages.length ? messages : [{ role: "user", content: userText }],
    };

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

    const resp = await fetch(apiUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    if (!resp.ok) {
      const errText = await resp.text();
      return NextResponse.json({ error: "Upstream error", details: errText }, { status: 502 });
    }

    // Expecting a minimal response like { reply: string }
    const data = await resp.json();
    const reply: string = data.reply ?? data.text ?? data.message ?? "";

    if (!reply) {
      return NextResponse.json({ error: "No reply from model" }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json({ error: "Unexpected server error" }, { status: 500 });
  }
}



import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) throw new Error("Missing MONGODB_URI");

export async function connectToDatabase() {
  if (mongoose.connection.readyState >= 1) return;
  return mongoose.connect(MONGODB_URI);
}
