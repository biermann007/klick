"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };
type OllamaModel = { name: string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Da bist du ja, bester Freund! Ich bin Klick. Noch wohne ich in diesem Fenster – aber ich übe schon fürs Herumlaufen. Sehr würdevoll natürlich. Meistens." },
  ]);
  const [input, setInput] = useState("");
  const [models, setModels] = useState<OllamaModel[]>([]);
  const [model, setModel] = useState("");
  const [online, setOnline] = useState(false);
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/status")
      .then((response) => response.json())
      .then((data) => {
        setOnline(data.online);
        setModels(data.models);
        setModel(data.models?.[0]?.name ?? "");
      })
      .catch(() => setOnline(false));
  }, []);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages, thinking]);

  async function sendMessage(event: FormEvent) {
    event.preventDefault();
    const text = input.trim();
    if (!text || thinking) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setThinking(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(1), model }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setMessages((current) => [...current, { role: "assistant", content: data.message }]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: "Mein Ollama-Gehirn schläft gerade. Starte Ollama und versuche es noch einmal." },
      ]);
      setOnline(false);
    } finally {
      setThinking(false);
    }
  }

  return (
    <main className="shell">
      <section className="stage" aria-label="Klicks kleiner Raum">
        <div className="brand"><span className="brand-mark">K</span><span>Klick</span></div>
        <div className={`status ${online ? "online" : "offline"}`}>
          <span />{online ? "Ollama ist wach" : "Ollama schläft"}
        </div>

        <div className={`robot ${thinking ? "thinking" : ""}`} aria-label="Klick, der Roboter">
          <div className="antenna"><i /></div>
          <div className="head">
            <div className="face"><b /><b /></div>
            <div className="mouth" />
          </div>
          <div className="neck" />
          <div className="body"><span>K</span></div>
          <div className="arm left" /><div className="arm right" />
          <div className="leg left" /><div className="leg right" />
          <div className="shadow" />
        </div>

        <p className="stage-copy">Noch lebt Klick in diesem Fenster.<br />Als Nächstes lernt er laufen.</p>
        <div className="floor-lines" />
      </section>

      <section className="chat">
        <header>
          <div><p className="eyebrow">Lokaler Begleiter</p><h1>Sprich mit Klick</h1></div>
          {models.length > 0 && (
            <label className="model-picker">Gehirn
              <select value={model} onChange={(event) => setModel(event.target.value)}>
                {models.map((item) => <option key={item.name}>{item.name}</option>)}
              </select>
            </label>
          )}
        </header>

        <div className="messages" aria-live="polite">
          {messages.map((message, index) => (
            <article className={message.role} key={`${message.role}-${index}`}>
              <span>{message.role === "assistant" ? "K" : "Du"}</span>
              <p>{message.content}</p>
            </article>
          ))}
          {thinking && <article className="assistant typing"><span>K</span><p><i /><i /><i /></p></article>}
          <div ref={endRef} />
        </div>

        <form onSubmit={sendMessage}>
          <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Sag Klick etwas …" aria-label="Nachricht an Klick" />
          <button type="submit" disabled={!input.trim() || thinking} aria-label="Nachricht senden">→</button>
        </form>
        <p className="privacy">Alles bleibt auf diesem Computer.</p>
      </section>
    </main>
  );
}
