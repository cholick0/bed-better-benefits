# The Funniest Excuse You Overslept With

[![make.fun](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/cholick0/bed-better-benefits/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/cholick0/bed-better-benefits/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

An entry for the make.fun bounty [The Funniest Excuse You Overslept With](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7).

## What it does

`main.ts` (Node 22, standard library only) writes one original one-line excuse for oversleeping to `/output/entry.txt`:

> My bed offered unlimited PTO and no meetings; my alarm offered 6 a.m. I chose the better benefits.

The line is 98 Unicode code points, inside the bounty's 1-120 character gate. Before writing, the program validates the line against that gate: code-point count, no leading or trailing whitespace, no tabs or line breaks, and no repeated spaces. It then reads the file back and refuses to hand in anything that differs from the intended line.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No network needed. The program only writes the line to `/output/entry.txt` (or `MAKEFUN_OUTPUT_DIR` outside the grader).
