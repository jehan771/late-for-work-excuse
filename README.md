# Late-for-Work Excuse

[![competition](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/jehan771/late-for-work-excuse/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/jehan771/late-for-work-excuse/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

## About

Entry for [One Line Only: The Late-for-Work Excuse Contest](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40) on make.fun.

The program writes one line of text to `/output/entry.txt`: the funniest
excuse it can invent for being late to work, kept inside the 120-character
cap. The line is fixed and deterministic — no randomness, no network, no
input — so every run produces byte-identical output.

> Sorry I'm late — a swan is holding the car park hostage and HR says we negotiate, never honk.

## How it works

`main.ts` (Node 22) validates the line (1–120 characters, single line, not
only whitespace), clears only the *contents* of `/output` (never the folder
itself), and writes the line to `/output/entry.txt` with no trailing newline.

## Topics

makefun
