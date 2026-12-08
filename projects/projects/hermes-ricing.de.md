# hermes-ricing

Öffentlich · Anwendung · 2026-12-08

Fünf Plugins für die Agenten-App Hermes Desktop: Quran auswendig lernen, Gebetszeiten im Hintergrund und kompakte Anzeigen im Arbeitsbereich. Version 1.0.0 installiert den Code auf macOS und Arch Linux; Rezitationen und Übersetzungen kommen separat dazu.

## Zweck

Das Auswendiglernen liegt neben der täglichen Arbeit mit Agenten statt in einer eigenen App. Eine Sure lässt sich wiederholen, pausieren und fortsetzen, während der Chat offen bleibt, und das Desert-Matrix-Thema zeigt die nächste Gebetszeit im Chat-Hintergrund.

![Struktur](../diagrams/hermes-ricing.de.svg)

## Funktionen

- Einzelne Suren (90–114) oder getrennte Lern- und Wiederholungslisten; auswendig gelernte Suren werden getrennt von Hörzählern markiert.
- Wiederholungen mit Pause und Fortsetzen; erledigte Wiederholungen bleiben erhalten, die restliche Abspielzeit wird geschätzt.
- Verszeiten pro Aufnahme; Wort-Hervorhebung nur, wo eine geprüfte Wort-Zuordnung vorliegt.
- Desert-Matrix-Hintergrund mit Gebetszeiten-Vorschau, Quran-Fokus zum Abdunkeln und Umschalter für Englisch und Deutsch.
- Nur lesende Kontingentanzeigen für Codex und Claude, Aufschlüsselung der Kontextnutzung und ein Regler für die Denkstufe im Eingabefeld.

## Aufbau

- Jedes Plugin ist eine JavaScript-Datei unter `plugins/` auf Basis des Hermes-Plugin-SDK und React; die Oberflächentexte stehen in eigenen Übersetzungstabellen.
- `install.py` kopiert die fünf Einstiegspunkte in den Hermes-Ordner `desktop-plugins`, hält SHA-256-Prüfsummen in einem Manifest fest und schreibt atomar.
- Der Installer verweigert symbolische Links und fremde Plugins mit gleichem Namen; die Deinstallation entfernt nur unveränderte, selbst verwaltete Einstiegspunkte.

## Stand und Grenzen

- Nur Code: Rezitationen, Übersetzungen und Wortzeiten sind nicht enthalten und müssen vor der Wiedergabe in den Datenordner des Audio-Plugins gelegt werden.
- Braucht einen vorhandenen, kompatiblen Hermes Desktop; die Plugins hängen von dessen SDK ab und laufen nicht eigenständig.
- Die Ortswahl braucht eine externe Zeitplan-Anbindung und einen Städtekatalog, die dieses Repository nicht mitliefert.
- Das Repository hat keine automatischen Tests und keine Lizenzdatei. Laut README ist der portable Datenablauf noch in Arbeit.
- Bilder und Videos nutzen Beispielwerte oder zugeschnittene Aufnahmen; manche zeigen einen älteren Entwicklungsstand.

## Einstieg

Als normaler Benutzer mit vorhandenem, kompatiblem Hermes Desktop und Python 3.10+ ausführen. `python3 install.py uninstall` entfernt es wieder.

```sh
python3 install.py install
```

## Wichtige Dateien

- `install.py`: Installation und Deinstallation mit Manifest und Prüfsummen.
- `plugins/audio-regler/plugin.js`: Quran-Wiedergabe, Wiederholungen, Verszeiten und Fokus; das größte Plugin.
- `plugins/desert-matrix/plugin.js`: Hintergrund, Gebetszeiten-Vorschau und eigene Ansicht.
- `plugins/abo-leiste/plugin.js`: Zwei nur lesende Kontingentanzeigen.
- `plugins/kontext-anzeige/plugin.js`: Kontextnutzung nach Kategorien.
- `plugins/denk-skala/plugin.js`: Regler für die Denkstufe, verbunden mit dem Hermes-Menü.
- `docs/GALLERY.md`: Bildergalerie und Bedienhilfe, auch auf Deutsch.

## Belege

README, install.py und die fünf Plugin-Dateien am 08.12.2026 statisch geprüft (Commit 048ec5a). Der Installer wurde gelesen, hier aber nicht ausgeführt. Die Videos stammen von der GitHub-Pages-Seite des Projekts.

- [README.md](https://github.com/Atakan-24/hermes-ricing/blob/main/README.md)
- [install.py](https://github.com/Atakan-24/hermes-ricing/blob/main/install.py)
- [plugins/](https://github.com/Atakan-24/hermes-ricing/tree/main/plugins)
- [Release v1.0.0](https://github.com/Atakan-24/hermes-ricing/releases/tag/v1.0.0)

## Bilder und Demos

- [16 Sekunden ohne Ton: Quran-Fokus und bewegter Arch-Hintergrund, macOS mit Beispielwerten.](https://atakan-24.github.io/hermes-ricing/media/hermes-workspace-motion.mp4)
- [13 Sekunden ohne Ton: Rezitation von Al-Ikhlas mit Wort-Hervorhebung, aufgenommen unter Arch Linux.](https://atakan-24.github.io/hermes-ricing/media/live-2026-12-05/quran.mp4)
- [Gesamtansicht: Quran-Leiste, Gebetszeit und Desert-Matrix-Hintergrund](../assets/ricing/h-1.jpg)
- [Quran-Fokus](../assets/ricing/h-2.jpg)
- [Rezitator und Wiedergabe einstellen](../assets/ricing/h-3.jpg)
- [Übungslisten für Lernen und Auswendig](../assets/ricing/h-4.jpg)
- [Vorschau der Gebetszeiten](../assets/ricing/h-5.jpg)
- [Deutsche Oberfläche](../assets/ricing/h-6.jpg)
- [Projektseite mit allen Videos.](https://atakan-24.github.io/hermes-ricing/)
