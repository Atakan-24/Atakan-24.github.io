# remote-rizq-discord-bot

Privat · Anwendung · 2026-12-08

Discord-Bot für Remote Rizq, ein Online-Coaching-Programm. Er schickt jeden Morgen eine gebündelte Follow-up-Liste, meldet stille Teilnehmer, erinnert an Termine und liest Anwesenheits- und Formular-Exporte ein. Kundenprojekt, Quellcode privat.

## Zweck

Das Team betreut über 150 Teilnehmerkanäle. Der Bot sagt ihm, wer eine Nachfrage braucht, statt dass jemand jeden Kanal von Hand durchsieht. Er schreibt Teilnehmern nicht von sich aus; das Team bleibt am Zug.

![Struktur](../diagrams/remote-rizq-discord-bot.de.svg)

## Funktionen

- Hinweis auf stille Teilnehmer: Wochengruppe nach 7 und 14 Tagen, Monatsgruppe nach 30 Tagen, in einem privaten Teamkanal.
- Eine gebündelte Follow-up-Liste ab 9:00 UK-Zeit.
- Erinnerungen an geplante Discord-Termine morgens sowie 5 Stunden und 1 Stunde vorher, mit @everyone in #announcements.
- Tägliche Formularprüfung nach 22:00 UK-Zeit für die Rolle „Application Phase“.
- Anwesenheits- und Formular-Exporte als CSV einlesen.
- `/autopilot` schaltet jede Automatik einzeln ein und aus; alle starten ausgeschaltet.

## Aufbau

- Python mit discord.py und SQLite; derselbe Regelkern läuft als Offline-Demo und als Dienst.
- Private Einstellungen, Zugangsdaten und echte Exporte liegen außerhalb von Git.
- Läuft als Dienst auf einem Mini-PC, der immer an ist; Sicherung der Datenbank vor Änderungen.
- 244 automatische Tests (Stand 07.12.2026).

## Stand und Grenzen

- Quellcode privat; die Seite beschreibt den Aufbau ohne Code.
- Videos und Bilder zeigen nur Beispielkanäle wie #student-a; der Chatverlauf ist ausgeblendet.
- Die Formularprüfung braucht ein freigegebenes Antwort-Sheet, das der Bot lesen darf.

## Wichtige Dateien

- `rrbot/rules.py`: Regeln für stille Teilnehmer und Fristen.
- `rrbot/service.py`: Dienstbetrieb mit Discord-Anbindung.
- `rrbot/store.py`: SQLite-Speicher und Sicherung.
- `rrbot/sheets.py`: Einlesen von Formular- und Anwesenheitsdaten.
- `tests/`: Automatische Tests mit erfundenen Daten.

## Belege

Beschrieben aus der privaten Projektdokumentation und den Anleitungsvideos vom 06.12.2026. Testzahl aus dem Arbeitsprotokoll vom 07.12.2026. Der Code ist nicht öffentlich.

- [Portfolio: Discord operations bot for Remote Rizq](https://atakan-24.github.io/)

## Bilder und Demos

- [1:14 Minuten · Erklärvideo auf Englisch (Musik: Kevin MacLeod, CC BY 4.0).](../assets/discord-bot/guide.mp4)
- [1:13 Minuten ohne Ton · Rundgang in Discord mit Beispielkanälen.](../assets/discord-bot/walkthrough.mp4)
- [Wo ist was: ein Kanal, eine Aufgabe](../assets/discord-bot/e-1.png)
- [#bot-commands: dem Bot sagen, was er tun soll](../assets/discord-bot/e-2.png)
- [#bot-follow-ups: Teilnehmer, die dich brauchen](../assets/discord-bot/e-3.png)
- [#bot-attendance: wer in der Sitzung war](../assets/discord-bot/e-4.png)
- [#meet-email: Teilnehmer verknüpfen ihre Google-Meet-Adresse](../assets/discord-bot/e-5.png)
- [#bot-status: ist der Bot online](../assets/discord-bot/e-6.png)
- [Das Team bekommt den Hinweis.](../assets/discord-bot/d-2.jpg)
- [Terminerinnerungen mit @everyone.](../assets/discord-bot/d-3.jpg)
- [Tägliche Formularprüfung um 22:00 UK-Zeit.](../assets/discord-bot/d-4.jpg)
- [/autopilot für das Team.](../assets/discord-bot/d-5.jpg)
- [Hinweise zu stillen Teilnehmern in Discord.](../assets/discord-bot/d-7.jpg)
- [Tägliche Formularprüfung in Discord.](../assets/discord-bot/d-8.jpg)
