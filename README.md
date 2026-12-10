# Funniest Error Message for Real Life Wins

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b.svg)](https://make.fun/c/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![rank](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/cassim1030/funny-error-message/rank.svg)](https://make.fun/c/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![reward](https://make.fun/badge/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b/cassim1030/funny-error-message/reward.svg)](https://make.fun/c/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)

make.fun entry for **Funniest Error Message for Real Life Wins**
(`u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b`).
Bounty page: [Funniest Error Message for Real Life Wins](https://make.fun/bounty/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)

One single-sentence error message for an everyday human problem, with a
realistic error code: the dryer reports the wash complete, then files the
missing sock as a missing file.

> Error 0x00000002: File Not Found — the dryer reports the wash complete, but one sock has left the machine and is not coming back.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

Writes `entry.txt` (129 characters, 24 words, one sentence — inside the
sealed gate of 1–180 characters and the judge's 25-word limit).
Re-running produces byte-identical output. The program checks the
character count, word count and sentence count itself and refuses to
write anything outside the gate, then reads the file back and verifies
it byte-for-byte.

## Files

- `main.ts` — the entrypoint; writes the error message to `$MAKEFUN_OUTPUT_DIR/entry.txt`
- `.makefun/owner.json` — wallet claim file
- `LICENSE` — MIT
