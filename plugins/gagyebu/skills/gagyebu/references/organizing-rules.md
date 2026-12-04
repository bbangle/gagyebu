# Organizing rules

## 0. Gather new records

- **Version A:** log rows with status `new`/`새로` in the target period. Ignore `cancelled`.
- **Version B:** first add new inputs to the log tab, then treat them like version A:
  - chat attachments and pasted text in this conversation: one log row each, ID `B-YYYYMMDD-NNN`;
  - photos in the inbox folder whose Drive file ID is not yet in the log: ID `F-<file id>`;
    do not move or rename the user's files (Drive may refuse it, and the log already remembers
    what was read);
  - statement files (CSV/Excel from a card company or bank): one log row per transaction, type
    `statement`, content = the original row.
- Records before the first setup date are test posts: mark them `excluded` with memo "test",
  unless the user says otherwise.

## 1. Apply answers first

For each question with status `answered`:

- a category and amount ("Food 12000", "식비 12000") → write that row;
- yes ("yes", "맞아", "응", "ok") → write the row the question proposed;
- exclude ("personal", "skip", "빼줘", "개인지출", "제외") → do not write it; record status `excluded`;
- a correction → apply it; if the row is already in the month tab (find its record ID in the note
  column), fix that row.

Then set the question to `applied` and the record to `done` or `excluded`. If the answer can't be
understood, add a new `pending` question that quotes it and asks again.

## 2. Read each record

- **Photos:** open the image from Drive (`photo file ID`) and read the payment date, shop, amount,
  and whether it is a cancellation or refund. Photos with the same album ID belong together. Use the
  caption and the messages just before and after.
- **Text:** free form. "lunch 12000", "점심 12000", "diapers 35k", "기저귀 3.5만", "taxi yesterday
  8,900". `만` = 10,000, `천` = 1,000, `k` = 1,000. No date words → the day it was posted.
  "yesterday"/"어제" → one day before.
- **Statements:** use the transaction date and amount columns. Cancelled transactions cancel the
  original (both lines out, or one refund line if they fall in different months).

## 3. Drop what is not spending

Group chats mix records and conversation. These are not ledger rows (status `excluded`, memo
"chat"): questions ("tofu was 2000?"), reactions ("wow", "ㅇㅋ"), and messages that only mention an
earlier record again. Look at messages from the same day, a few minutes apart, to decide. If you
really can't tell, ask (step 6) instead of guessing.

## 4. Merge duplicates

The same payment often arrives twice: a screenshot plus a note, or a note plus a statement line.
Same date (±1 day for statements) and same amount → one row; put every record ID in the note column
and mark all of them `done`. If two rows look alike but you're not sure, ask.

## 5. Categorize and write

- Use only the categories in settings. Apply the `hint` rows. When unsure, look at how similar items
  were categorized in the last 3 month tabs.
- Item text is short: shop or product plus who it was for if useful ("Pharmacy (child)").
- Amount sign: spending negative, income and refunds positive.
- `Paid by` = the sender's member name (version A) or the person the user names (version B; default:
  the user).
- If the month tab does not exist, copy the template, rename it `YYYY.MM`, place it before older
  months, and fill the fixed items. If a fixed item with an empty amount shows up in the records
  (an electricity bill), fill that fixed row instead of adding a new one.
- Insert rows in date order and keep the balance formula continuous.
- Skip any record whose ID is already in the note column of that month.

## 6. Ask when unsure

Ask instead of writing when the amount or date can't be read, the category is truly unclear, it
might be a duplicate, or it might not belong in the household ledger (personal money, work expense).

- Make each question answerable in one word, and propose an answer: "Dec 12 photo: 23,400 won, the
  shop name isn't visible. Add as 'Household / Daiso 23,400'?"
- One question per record. More than 10 → group similar ones.
- Live chat: ask now, at most 5 at a time; write the answers right away.
- Otherwise: add a `question` row with status `pending` (and the photo file ID if any), and set the
  record to `asking`.

## 7. Finish

- Records written → `done`.
- Update the summary tab (`sheet-layout.md`) and settings `last_run`.
- Version A, unattended monthly run: add one `notice` row to the questions tab with the month's
  total, the change from last month, the top category, and the number of questions to come, so the
  bot posts it to the group.
- Report to the user (SKILL.md step 7).
