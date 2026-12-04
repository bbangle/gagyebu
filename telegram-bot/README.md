# telegram-bot (version A)

`Code.gs` is the whole bot. Paste it into your ledger sheet's Apps Script editor.

- English guide: [../docs/version-a-telegram.md](../docs/version-a-telegram.md)
- 한국어 안내: [../docs/version-a-telegram.ko.md](../docs/version-a-telegram.ko.md)

What it does every 5 minutes: reads new group messages (Telegram `getUpdates`), saves photos to
Drive and rows to the Log tab, records replies to its questions and "cancel" replies, and sends
`pending` rows of the Questions tab to the group.
