# arch-linux-prayer-board

Public · Application · 2026-12-08

Islamic prayer times for the Linux desktop as a full-screen board, a compact bar and a passive wallpaper. Python with GTK 3 and Cairo; times come from the Fazilet Calendar and are cached. Release 0.5.1 is a per-user source package.

## Purpose

The board shows the next prayer, a countdown and the local time for a chosen city, and doubles as practice for Arabic-Indic numerals. It is built for Arch Linux ricing with bspwm/X11 and supports Wayland where the compositor offers layer-shell.

![Structure](../diagrams/arch-linux-prayer-board.en.svg)

## Features

- Full-screen board with location chooser, countdown, local time and switchable Arabic or transliterated prayer names.
- Compact `--bar` with placement, preview and optional city clock; passive `--wall` background on X11 or Wayland layer-shell.
- One-shot `--waybar` and `--polybar` output from cached times for existing panels.
- Appearance controls for logo, number rain, readout format and learning cards, an English or German interface and a reset to defaults.
- Display and power timers for quiet rendering and dimming; a CPU saver caps animation at eight frames per second.

## Structure

- `app/data.py` fetches the timetable, checks each day for completeness and order, and caches it under `~/.cache/arch-prayer-board`.
- `app/view.py`, the `board_*` modules and `prayer_bar.py` draw the board and bar with GTK and Cairo; `ui_language.py` holds the English and German texts.
- `install.sh` installs per user into `~/.local` without sudo and refuses to replace existing files. `desktop-ui/` holds an optional bspwm desktop suite with an app wheel, launcher and Quran practice.
- `tests/` contains unit tests for appearance, bar, controls, power, readout and language, plus smoke tests that open real bar and wallpaper windows.

## Status and limits

- The first launch needs internet; afterwards the cached timetable is used while it covers the current date.
- Wayland anchoring needs gtk-layer-shell and compositor support. Otherwise the bar is a normal window, and `--wall` exits without changing the wallpaper.
- KDE, GNOME, Hyprland, multi-monitor and scaling combinations are not universally validated.
- The desktop suite in `desktop-ui/` is an early beta, tested only on Arch with bspwm/X11. Personal integrations from the walkthrough (Polybar theme, reminder services, window rules) are not part of the package.
- There is no license file at the repository root. The tests were not run for this page.

## Getting started

Download the release archive and SHA256SUMS, verify, unpack and install as the desktop user. Needs Python 3.10+, GTK 3, PyGObject, Pycairo, curl, Node.js and tzdata.

```sh
sha256sum -c SHA256SUMS
tar -xzf arch-prayer-board-0.5.1.tar.gz
cd arch-prayer-board-0.5.1
sh install.sh
```

## Key files

- `app/data.py`: Fetches, checks and caches the timetable.
- `app/view.py`: Full-screen board with GTK and Cairo.
- `app/prayer_bar.py`: Compact bar and Waybar/Polybar output.
- `install.sh`: Per-user installation without sudo.
- `install-ricing.sh`: Combined installation with Hermes Ricing, or either part alone.
- `desktop-ui/`: Optional bspwm desktop suite, early beta.
- `docs/PLATFORMS.md`: Bar, wallpaper and behaviour on X11 and Wayland.

## Sources

Statically reviewed the README, docs/PLATFORMS.md, file list, app/data.py and releases on 8 December 2026 (commit 77fc8f0). The video comes from the repository. Installation and tests were not run here.

- [README.md](https://github.com/Atakan-24/arch-linux-prayer-board/blob/main/README.md)
- [docs/PLATFORMS.md](https://github.com/Atakan-24/arch-linux-prayer-board/blob/main/docs/PLATFORMS.md)
- [app/data.py](https://github.com/Atakan-24/arch-linux-prayer-board/blob/main/app/data.py)
- [Releases](https://github.com/Atakan-24/arch-linux-prayer-board/releases)

## Images and demos

- [26 seconds, recorded on a running Arch Linux desktop.](../assets/ricing/arch-walk.mp4)
- [Prayer board with countdown, clock and the day's prayer times](../assets/ricing/a-1.jpg)
- [The board as wallpaper behind open apps](../assets/ricing/a-2.jpg)
- [Settings for the digit rain](../assets/ricing/a-3.jpg)
- [Dense digit rain behind the board](../assets/ricing/a-4.jpg)
- [Calm board without rain](../assets/ricing/a-5.jpg)
- [Full walkthrough with chapters.](https://atakan-24.github.io/arch-linux-prayer-board/)
