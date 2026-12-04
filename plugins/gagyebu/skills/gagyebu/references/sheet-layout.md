# Sheet layout

One Google Sheet holds everything. Labels follow the `language` setting. The Apps Script bot
(version A) uses exactly these names and column orders, so do not rename them.

## Tabs

| Purpose | `ko` | `en` | Written by |
|---|---|---|---|
| Settings | `설정` | `Settings` | setup interview; bot adds members and chat ID |
| Log of raw records | `기록` | `Log` | bot (version A), skill (version B) |
| Questions and notices | `질문` | `Questions` | skill; bot sends and records answers |
| Month template | `양식` | `Template` | skill, at setup |
| One tab per month | `2026.12` | `2026.12` | skill |
| Summary | `요약` | `Summary` | skill |

Month tabs are named `YYYY.MM` in both languages and are placed before older months.

## Settings tab

Row 1 header: `key | value | note | extra`. One setting per row; some keys repeat.

| key | value | note / extra | Required |
|---|---|---|---|
| `app` | `gagyebu` | marks this sheet as a gagyebu ledger | yes |
| `language` | `ko` or `en` | | yes |
| `version` | `A` (Telegram) or `B` (no install) | | yes |
| `currency` | `KRW`, `USD`, ... | | yes |
| `timezone` | e.g. `Asia/Seoul` | default: the sheet's time zone | yes |
| `member` (repeat) | display name | note = Telegram user ID (version A, filled by the bot) | at least one |
| `category` (repeat) | category name | note = short meaning | at least one |
| `hint` (repeat) | free text, e.g. "child's name means Childcare" | | no |
| `fixed` (repeat) | item name | note = category, extra = amount (signed; empty if it varies) | no |
| `inbox_folder` | Drive folder name or link (version B) | | no |
| `schedule` | `weekly` or `monthly` | | yes |
| `telegram_chat_id` | filled by the bot on `/connect` | | version A |
| `photo_folder_id` | Drive folder the bot saves photos into | | version A |
| `bot_last_poll` | time of the bot's last check, written by the bot | | version A |
| `last_run` | time of the skill's last successful run | | written by the skill |

The Telegram bot token is **not** stored in the sheet. It lives in the Apps Script project's
script properties.

### Default categories

| `ko` | `en` | Meaning |
|---|---|---|
| 식비 | Food | groceries, eating out, delivery |
| 생활 | Household | daily goods, cleaning, small repairs |
| 공과금 | Utilities | rent, gas, electricity, water, phone, internet |
| 교통 | Transport | fuel, transit, taxi, parking |
| 육아 | Childcare | children's things, school, medical for children |
| 의료 | Health | clinics, pharmacy |
| 문화 | Leisure | hobbies, books, travel, subscriptions |
| 간식 | Snacks | coffee, snacks |
| 경조사 | Gifts | gifts, holidays, events |
| 기타 | Other | anything else |
| 수입 | Income | salary, refunds kept as income, transfers in |
| 저축 | Savings | savings and investments (not spending) |

## Log tab (`기록` / `Log`)

| Col | `ko` | `en` | Content |
|---|---|---|---|
| A | 기록ID | Record ID | version A: `<chat>-<message>`; version B: `B-YYYYMMDD-NNN` or `F-<drive file id>` |
| B | 시각 | Time | `YYYY-MM-DD HH:MM:SS` in the ledger's time zone |
| C | 보낸사람 | Sender | member display name |
| D | 종류 | Type | `텍스트`/`text`, `사진`/`photo`, `명세서`/`statement` |
| E | 내용 | Content | message text or caption; for statements the original row |
| F | 사진링크 | Photo link | Drive link |
| G | 사진파일ID | Photo file ID | Drive file ID |
| H | 텔레그램메시지ID | Telegram message ID | version A |
| I | 앨범ID | Album ID | photos sent together share it |
| J | 상태 | Status | see below |
| K | 메모 | Memo | why excluded, who cancelled, edits |

Status: `새로`/`new`, then one of `정리됨`/`done`, `질문중`/`asking`, `제외`/`excluded`,
`취소`/`cancelled` (the sender cancelled it in the group).

## Questions tab (`질문` / `Questions`)

| Col | `ko` | `en` |
|---|---|---|
| A | 질문ID | Question ID (`Q-YYYYMM-NN`) |
| B | 만든시각 | Created |
| C | 종류 | Kind: `질문`/`question` or `알림`/`notice` |
| D | 기록ID | Record ID |
| E | 사진파일ID | Photo file ID (the bot attaches the photo) |
| F | 내용 | Text |
| G | 텔레그램메시지ID | Telegram message ID(s) |
| H | 상태 | Status |
| I | 답변 | Answer |
| J | 답변자 | Answered by |
| K | 답변시각 | Answered at |

Status: `대기`/`pending` (the bot sends it within 5 minutes), `보냄`/`sent`, `답변됨`/`answered`,
`반영됨`/`applied`. Notices stop at `sent`.

Version B has no bot. Questions asked in the chat do not need rows. Leftover questions stay
`pending` and are asked again at the next run.

## Template and month tabs

Row 1: title (`가계부 2026.12` / `Ledger 2026.12`). Row 2: header.

| Col | `ko` | `en` | Content |
|---|---|---|---|
| A | 날짜 | Day | day of month (number) |
| B | 분류 | Category | one of the settings categories |
| C | 내용 | Item | short, e.g. "Mart groceries", "Pharmacy (child)" |
| D | 금액 | Amount | number; spending negative, income and refunds positive |
| E | 잔액 | Balance | formula `=E{row-1}+D{row}` (first row `=D3`) |
| F | 결제자 | Paid by | member name |
| G | 비고 | Note | source record ID(s), comma-separated, so re-runs skip them |

Rows 3 onward start with the `fixed` items (day empty, amount from settings or empty), then
dated rows in date order. A new month = copy of the template, with fixed items filled in.

## Summary tab (`요약` / `Summary`)

Rewritten on every run. Values only, no formulas that depend on other tabs being edited.

1. Title and the latest month organized, plus `last_run` time.
2. Total spending (excluding Income and Savings, refunds subtracted) and the change from the
   previous month.
3. Spending by category: this month, previous month, change.
4. Spending by person.
5. The 5 largest expenses this month.
6. Open questions count.

People who don't use Claude (family members) can just look at this tab.
