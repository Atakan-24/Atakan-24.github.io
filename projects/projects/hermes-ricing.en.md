# hermes-ricing

Public · Application · 2026-12-08

Five plugins for the Hermes Desktop agent app that add Quran memorization, a prayer-time background and compact workspace meters. Release v1.0.0 installs the code on macOS and Arch Linux; recitations and translations are supplied separately.

## Purpose

Memorization sits next to everyday agent work instead of in a separate app. A surah can be repeated, paused and resumed while the chat stays open, and the Desert Matrix theme shows the next prayer time in the chat background.

![Structure](../diagrams/hermes-ricing.en.svg)

## Features

- Single surahs (90–114) or separate learning and review lists; memorized surahs are marked apart from listening counts.
- Repetitions with pause and resume; completed repetitions are kept and the remaining playback time is estimated.
- Verse timing files per recording; word highlighting only where a verified word-level alignment exists.
- Desert Matrix background with a prayer timetable preview, Quran focus dimming and an English/German interface switch.
- Read-only quota meters for Codex and Claude, a context-usage breakdown and a reasoning-effort control in the composer.

## Structure

- Each plugin is one JavaScript file under `plugins/`, built on the Hermes plugin SDK and React; UI texts live in explicit translation tables.
- `install.py` copies the five entry points into the Hermes `desktop-plugins` folder, records SHA-256 digests in a manifest and writes atomically.
- The installer refuses symbolic links and foreign plugins of the same name; uninstall removes only unchanged, managed entry points.

## Status and limits

- Code only: recitations, translations and word-timing files are not bundled and must be added to the audio plugin's data folder before playback works.
- Requires an existing compatible Hermes Desktop; the plugins depend on its SDK and do not run on their own.
- The location picker needs an external timetable bridge and city catalog that this repository does not provide.
- The repository has no automated tests and no license file. The README says the portable data workflow is still in development.
- Images and videos use demo values or cropped captures; some show an earlier development build.

## Getting started

Run as your normal user with an existing compatible Hermes Desktop and Python 3.10+. `python3 install.py uninstall` removes it again.

```sh
python3 install.py install
```

## Key files

- `install.py`: Install and uninstall with a manifest and digests.
- `plugins/audio-regler/plugin.js`: Quran playback, repetitions, verse timing and focus; the largest plugin.
- `plugins/desert-matrix/plugin.js`: Background, prayer timetable preview and its own view.
- `plugins/abo-leiste/plugin.js`: Two read-only quota meters.
- `plugins/kontext-anzeige/plugin.js`: Context usage by category.
- `plugins/denk-skala/plugin.js`: Reasoning-effort control mapped to the Hermes menu.
- `docs/GALLERY.md`: Screenshot gallery and controls guide, also in German.

## Sources

Statically reviewed the README, install.py and the five plugin files on 8 December 2026 (commit 048ec5a). The installer was read, not run here. The videos come from the project's GitHub Pages site.

- [README.md](https://github.com/Atakan-24/hermes-ricing/blob/main/README.md)
- [install.py](https://github.com/Atakan-24/hermes-ricing/blob/main/install.py)
- [plugins/](https://github.com/Atakan-24/hermes-ricing/tree/main/plugins)
- [Release v1.0.0](https://github.com/Atakan-24/hermes-ricing/releases/tag/v1.0.0)

## Images and demos

- [16 seconds, silent: Quran focus and animated Arch background, macOS with demo values.](https://atakan-24.github.io/hermes-ricing/media/hermes-workspace-motion.mp4)
- [13 seconds, silent: Al-Ikhlas recitation with word highlighting, recorded on Arch Linux.](https://atakan-24.github.io/hermes-ricing/media/live-2026-12-05/quran.mp4)
- [Full setup: Quran bar, prayer time and Desert Matrix background](../assets/ricing/h-1.jpg)
- [Quran focus mode](../assets/ricing/h-2.jpg)
- [Reciter and playback settings](../assets/ricing/h-3.jpg)
- [Practice lists for learning and memorized surahs](../assets/ricing/h-4.jpg)
- [Prayer timetable preview](../assets/ricing/h-5.jpg)
- [German interface](../assets/ricing/h-6.jpg)
- [Project page with all videos.](https://atakan-24.github.io/hermes-ricing/)
