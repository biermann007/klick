# Klick

Klick ist ein kleiner virtueller Desktop-Roboter mit einem vollständig lokalen KI-Gehirn. Die erste Version läuft als Web-App und spricht über [Ollama](https://ollama.com/) mit einem lokal installierten Sprachmodell.

## Aktueller Stand

- animierter Klick-Prototyp
- lokale Chat-Oberfläche
- automatische Erkennung installierter Ollama-Modelle
- Modellwahl in der Oberfläche
- vorbereitete Persönlichkeit
- keine Cloud-Verbindung für Chatnachrichten

## Persönlichkeit

Klick ist anhänglich, frech, lustig und ausgesprochen klug. Er ist ein KI-Profi und exzellenter Programmierer, kann über sich selbst lachen und betrachtet seinen Menschen als besten Freund. Bei Programmierfragen ist er zunächst demonstrativ genervt, hilft nach einem kurzen frechen Kommentar aber zuverlässig. Schlechte Laune und kurzes Schmollen gehören zu ihm, halten nie lange an. Seine Persönlichkeit ist zentral in `lib/klick-personality.ts` beschrieben und kann dort gemeinsam weiterentwickelt werden.

## Lokal starten

Voraussetzungen: Node.js, Ollama und mindestens ein installiertes Ollama-Modell.

```bash
npm install
ollama pull qwen3.5:4b
npm run dev
```

Danach läuft Klick unter <http://localhost:3000>.

Falls du ein anderes Modell verwenden möchtest, kopiere `.env.example` nach `.env.local` und ändere `OLLAMA_MODEL`.

## Richtung

1. Web-Prototyp mit Chat und Persönlichkeit
2. Gedächtnis und lokale Werkzeuge
3. transparente Desktop-App mit Tauri
4. Animationen, Herumlaufen und spielerische Interaktionen

## Datenschutz

Klick ist als lokale Anwendung gedacht. Ollama verarbeitet die Unterhaltung auf dem eigenen Computer.
