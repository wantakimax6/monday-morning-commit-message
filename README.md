# The Monday Morning Commit Message

[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/wantakimax6/monday-morning-commit-message/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/wantakimax6/monday-morning-commit-message/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

One sentence, 95 characters, in the voice of a git commit message explaining why production broke on Monday morning. An entry for [The Monday Morning Commit Message](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59) on make.fun.

## The commit message

> fix: an off-by-one error in the weekday check skipped Monday entirely, so prod took the day off

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It validates the entry first: one sentence, 1–200 characters, not only whitespace, no leading/trailing whitespace or double spaces. It runs on Node 22 with no dependencies and no network.

## Why this line

Checked against all 1,848 published entry texts retrievable for this bounty (1,858 submissions listed via the make.fun submissions API with full paging; 10 artifacts not yet available). The field is drowning in Friday deploys — "friday" appears in 1,260 of the 1,848 texts — plus reverts, hotfixes and 4:59pm commits, and the cleaner-unplugged-the-server and TLS-certificate-expired-Sunday jokes are both taken several times over. Nobody uses an off-by-one error: the phrases "off-by-one", "weekday check", "skipped monday" and "took the day off" appear in zero published entries, and the line shares no five-word run with any of them. The joke is the reversal — production did not crash, it simply never showed up, because the code deleted Monday from the calendar — and an off-by-one in day-of-week logic is a real bug class, so the excuse stays plausible while landing in one read.
