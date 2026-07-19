import { NextResponse } from "next/server";
import { klickPersonality } from "../../../lib/klick-personality";

type Message = { role: "user" | "assistant"; content: string };

const ollamaUrl = process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434";
const defaultModel = process.env.OLLAMA_MODEL ?? "qwen3.5:9b";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: Message[]; model?: string };
    if (!body.messages?.length) {
      return NextResponse.json({ error: "Keine Nachricht erhalten." }, { status: 400 });
    }

    const response = await fetch(`${ollamaUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: body.model || defaultModel,
        stream: false,
        think: false,
        options: {
          temperature: 0.8,
          num_predict: 512,
        },
        messages: [{ role: "system", content: klickPersonality }, ...body.messages],
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail || "Ollama konnte nicht antworten.");
    }

    const data = await response.json();
    return NextResponse.json({ message: data.message?.content ?? "..." });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unbekannter Fehler";
    return NextResponse.json({ error: message }, { status: 503 });
  }
}
