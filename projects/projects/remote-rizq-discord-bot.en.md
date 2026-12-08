# remote-rizq-discord-bot

Private · Application · 2026-12-08

Discord bot for Remote Rizq, an online coaching program. It sends one grouped follow-up list each morning, flags quiet students, reminds everyone of events and reads attendance and form exports. Client build, private source.

## Purpose

The team looks after more than 150 student channels. The bot tells them who needs a check-in instead of someone reading every channel by hand. It does not message students on its own; the team stays in charge.

![Structure](../diagrams/remote-rizq-discord-bot.en.svg)

## Features

- Quiet-student alerts: weekly group after 7 and 14 days, monthly group after 30 days, in a private team channel.
- One grouped follow-up list from 9:00 UK time.
- Reminders for scheduled Discord events in the morning and 5 hours and 1 hour before, pinging @everyone in #announcements.
- Daily form check after 22:00 UK time for the Application Phase role.
- Imports attendance and form exports as CSV.
- `/autopilot` switches each automation on or off; all start switched off.

## Structure

- Python with discord.py and SQLite; the same rule core runs as an offline demo and as a service.
- Private settings, credentials and real exports stay outside Git.
- Runs as a service on an always-on mini PC; the database is backed up before changes.
- 244 automated tests (as of 7 Dec 2026).

## Status and limits

- Source code private; this page describes the structure without code.
- Videos and screens show sample channels such as #student-a only; chat history is hidden.
- The form check needs an approved response sheet the bot is allowed to read.

## Key files

- `rrbot/rules.py`: Rules for quiet students and deadlines.
- `rrbot/service.py`: Service mode with the Discord connection.
- `rrbot/store.py`: SQLite store and backup.
- `rrbot/sheets.py`: Reads form and attendance data.
- `tests/`: Automated tests with invented data.

## Sources

Described from the private project documentation and the guide videos of 6 December 2026. Test count from the work log of 7 December 2026. The code is not public.

- [Portfolio: Discord operations bot for Remote Rizq](https://atakan-24.github.io/)

## Images and demos

- [1:14 minutes · explainer (music: Kevin MacLeod, CC BY 4.0).](../assets/discord-bot/guide.mp4)
- [1:13 minutes, silent · walkthrough in Discord with sample channels.](../assets/discord-bot/walkthrough.mp4)
- [Where is what: one channel, one job](../assets/discord-bot/e-1.png)
- [#bot-commands: tell the bot what to do](../assets/discord-bot/e-2.png)
- [#bot-follow-ups: students who need you](../assets/discord-bot/e-3.png)
- [#bot-attendance: who was in the session](../assets/discord-bot/e-4.png)
- [#meet-email: students link their Google Meet email](../assets/discord-bot/e-5.png)
- [#bot-status: is the bot online](../assets/discord-bot/e-6.png)
- [The team gets the alert.](../assets/discord-bot/d-2.jpg)
- [Event reminders with @everyone.](../assets/discord-bot/d-3.jpg)
- [Daily form check at 22:00 UK time.](../assets/discord-bot/d-4.jpg)
- [/autopilot team controls.](../assets/discord-bot/d-5.jpg)
- [Student follow-up alerts in Discord.](../assets/discord-bot/d-7.jpg)
- [Daily form check in Discord.](../assets/discord-bot/d-8.jpg)
