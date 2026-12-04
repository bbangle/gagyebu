# Setup flow

Three parts: check the environment (every run), set up (first run or when something is missing),
confirm the run (every interactive run).

Ask **one question per message**. Offer a default the user can accept with "yes" / "응".
Keep the user's own words for names and categories.

---

## Part 1. Check the environment (every run)

Work through these checks quietly. Only tell the user about a check that fails, and say how to
fix it in one or two sentences.

| # | Check | How | If it fails |
|---|---|---|---|
| 1 | Google Sheets access | A Google Sheets (or Google Drive) connector/tool is available and can read a sheet | Ask the user to turn on the Google Drive and Google Sheets connectors (claude.ai: Settings > Connectors; Claude Code: add a Google Sheets MCP server). Without it, offer the fallback below. |
| 2 | Google Drive access | A Drive tool can search and download files | Needed only for photos in Drive (version A, or version B with an inbox folder). Without it, version B still works with chat attachments and statement files. |
| 3 | Ledger sheet | The sheet link is known: from the user, from this conversation or project memory, or by searching Drive for a spreadsheet that has a settings tab (`설정` or `Settings`) whose `app` key is `gagyebu` | Go to part 2, question 2. |
| 4 | Settings | The settings tab has every required key (see `sheet-layout.md`) | Go to part 2 and ask only for what is missing. |
| 5 | Tabs | Log, questions, template and summary tabs exist | Create the missing ones (`sheet-layout.md`). Say what you created. |
| 6 | Version A only: bot is alive | Settings `telegram_chat_id` is filled and the log tab has a row from the last 14 days, or settings `bot_last_poll` is less than a day old | Tell the user the bot may be stopped and point to [version A guide](https://github.com/bbangle/gagyebu/blob/main/docs/version-a-telegram.md) ([한국어](https://github.com/bbangle/gagyebu/blob/main/docs/version-a-telegram.ko.md)), "Troubleshooting". Organizing can still go ahead. |
| 7 | Version B only: inbox folder | If `inbox_folder` is set, the folder exists in Drive | Offer to create it, or to clear the setting. |

**Fallback without Google access** (Claude Code or another host that can write files): offer to keep
the ledger in a local `.xlsx` file with the same tabs. Ask for the file path. Everything else in this
skill stays the same.

---

## Part 2. Setup interview (first run, or a missing setting)

Before the first question, say in two sentences what will happen: "I'll ask about 8 short questions,
then show you a summary before saving anything. Receipt photos you share will be read by Claude and
stay in your own Google Drive."

Ask in this order. Skip a question whose answer is already in the settings.

1. **Version.** "How will records come in? (A) a Telegram group with a small bot, so the family just
   posts there, or (B) no install: you attach screenshots here, drop them in a Drive folder, or upload
   card statements." Default: B.
   - If A: say that the bot takes about 30 minutes to set up once, link [version A guide](https://github.com/bbangle/gagyebu/blob/main/docs/version-a-telegram.md) ([한국어](https://github.com/bbangle/gagyebu/blob/main/docs/version-a-telegram.ko.md)),
     and ask whether it is already set up. If not, set up the sheet first (the rest of this
     interview), then walk them through the bot guide step by step, and come back to check part 1,
     row 6.
2. **Sheet.** "Do you already have a Google Sheet for this? Paste its link, or say 'new' and I'll
   make one." For a new sheet: create a Google Sheets file with the Drive tool if it can, named
   `가계부` / `Household ledger`. If the tool cannot create sheets, ask the user to create a blank
   sheet at sheets.new and paste the link.
   - An existing sheet with its own layout: read the header row of its latest month tab and map the
     columns to the layout in `sheet-layout.md`. Show the mapping and ask "Is this right?". Never
     reformat their existing tabs.
3. **Language and currency.** "Labels in Korean or English? Currency?" Default: the user's language;
   KRW for Korean, otherwise ask (USD, EUR, ...).
4. **People.** "Who shares this ledger? Give the name to show for each person (for example 'Minsu,
   Jiyeon')." For version A, add: "The bot will match Telegram accounts to these names the first time
   each person posts. They can type `/name Minsu` in the group to fix it."
5. **Categories.** Suggest the default list from `sheet-layout.md` in their language and ask what to
   add, remove or rename. Ask for one-line hints that help ("anything with our child's name is
   Childcare", "Netflix is Entertainment").
6. **Fixed monthly items.** "Anything that comes every month (rent, phone, internet, insurance,
   subscriptions, salary in)? Give name, category and amount. Leave the amount empty if it changes
   (gas, electricity)." These go at the top of every month tab. "None" is fine.
7. **Inputs (version B).** "Where should I look for records?" Options, any combination:
   chat attachments (always on), a Drive inbox folder (default name `가계부함` / `Ledger inbox`;
   offer to create it and to share it with family), card/bank statement files (CSV or Excel).
8. **Schedule.** "How often do you want to organize?" Default: weekly for B, monthly (1st day) for A.
   If the host has scheduled tasks (for example Claude Code on the web), offer to create one with the
   prompt in `scheduled-task.md`. Otherwise say they can just say "가계부 정리해줘" / "organize my
   ledger" at that time.

Then show a summary table of every answer and ask: "Save these settings and create the tabs?"

- On yes: write the settings tab, create missing tabs and the template, and say what was created with
  a link to the sheet.
- On a correction: change that item and show the summary again.

---

## Part 3. Confirm the run (every interactive run)

After setup is done, before writing any ledger row, say in 3 to 5 lines:

- the target period (default: every record with status `new` / `새로`; or the month the user named),
- the sources and what you found ("12 new records in the log tab: 9 photos, 3 notes; 1 statement file
  with 41 rows"),
- the tabs you will write ("2026.12, Summary, Questions"),
- answered questions you will apply ("2 answers from the group").

Then ask "Go ahead?" and wait. If the user adds something ("also this screenshot"), include it and
confirm again only if the plan changed a lot.

If there is nothing new, say so and stop. Don't write anything.
