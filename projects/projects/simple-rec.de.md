# simple-rec

Öffentlich · Anwendung · 2026-12-08

Mac-Bildschirmrecorder, den KI-Assistenten bedienen können. Bildschirm, Systemton und Mikrofon werden lokal zu einem Verlauf aus Apps, Bildschirmtext und Gesprochenem, dazu ein eingebauter Editor. Das öffentliche Repo enthält Downloads und Anleitung; der Quellcode ist privat.

## Zweck

Wer aufnimmt, soll danach Claude Code oder Codex sagen können, wie geschnitten wird, statt jeden Schnitt von Hand zu setzen. Dafür legt die App jede Aufnahme so ab, dass ein Agent sie lesen und bearbeiten kann.

![Struktur](../diagrams/simple-rec.de.svg)

## Funktionen

- Bildschirm, Kamera, Systemton und Mikrofon in einer Aufnahme; Quellenwechsel und Pause mitten in der Aufnahme.
- Lokale Auswertung nach dem Stopp: Transkript mit Zeitmarken, Bildschirmtext (Apple Vision) und aktive App als Verlauf.
- Editor mit Zeitleiste, Teilen, Löschen, Rückgängig, Zoom, Untertiteln und Export.
- MCP-Server, über den Claude Code und Codex Aufnahmen auflisten, durchsuchen und schneiden.
- Updatesuche in der App mit Prüfsumme; kostenlose Beta mit 30 Tagen Testzeit.

## Aufbau

- Swift/AppKit-App mit ScreenCaptureKit für Bildschirm und Systemton.
- Python-Schritte nach der Aufnahme: Teile zusammenfügen, Whisper (MLX) für Sprache, Auswertung in `info.json`, `transcript.md` und `verlauf.md`.
- Schnitte als Liste von Stücken in `info.json`; gerendert mit ffmpeg und Hardware-Encoder, das Original bleibt unverändert.
- Alles läuft lokal auf dem Mac; Aufnahmen verlassen den Rechner nicht.

## Stand und Grenzen

- Nur Apple-Silicon-Macs (M1 oder neuer) mit macOS 15 oder neuer.
- Beta 0.9.8 vom 27.11.2026, noch nicht von Apple notarisiert; beim ersten Start „Trotzdem öffnen“ in den Systemeinstellungen.
- Quellcode privat; das Repo enthält nur README und Bild, die Pakete liegen im Repo simple-rec-releases.

## Wichtige Dateien

- `README.md`: Download, Voraussetzungen und Beta-Hinweis zum ersten Start.
- `assets/`: Bild der Webseite für das README.

## Belege

Öffentliches README (Commit c12781f) und Releases am 08.12.2026 gelesen. Die Beschreibung von Aufbau und Funktionen stammt aus der privaten Projektübergabe des Entwicklers; der Code selbst ist nicht öffentlich.

- [README.md](https://github.com/Atakan-24/simple-rec/blob/main/README.md)
- [Simple REC website](https://simplerec.teamgoldllc.de)
- [Release v0.9.8-beta](https://github.com/Atakan-24/simple-rec-releases/releases/tag/v0.9.8-beta)

## Bilder und Demos

- [1:22 Minuten · Studio-Rundgang von der Simple-REC-Webseite.](https://simplerec.teamgoldllc.de/assets/home24/studio-tour-720.mp4)
- [Die Simple-REC-Webseite](../assets/simple-rec/site.jpg)
- [Webseite mit Download und Demo.](https://simplerec.teamgoldllc.de)
