import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Klick – dein lokaler Desktop-Roboter",
  description: "Ein verspielter lokaler KI-Roboter mit Ollama als Gehirn.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
