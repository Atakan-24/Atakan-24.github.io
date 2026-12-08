# simple-rec

Public · Application · 2026-12-08

A Mac screen recorder that AI assistants can operate. Screen, system sound and microphone become a local timeline of apps, on-screen text and speech, plus a built-in editor. The public repository holds downloads and instructions; the source code is private.

## Purpose

After recording, you tell Claude Code or Codex how to cut it instead of placing every cut by hand. The app stores each recording so an agent can read and edit it.

![Structure](../diagrams/simple-rec.en.svg)

## Features

- Screen, camera, system sound and microphone in one recording; switch sources or pause mid-recording.
- Local processing after stop: timestamped transcript, on-screen text (Apple Vision) and the active app as a timeline.
- Editor with timeline, split, delete, undo, zoom, captions and export.
- An MCP server lets Claude Code and Codex list, search and cut recordings.
- In-app update check with checksum; free beta with a 30-day trial.

## Structure

- Swift/AppKit app using ScreenCaptureKit for screen and system sound.
- Python steps after recording: join parts, Whisper (MLX) for speech, results in `info.json`, `transcript.md` and `verlauf.md`.
- Edits are a list of pieces in `info.json`, rendered with ffmpeg and the hardware encoder; the original stays untouched.
- Everything runs locally on the Mac; recordings do not leave the machine.

## Status and limits

- Apple silicon Macs only (M1 or newer) with macOS 15 or newer.
- Beta 0.9.8 from 27 Nov 2026, not yet notarized by Apple; on first launch use "Open Anyway" in System Settings.
- Source code private; the repository holds only the README and an image, packages live in the simple-rec-releases repository.

## Key files

- `README.md`: Download, requirements and the first-launch beta note.
- `assets/`: Website image for the README.

## Sources

Read the public README (commit c12781f) and releases on 8 December 2026. Structure and features are described from the developer's private project handover; the code itself is not public.

- [README.md](https://github.com/Atakan-24/simple-rec/blob/main/README.md)
- [Simple REC website](https://simplerec.teamgoldllc.de)
- [Release v0.9.8-beta](https://github.com/Atakan-24/simple-rec-releases/releases/tag/v0.9.8-beta)

## Images and demos

- [1:22 minutes · studio tour from the Simple REC website.](https://simplerec.teamgoldllc.de/assets/home24/studio-tour-720.mp4)
- [The Simple REC website](../assets/simple-rec/site.jpg)
- [Website with download and demo.](https://simplerec.teamgoldllc.de)
