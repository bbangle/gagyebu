# Version B: no install

Only Claude and your Google account. No bot, no script, no token. You collect the records; Claude
organizes them into your Google Sheet.

```
screenshots in the chat ─┐
Drive "Ledger inbox" folder ├─▶ Claude + gagyebu skill ─▶ Log tab ─▶ month tab + Summary tab
card / bank statement file ─┘          (asks about unclear items right in the chat)
```

## What you need

- A Google account
- A paid Claude plan with the **Google Drive** and **Google Sheets** connectors turned on
- The `gagyebu` skill installed (see the main README)

## Set up (about 5 minutes)

1. Install the skill (README → Install).
2. Turn on the Google Drive and Google Sheets connectors in Claude.
3. Say **"set up my household ledger"** (or "가계부 설정해줘"). The skill:
   - checks the connectors and tells you if one is missing,
   - asks for your sheet link or makes a new sheet (if it can't, it asks you to open
     https://sheets.new and paste the link),
   - asks one question at a time: labels and currency, people, categories, fixed monthly items,
     where records come from, how often you'll organize,
   - shows a summary and creates the tabs only after you say yes.

## Feeding it records

Use any mix of these:

| Way | How | Good for |
|---|---|---|
| Chat attachments | Paste screenshots or type "lunch 12.50" in the chat | quick, while you're in Claude |
| Drive inbox folder | Share a photo from your phone's gallery to Google Drive → folder "Ledger inbox" | family members; collecting during the week |
| Statement file | Download the month's transactions (CSV or Excel) from your card or bank app and attach it | the fewest missed items |

Tip: a monthly statement file plus screenshots only for cash and unclear payments is the least work
and misses the least.

To let family add to the inbox, share the Drive folder with them (Drive → folder → Share).

## Organizing

Say **"organize my ledger"** (or `/gagyebu 2026.12` for a specific month), once a week works well.
The skill tells you what it found ("14 new: 9 photos, 4 notes, 1 statement with 38 rows"), asks
"Go ahead?", writes the month tab, asks about anything unclear right there, and updates the
**Summary** tab.

It remembers which inbox photos it already read (their IDs are in the Log tab), so you don't need to
move or delete them.

## Limits to know

- Nothing happens until you ask. If nobody uploads, nothing gets recorded.
- Many photos at once can hit Claude usage limits. Weekly is safer than monthly.
- In the Claude app the skill keeps no files between chats. All settings live in the sheet's
  **Settings** tab, so any new chat picks up where you left off.

## Privacy

- Your photos stay in your Drive (or in your chat). Nothing is sent to the authors of this project.
- Claude reads the photos when organizing. It never writes card, account or ID numbers.
