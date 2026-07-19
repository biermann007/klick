import { NextResponse } from "next/server";

const ollamaUrl = process.env.OLLAMA_BASE_URL ?? "http://127.0.0.1:11434";

export async function GET() {
  try {
    const response = await fetch(`${ollamaUrl}/api/tags`, { cache: "no-store" });
    if (!response.ok) throw new Error("Ollama antwortet nicht");
    const data = await response.json();
    return NextResponse.json({ online: true, models: data.models ?? [] });
  } catch {
    return NextResponse.json({ online: false, models: [] });
  }
}
