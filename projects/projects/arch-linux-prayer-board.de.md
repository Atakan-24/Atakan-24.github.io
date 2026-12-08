# arch-linux-prayer-board

Öffentlich · Anwendung · 2026-12-08

Islamische Gebetszeiten für den Linux-Desktop als Vollbild-Tafel, kompakte Leiste und passives Hintergrundbild. Python mit GTK 3 und Cairo; die Zeiten kommen aus dem Fazilet-Kalender und werden zwischengespeichert. Version 0.5.1 ist ein Quellpaket für die Installation pro Benutzer.

## Zweck

Die Tafel zeigt das nächste Gebet, einen Countdown und die Ortszeit einer gewählten Stadt und dient zugleich zum Üben arabisch-indischer Ziffern. Sie ist für Arch-Linux-Ricing mit bspwm/X11 gebaut und unterstützt Wayland, wenn der Compositor Layer-Shell anbietet.

![Struktur](../diagrams/arch-linux-prayer-board.de.svg)

## Funktionen

- Vollbild-Tafel mit Ortswahl, Countdown, Ortszeit und umschaltbaren arabischen oder umschriebenen Gebetsnamen.
- Kompakte Leiste `--bar` mit Position, Vorschau und optionaler Stadtuhr; passiver Hintergrund `--wall` unter X11 oder Wayland mit Layer-Shell.
- Einmalige Ausgabe `--waybar` und `--polybar` aus den zwischengespeicherten Zeiten für vorhandene Leisten.
- Einstellungen für Logo, Zahlenregen, Anzeigeformat und Lernkarten, Oberfläche auf Englisch oder Deutsch und Zurücksetzen auf die Standardansicht.
- Anzeige- und Energie-Timer für ruhiges Zeichnen und Abdunkeln; der CPU-Sparmodus begrenzt Animationen auf acht Bilder pro Sekunde.

## Aufbau

- `app/data.py` holt den Zeitplan, prüft jeden Tag auf Vollständigkeit und Reihenfolge und speichert ihn unter `~/.cache/arch-prayer-board`.
- `app/view.py`, die `board_*`-Module und `prayer_bar.py` zeichnen Tafel und Leiste mit GTK und Cairo; `ui_language.py` enthält die deutschen und englischen Texte.
- `install.sh` installiert pro Benutzer nach `~/.local`, ohne sudo, und ersetzt keine vorhandenen Dateien. `desktop-ui/` enthält eine optionale bspwm-Desktop-Suite mit App-Rad, Starter und Quran-Übung.
- `tests/` enthält Unit-Tests für Aussehen, Leiste, Bedienelemente, Energie, Anzeige und Sprache sowie Smoke-Tests für echte Leisten- und Hintergrundfenster.

## Stand und Grenzen

- Der erste Start braucht Internet; danach wird der Zwischenspeicher genutzt, solange er das aktuelle Datum abdeckt.
- Die Verankerung unter Wayland braucht gtk-layer-shell und Unterstützung durch den Compositor. Sonst ist die Leiste ein normales Fenster, und `--wall` beendet sich, ohne das Hintergrundbild zu ändern.
- KDE, GNOME, Hyprland, mehrere Monitore und Skalierung sind nicht in allen Kombinationen geprüft.
- Die Desktop-Suite in `desktop-ui/` ist eine frühe Beta, nur unter Arch mit bspwm/X11 getestet. Persönliche Erweiterungen aus dem Rundgang (Polybar-Thema, Erinnerungsdienste, Fensterregeln) gehören nicht zum Paket.
- Im Hauptverzeichnis liegt keine Lizenzdatei. Die Tests wurden für diese Seite nicht ausgeführt.

## Einstieg

Release-Archiv und SHA256SUMS herunterladen, prüfen, entpacken und als Desktop-Benutzer installieren. Benötigt Python 3.10+, GTK 3, PyGObject, Pycairo, curl, Node.js und tzdata.

```sh
sha256sum -c SHA256SUMS
tar -xzf arch-prayer-board-0.5.1.tar.gz
cd arch-prayer-board-0.5.1
sh install.sh
```

## Wichtige Dateien

- `app/data.py`: Zeitplan holen, prüfen und zwischenspeichern.
- `app/view.py`: Vollbild-Tafel mit GTK und Cairo.
- `app/prayer_bar.py`: Kompakte Leiste und Ausgabe für Waybar und Polybar.
- `install.sh`: Installation pro Benutzer ohne sudo.
- `install-ricing.sh`: Gemeinsame Installation mit Hermes Ricing oder nur einem der beiden Teile.
- `desktop-ui/`: Optionale bspwm-Desktop-Suite, frühe Beta.
- `docs/PLATFORMS.md`: Leiste, Hintergrund und Verhalten unter X11 und Wayland.

## Belege

README, docs/PLATFORMS.md, Dateiliste, app/data.py und die Releases am 08.12.2026 statisch geprüft (Commit 77fc8f0). Das Video stammt aus dem Repository. Installation und Tests wurden hier nicht ausgeführt.

- [README.md](https://github.com/Atakan-24/arch-linux-prayer-board/blob/main/README.md)
- [docs/PLATFORMS.md](https://github.com/Atakan-24/arch-linux-prayer-board/blob/main/docs/PLATFORMS.md)
- [app/data.py](https://github.com/Atakan-24/arch-linux-prayer-board/blob/main/app/data.py)
- [Releases](https://github.com/Atakan-24/arch-linux-prayer-board/releases)

## Bilder und Demos

- [26 Sekunden, aufgenommen auf einem laufenden Arch-Linux-Desktop.](../assets/ricing/arch-walk.mp4)
- [Gebetstafel mit Countdown, Uhr und den Gebetszeiten des Tages](../assets/ricing/a-1.jpg)
- [Die Tafel als Hintergrund hinter offenen Programmen](../assets/ricing/a-2.jpg)
- [Einstellungen für den Ziffernregen](../assets/ricing/a-3.jpg)
- [Dichter Ziffernregen hinter der Tafel](../assets/ricing/a-4.jpg)
- [Ruhige Tafel ohne Regen](../assets/ricing/a-5.jpg)
- [Vollständiger Rundgang mit Kapiteln.](https://atakan-24.github.io/arch-linux-prayer-board/)
