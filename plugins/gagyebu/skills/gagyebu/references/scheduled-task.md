# Monthly scheduled task (optional)

Use this only where the host can run scheduled tasks with the Google Drive and Google Sheets
connectors (for example Claude Code on the web). Offer it during setup, question 8. Replace
`<SHEET LINK>` with the ledger's link before creating the task. Suggested schedule: days 1 to 7 of
each month, early morning in the user's time zone. Day 1 does the full run; days 2 to 7 only apply
answers that came in from the group.

The prompt is written in English; the skill still writes labels in the sheet's language.

---

```
Run the gagyebu skill in unattended mode for the ledger at <SHEET LINK>.

1. Read the settings tab. If setup is incomplete, add one notice row to the questions tab saying
   "Ledger setup is incomplete, please run the gagyebu skill once in a chat", change nothing else,
   and stop.
2. Find today's date in the ledger's time zone (settings `timezone`). If the day is not 1 to 7, do
   nothing and reply "not a ledger day".
3. Target month = the previous month.
4. Every day 1 to 7: apply answered questions (organizing-rules.md, step 1).
5. Day 1 only: organize all `new` records of the target month (steps 0 and 2 to 6). Put every
   question in the questions tab. Then add one notice row with the month's summary.
6. If anything changed, rewrite the summary tab and set `last_run`.
7. Never write card, account or ID numbers. Never edit other months or delete anything.
8. Final reply: target month, rows added, total spending, open questions, and any step that failed
   with the reason.
```
