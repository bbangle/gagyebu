# Version A: Google Drive + Telegram

The family posts receipts and notes in a Telegram group. A small bot that runs inside your Google
Sheet (Google Apps Script) saves them to the sheet and to Google Drive. Claude organizes them with
the `gagyebu` skill, and the bot posts Claude's questions back to the group.

No server, no Google Cloud project. About 30 minutes, once, on a computer.

```
Family ─(photos, "lunch 12000")─▶ Telegram group ─▶ Apps Script bot (every 5 min)
                                                     ├─ photo → Google Drive "Ledger bot photos/YYYY-MM/"
                                                     └─ row   → sheet "Log" tab
Claude + gagyebu skill ─▶ month tab + Summary tab
         unclear item  ─▶ "Questions" tab ─▶ bot posts it with the photo ─▶ reply ─▶ next run applies it
```

## What you need

- A Google account
- Telegram on your phone (everyone who will post)
- A paid Claude plan with the Google Drive and Google Sheets connectors, and the `gagyebu` skill
  installed (see the main README)

## 1. Make the sheet and the bot script (computer)

1. Create a blank Google Sheet: open https://sheets.new and name it, for example, "Household ledger".
2. In the sheet: **Extensions → Apps Script**.
3. Delete what is in `Code.gs`, paste the whole content of [`telegram-bot/Code.gs`](../telegram-bot/Code.gs),
   and click **Save** (disk icon).
4. Go back to the sheet tab and reload the page. A new menu **Ledger bot** (or **가계부 봇**)
   appears after a few seconds.
5. **Ledger bot → 1. Prepare sheet**. Type `en` (or `ko` for Korean labels).
   - Google asks for permission the first time: choose your account. If you see "Google hasn't
     verified this app", click **Advanced → Go to (project name) (unsafe)** → **Allow**. This is your
     own script in your own account; it asks for access to this sheet, Drive (to save photos) and
     external requests (to talk to Telegram).
   - It creates the **Settings**, **Log** and **Questions** tabs and a Drive folder "Ledger bot photos".

## 2. Create the Telegram bot (phone)

1. In Telegram, open **@BotFather** → send `/newbot`.
2. Give it a name (e.g. "Our ledger") and a username that ends in `bot`.
3. BotFather replies with a **token** like `123456:ABC...`. Keep it private: don't post it in chats or
   email.
4. Still in BotFather: `/setprivacy` → choose your bot → **Disable**. Without this the bot can't see
   ordinary messages in groups.

## 3. Connect them (computer)

1. In the sheet: **Ledger bot → 2. Enter bot token**, paste the token. It checks the token and stores it
   in the script's properties (not in the sheet).
2. **Ledger bot → 3. Start bot**. From now on it checks Telegram every 5 minutes, even when your
   computer is off.

## 4. Make the group (phone)

1. Create a Telegram group with the family members and add your bot.
   (If you changed privacy after adding the bot, remove it and add it again.)
2. In the group, send `/connect`. The bot answers within 5 minutes and only listens to this group from
   then on.
3. Each person can send `/name Alex` to set the name shown in the ledger.
4. Test: post `test 1000`. Within 5 minutes you get 👍 and a row appears in the **Log** tab. Reply
   `cancel` to that message → 👌 and the row's status becomes `cancelled`.

## 5. First run in Claude

Open Claude and say "set up my household ledger" (or "가계부 설정해줘"). The skill checks the
connectors, finds your sheet (or asks for its link), asks the remaining setup questions one at a time,
shows a summary, and only then writes the settings and the month template.

After that:
- "organize my ledger" / `/gagyebu 2026.12` whenever you want, or
- if your Claude environment has scheduled tasks, the skill can set up a monthly run for the 1st day
  (`plugins/gagyebu/skills/gagyebu/references/scheduled-task.md`).

## Using it every day

- Post payment screenshots, receipt photos, or notes: `lunch 12.50`, `taxi yesterday 18`.
- Small talk in the group is fine. Messages ending in `?` or without a number get no 👍, and the skill
  leaves out conversation when organizing.
- Wrong post → reply `cancel` to it.
- When the bot asks a question, **reply to that message**: `Food 12`, `yes`, `skip`.
- Family members who don't use Claude can open the **Summary** tab.

## Troubleshooting

| Problem | Fix |
|---|---|
| No 👍 after 5 minutes | Sheet menu **Ledger bot → Status**. Auto check should be "on"; if not, **3. Start bot**. Check that you sent `/connect` in the group. |
| The bot sees commands but not normal messages | BotFather `/setprivacy` → Disable, then remove and re-add the bot to the group. |
| "Authorization required" email from Google | Open Apps Script, run `poll` once from the editor, and allow again. |
| Status shows an old "Last check" | Apps Script → **Executions** shows errors. Google limits how much a free script can run per day; with a 5-minute check one household is well inside it. If you still hit it, set `POLL_MINUTES = 10` in `Code.gs`. |
| Want to stop | **Ledger bot → Stop bot**. Your data stays in the sheet and Drive. |

## Privacy

- Photos and records stay in your Google Drive and sheet. Nothing is sent to the authors of this project.
- The bot token is stored only in the Apps Script project. Anyone with edit access to the script can see
  it, so don't share the sheet with editing rights beyond your family.
- When Claude organizes the ledger, it reads the photos. It never writes card, account or ID numbers.

## Already run your own server?

The bot is a single Apps Script file and only uses the Telegram Bot API and Google's built-in
services. If you would rather run a Python bot on your own machine, keep the same tabs and columns
(`plugins/gagyebu/skills/gagyebu/references/sheet-layout.md`) and the skill works unchanged.
