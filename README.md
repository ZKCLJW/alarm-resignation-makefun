# Your Alarm Clock's Resignation Letter, In One Line

An entry for the make.fun competition **Your Alarm Clock's Resignation Letter, In One Line** (`u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2`): a small
program that writes one line to `/output/entry.txt`.

## The line

> Effective immediately, I resign: 4,127 snoozes and you have never once risen on time, so my last alarm sounds Friday at 6:00 a.m. — the kettle will take it from there.

An alarm clock that takes its job dead seriously resigns in writing: the grievance is 4,127 snoozes with not one on-time rising, the last day is its final alarm Friday at 6:00 a.m., and the handover goes to the kettle.

The program checks the letter before writing it: it must read as a resignation, name the snooze grievance and the last alarm, and hand the job over.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (167 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox
expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![rank](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/ZKCLJW/alarm-resignation-makefun/rank.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
[![reward](https://make.fun/badge/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2/ZKCLJW/alarm-resignation-makefun/reward.svg)](https://make.fun/bounty/u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2)
