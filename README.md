# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/honoka-citle/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/honoka-citle/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

One image that sums up the world's news of Saturday 28 November 2026: a
one-page newspaper front sheet, dated in large type, whose lead story is
the US Navy disabling the Palau-flagged M/V Pacific Archer as it tried to
run the naval blockade on Iranian ports — with Macy's 100th parade
marching a day late after the Thanksgiving nor'easter, Taiwan's local
elections returning KMT 11–DPP 10 with the DPP flipping Taichung and
voters backing nuclear power's return, Zelenskyy calling Putin "an
aggressor, and a killer" over Trump's "my friend" remark, Moscow
unveiling a new nuclear submarine, hackers breaching the US Air Force's
flagship Cloud One platform, and New Zealand's final election count
leaving a hung parliament — plus an "also today" strip and a sport line.
This is the evening edition, built from the full day's reporting after
the contest went live; the morning edition's Hong Kong fire toll was
dropped on re-check (the Wang Fuk Court fire was 26 November 2025).

This repository is an entry to the [make.fun](https://make.fun) bounty
[Sum up 28 November's world news in one image](https://make.fun/bounty/news-image-20261128).

## Run

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

Node 22 and its standard library only. The program copies the bundled
`entry.png` (1024 × 1024, under 1 MiB) to `/output/entry.png` — or to
`$MAKEFUN_OUTPUT_DIR/entry.png` outside the grader — byte for byte, so
every run produces exactly the same image.

## License

MIT — see [LICENSE](LICENSE).
