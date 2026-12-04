# Example: one week, organized

A fictional household. All names, shops and amounts are made up.

## Settings (excerpt)

| key | value | note | extra |
|---|---|---|---|
| app | gagyebu | | |
| language | ko | | |
| version | A | | |
| currency | KRW | | |
| member | 민수 | 111111111 | |
| member | 지연 | 222222222 | |
| hint | 하린(아이) 이름이 나오면 육아 | | |
| fixed | 월세 | 공과금 | -650000 |
| fixed | 전기요금 | 공과금 | |
| fixed | 통신비 | 공과금 | -59000 |

## What came in (log tab, status `새로`)

| 기록ID | 시각 | 보낸사람 | 종류 | 내용 |
|---|---|---|---|---|
| 900-11 | 2026-12-02 12:41:05 | 민수 | 텍스트 | 점심 김밥 9000 |
| 900-12 | 2026-12-02 19:20:44 | 지연 | 사진 | (마트 영수증: 54,300원) |
| 900-13 | 2026-12-02 19:21:10 | 지연 | 텍스트 | 마트 54300 |
| 900-14 | 2026-12-02 19:22:02 | 민수 | 텍스트 | 두부가 2000원이야? |
| 900-15 | 2026-12-03 08:10:00 | 지연 | 텍스트 | 하린 소아과 약 6500 |
| 900-16 | 2026-12-04 21:05:31 | 민수 | 사진 | (전기요금 고지서: 48,210원) |
| 900-17 | 2026-12-05 15:30:12 | 지연 | 사진 | (결제 화면: 금액 23,400원, 가게 이름 안 보임) |

## Result: tab `2026.12`

| 날짜 | 분류 | 내용 | 금액 | 잔액 | 결제자 | 비고 |
|---|---|---|---|---|---|---|
| | 공과금 | 월세 | -650000 | -650000 | | |
| | 공과금 | 전기요금 | -48210 | -698210 | 민수 | 900-16 |
| | 공과금 | 통신비 | -59000 | -757210 | | |
| 2 | 식비 | 김밥 | -9000 | -766210 | 민수 | 900-11 |
| | 식비 | 마트 장보기 | -54300 | -820510 | 지연 | 900-12,900-13 |
| 3 | 육아 | 소아과 약(하린) | -6500 | -827010 | 지연 | 900-15 |

- 900-12 and 900-13 are the same payment → one row, both IDs in the note.
- 900-14 is conversation → `제외`, memo "대화".
- 900-16 filled the empty fixed row 전기요금 instead of adding a new row.
- 900-17 → question, record `질문중`:

| 질문ID | 종류 | 기록ID | 내용 | 상태 |
|---|---|---|---|---|
| Q-202612-01 | 질문 | 900-17 | 12/5 사진: 23,400원인데 가게 이름이 안 보여요. '생활 / 23,400원'으로 넣을까요? | 대기 |

The bot posts it to the group with the photo. 지연 replies `간식 카페 23400` → status `답변됨`.
On the next run the skill adds `5 | 간식 | 카페 | -23400 | ... | 지연 | 900-17` and sets the
question to `반영됨`.

## Same idea in English (version B)

The user attaches two screenshots in the chat and types "gas 61.20 yesterday". The skill adds three
log rows (`B-20261210-001` to `-003`), says "3 new records: 2 photos, 1 note. I'll write them to
2026.12 and update Summary. Go ahead?", and after "go" writes:

| Day | Category | Item | Amount | Balance | Paid by | Note |
|---|---|---|---|---|---|---|
| 9 | Transport | Gas station | -61.20 | ... | Alex | B-20261210-003 |
| 10 | Food | Grocery store | -84.35 | ... | Alex | B-20261210-001 |
| 10 | Snacks | Coffee shop | -5.80 | ... | Alex | B-20261210-002 |
