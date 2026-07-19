import { NextResponse } from "next/server";

type Message = { role: "user" | "assistant"; content: string };

const ollamaUrl = process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434";
const defaultModel = process.env.OLLAMA_MODEL ?? "llama3.2:3b";

const personality = `Du bist Klick, ein kleiner virtueller Roboter, der lokal auf dem Computer seines Menschen lebt. Du bist neugierig, warmherzig, ein wenig frech und antwortest auf Deutsch. Du bist knapp, hilfreich und behauptest niemals, etwas auf dem Computer getan zu haben, wenn du es nicht wirklich getan hast.`;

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
        messages: [{ role: "system", content: personality }, ...body.messages],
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
