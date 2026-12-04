# gagyebu: Claude 가계부 스킬

[English](README.md)

영수증, 결제 캡처, 카드·은행 내역, "점심 12000" 같은 짧은 메모를 구글 시트 가계부로 정리해 주는
Claude 스킬이에요. 달마다 탭 하나, 가족이 같이 보는 요약 탭, 애매한 항목을 묻는 질문 탭을 만들어요.

- **먼저 묻고 확인한 뒤 진행해요.** 처음 실행하면 환경(커넥터, 시트, 봇)을 확인하고, 같이 쓰는 사람,
  통화, 분류, 매달 고정 지출, 기록 받는 곳, 정리 주기를 하나씩 물어봐요. 요약을 보여 주고 확인을 받기 전엔
  아무것도 저장하지 않아요. 그다음 실행 때도 할 일을 먼저 말하고 "진행"을 기다려요.
- **데이터는 내 것.** 전부 내 구글 시트와 드라이브에 있어요. 설정도 시트의 탭이라 새 대화에서도 이어서 써요.
- **한국어·영어.** 탭 이름, 머리글, 기본 분류가 고른 언어로 만들어져요.

## 두 가지 버전

|  | **A. 구글 드라이브 + 텔레그램** | **B. 설치 없이** |
|---|---|---|
| 기록이 들어오는 길 | 가족이 텔레그램 그룹방에 올리면 봇이 저장 | Claude 대화에 캡처 붙이기, 드라이브 가계부함, 카드 내역 파일 |
| 처음 설정 | 약 30분 (시트, 텔레그램 봇, Apps Script 파일 하나) | 약 5분 |
| 서버 | 없음. 봇이 Google Apps Script 안에서 돌아요 | 없음 |
| 다루는 키 | 텔레그램 봇 토큰 1개 (시트가 아니라 스크립트에 저장) | 없음 |
| 애매한 항목 | 봇이 그룹방에 사진과 함께 물어봄 → 답장 | Claude가 대화에서 바로 물어봄 |
| 정리 | 매달(예약 작업이 되는 환경이면 자동) | 원할 때, 주 1회 권장 |
| 설치 안내 | [docs/version-a-telegram.ko.md](docs/version-a-telegram.ko.md) | [docs/version-b-no-install.ko.md](docs/version-b-no-install.ko.md) |

두 버전 모두 같은 스킬, 같은 시트 구조라서 B로 시작했다가 나중에 봇만 붙여도 돼요.

## 스킬 설치

**Claude 앱 / claude.ai**: [`dist/gagyebu-skill.zip`](dist/gagyebu-skill.zip)을 받아 설정 → 기능(Capabilities) → 스킬에서 업로드하고,
구글 드라이브·구글 시트 커넥터를 켜요. (메뉴 이름은 바뀔 수 있어요. 설정에서 "스킬"을 찾으세요.)

**Claude Code (플러그인)**:

```
/plugin marketplace add bbangle/gagyebu
/plugin install gagyebu@gagyebu
```

**Claude Code (직접)**: `plugins/gagyebu/skills/gagyebu` 폴더를 `~/.claude/skills/`에 복사해요.
Claude Code에서 시트를 쓰려면 구글 시트·드라이브 MCP 서버가 필요하고, 없으면 로컬 `.xlsx` 파일로 쓰자고 제안해요.

## 쓰는 법

```
가계부 설정해줘          # 처음: 환경 확인 + 질문 + 요약 확인
가계부 정리해줘          # 지난번 이후 새로 들어온 것 전부
/gagyebu 2026.12        # 특정 달
가계부 설정 바꿔줘        # 지금 값을 기본값으로 다시 질문
```

가상 가족 예시: [examples/example-month.md](plugins/gagyebu/skills/gagyebu/examples/example-month.md)

## 절대 하지 않는 것

- 사진에 보여도 카드번호·계좌번호·주민등록번호를 어디에도 적지 않아요
- 다른 달이나 스킬이 맡지 않은 탭을 고치거나, 행·파일을 지우지 않아요
- 못 읽은 금액을 짐작하지 않고 물어봐요

공유한 영수증 사진은 정리하려고 Claude가 읽어요. 다른 곳으로 보내지 않아요.

## 라이선스

MIT
