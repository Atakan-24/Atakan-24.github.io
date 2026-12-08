# mobile-lab-app

Privat · Anwendung · 2026-12-08

Ein Projekt für einen mobilen Blutentnahme-Dienst in den USA: Buchungswebsite, installierbare Patienten-App und Klinikportal mit zehn Bereichen. Englisch und Spanisch. Kundenprojekt, anonymisiert, Quellcode privat.

## Zweck

Patienten buchen einen Hausbesuch, verfolgen ihn live und sehen, wie viele Blutabnahmen in ihrem Paket übrig sind. Die Klinik plant Termine und Personal an einer Stelle.

![Struktur](../diagrams/mobile-lab-app.de.svg)

## Funktionen

- Buchung in vier Schritten mit gespeicherten Adressen, Preisübersicht und Einwilligung.
- Besuch live mit Zeitleiste; Terminpass mit QR-Code und Kalenderdatei.
- Pakete mit Restguthaben; jede Buchung zieht eine Blutabnahme vom ältesten aktiven Paket ab.
- Klinikportal: Übersicht, Termine, Live-Besuche, Patienten, Personal, Leistungen, Abrechnung, Berichte, Support und Einstellungen.
- Sprachassistent, der Termine prüfen und das Buchungsformular ausfüllen kann.

## Aufbau

- React und TypeScript mit Vite; Website, Patienten-App und Portal in einer Anwendung.
- Supabase mit Row-Level Security; Änderungen durch Personal über rollengeprüfte Funktionen mit Protokoll und Ratenbegrenzung.
- Besuchsstatus per Realtime mit Polling als Ersatz.
- Playwright-Tests für Abläufe, Layout in zwei Browser-Engines und Installation auf dem Handy.

## Stand und Grenzen

- Private Vorschau mit Beispieldaten, noch kein Livebetrieb.
- Zahlung ist eine Demo; echte Zahlung, E-Mail-Versand und Kalenderabgleich sind noch nicht gebaut.
- Datenschutzseiten mit Blick auf US-Gesundheitsdaten, nicht zertifiziert und noch nicht juristisch geprüft.
- Kundenname und Code werden nicht veröffentlicht.

## Wichtige Dateien

- `src/app/BookingWizard.tsx`: Die vier Buchungsschritte.
- `src/app/LiveVisit.tsx`: Zeitleiste des laufenden Besuchs.
- `src/app/portal/`: Die zehn Bereiche des Klinikportals.
- `supabase/migrations/`: Schema, Row-Level Security und Funktionen.
- `tests/`: Playwright-Tests.

## Belege

Beschrieben aus der privaten Projektübersicht des Repos am 08.12.2026. Bilder aus der privaten Vorschau mit Beispieldaten. Der Code ist nicht öffentlich.

- [Portfolio: Patient app and clinic portal](https://atakan-24.github.io/)

## Bilder und Demos

- [Patienten-App: Besuch live, die Fachkraft ist unterwegs.](../assets/clinic/c-1.jpg)
- [Buchung: Datum und Uhrzeit wählen.](../assets/clinic/c-2.jpg)
- [Terminpass mit QR-Code.](../assets/clinic/c-3.jpg)
- [Klinikportal auf dem Handy mit Beispieldaten.](../assets/clinic/c-4.jpg)
- [Klinikberichte auf Spanisch im dunklen Modus.](../assets/clinic/c-5.jpg)
