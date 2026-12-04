---
name: gagyebu
description: Household ledger (가계부). Turns receipts, payment screenshots, card/bank statements and short notes like "lunch 12000" into a Google Sheet ledger with monthly tabs and a summary. On first run it checks the environment and asks the setup questions. Use for "가계부 정리해줘", "/gagyebu 2026.12", "set up my household ledger", "organize this month's expenses".
---

# Gagyebu: household ledger

Collects a household's spending records and writes them into the user's own Google Sheet:
one tab per month, a summary tab, and a questions tab for anything unclear.

Two ways to feed it (the sheet layout and this skill are the same for both):

- **Version A, Telegram:** the family posts photos and notes in a Telegram group. A small
  Google Apps Script bot ([`telegram-bot/Code.gs`](https://github.com/bbangle/gagyebu/blob/main/telegram-bot/Code.gs)) saves them into the
  sheet's log tab. No server.
- **Version B, no install:** the user attaches screenshots in the chat, drops them in a Google
  Drive inbox folder, or uploads a card/bank statement file. Nothing to install besides this skill.

## Language

Reply in the user's language. Sheet labels (tab names, headers, statuses, default categories)
follow the `language` setting, `ko` or `en`; see `references/sheet-layout.md`. If there is no
setting yet, use the language the user writes in.

## Every run, in this order

1. **Check the environment** (`references/setup-flow.md`, part 1). Find out what this host can
   do: Google Drive / Google Sheets connector, file attachments, scheduled tasks. Then find the
   ledger sheet and read its settings tab.
2. **Set up if needed** (`references/setup-flow.md`, part 2). If there is no sheet, no settings
   tab, or a required setting is missing, run the setup interview: one question at a time,
   suggest a default for each, show the full summary, and write the settings only after the user
   confirms. Do not start organizing before setup is confirmed.
3. **Confirm the run** (`references/setup-flow.md`, part 3). Say what you are about to do: the
   period, where the records come from, how many new records you found, and which tabs you will
   write. Wait for "go" (or a correction). Skip this only in unattended mode.
4. **Organize** (`references/organizing-rules.md`): apply answered questions first, then read
   new records (photos, notes, statement rows), merge duplicates, drop chit-chat, categorize,
   and write the month tab.
5. **Ask** about anything unclear. In a live chat, ask right away, a few at a time. Otherwise,
   or for leftovers, add rows to the questions tab (version A's bot posts them to the group).
6. **Update the summary tab** (`references/sheet-layout.md`).
7. **Report** in a few lines: period, rows added, total spending and change from the previous
   month, open questions, link to the sheet. If a step failed, say which and why.

## Rules that always apply

- **Never write card numbers, account numbers or national ID / social security numbers**
  anywhere, even if a photo shows them. If a card must be told apart, use the last 4 digits only.
- **Do not invent.** If the amount, date or shop cannot be read, ask instead of guessing.
- **Touch only what this skill owns:** the target month tab, the log, questions and summary tabs,
  and the settings tab during setup. Never edit other months, the template, or any other tab.
  Never delete rows or files. Mark records with a status instead.
- **Write each record once.** Every ledger row keeps its record ID in the note column, so running
  the skill again never duplicates rows.
- **Photos stay in the user's own Drive.** Read them; do not copy them anywhere else. The summary
  holds totals and item names only.
- Tell the user once, during setup, that receipt photos they share are read by Claude.

## Unattended mode (scheduled task)

When the run comes from a scheduled task and nobody is there to answer:

- If setup is incomplete, change nothing. Add one `notice` row to the questions tab saying setup is
  needed, and stop.
- Skip the run confirmation. Put every question in the questions tab instead of asking.
- A ready-made prompt for a monthly scheduled task is in `references/scheduled-task.md`.

## Commands people use

- `/gagyebu` or "가계부 정리해줘": organize everything new since the last run.
- `/gagyebu 2026.12`: organize that month.
- "가계부 설정 바꿔줘" / "change ledger settings": re-run the setup interview, showing the
  current values as defaults.
- "가계부 요약" / "ledger summary": just read and explain the summary tab.

## Files

- `references/setup-flow.md`: environment checks, setup questions, run confirmation
- `references/sheet-layout.md`: tabs, columns, statuses, Korean and English labels
- `references/organizing-rules.md`: how to read records, dedupe, categorize, ask
- `references/scheduled-task.md`: prompt template for a monthly scheduled task
- `examples/`: a fictional household, its inputs and the resulting ledger
