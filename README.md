# gagyebu: a household ledger skill for Claude

[한국어](README.ko.md)

*Gagyebu* (가계부) is Korean for "household ledger". This Claude skill turns receipts, payment
screenshots, card/bank statements and short notes like "lunch 12.50" into a tidy Google Sheet:
one tab per month, a summary tab your family can read, and questions about anything unclear.

- **Asks before it acts.** On the first run it checks your environment (connectors, sheet,
  bot) and asks the setup questions one at a time: people, currency, categories, fixed monthly items,
  where records come from, how often to organize. It saves nothing until you confirm the summary.
  Every later run says what it's about to do and waits for "go".
- **Your data stays yours.** Everything lives in your own Google Sheet and Drive. Settings are a tab
  in that sheet, so any new chat continues where you left off.
- **Korean and English.** Tab names, headers and default categories follow your choice.

## Two versions

|  | **A. Google Drive + Telegram** | **B. No install** |
|---|---|---|
| How records come in | Family posts in a Telegram group; a bot saves them | You attach screenshots in Claude, use a Drive inbox folder, or upload a statement |
| Setup | About 30 min (sheet, Telegram bot, one Apps Script file) | About 5 min |
| Server | None. The bot runs inside Google Apps Script | None |
| Keys you handle | One Telegram bot token (kept in the script, not the sheet) | None |
| Unclear items | Bot asks in the group with the photo; you reply | Claude asks in the chat |
| Organizing | Monthly, or automatically where scheduled tasks exist | Weekly, when you ask |
| Guide | [docs/version-a-telegram.md](docs/version-a-telegram.md) | [docs/version-b-no-install.md](docs/version-b-no-install.md) |

Both use the same skill and the same sheet layout, so you can start with B and add the bot later.

## Install the skill

**Claude app / claude.ai**: download [`dist/gagyebu-skill.zip`](dist/gagyebu-skill.zip) and upload it
under Settings → Capabilities → Skills. Then turn on the Google Drive and Google Sheets connectors.
(Menu names may change; look for "Skills" in Settings.)

**Claude Code (plugin)**:

```
/plugin marketplace add bbangle/gagyebu
/plugin install gagyebu@gagyebu
```

**Claude Code (manual)**: copy `plugins/gagyebu/skills/gagyebu` to `~/.claude/skills/`.
Claude Code needs a Google Sheets/Drive MCP server for the sheet; without one, the skill offers to keep
the ledger in a local `.xlsx` file.

## Use

```
set up my household ledger        # first time: checks + questions + summary
organize my ledger                # everything new since last time
/gagyebu 2026.12                  # a specific month
change ledger settings            # re-run the questions with current values as defaults
```

Example with a fictional household: [examples/example-month.md](plugins/gagyebu/skills/gagyebu/examples/example-month.md)

## What it will never do

- Write card numbers, account numbers or national ID numbers anywhere, even if a photo shows them
- Edit other months or tabs it doesn't own, or delete rows or files
- Guess an amount it can't read. It asks instead.

Receipt photos you share are read by Claude to organize them. They are not sent anywhere else.

## Files

```
plugins/gagyebu/skills/gagyebu/
  SKILL.md                       the workflow and rules
  references/setup-flow.md       environment checks, setup questions, run confirmation
  references/sheet-layout.md     tabs, columns, statuses (Korean/English labels)
  references/organizing-rules.md reading, dedupe, categories, questions
  references/scheduled-task.md   optional monthly scheduled task prompt
  examples/example-month.md      fictional example
telegram-bot/Code.gs             version A bot (Google Apps Script)
docs/                            setup guides, English and Korean
dist/gagyebu-skill.zip           the skill folder, zipped for the Claude app
```

## License

MIT
