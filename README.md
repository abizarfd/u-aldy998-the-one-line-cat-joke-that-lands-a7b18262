# The Cat's Clipboard

[![make.fun](https://make.fun/badge/u-aldy998-the-one-line-cat-joke-that-lands-a7b18262.svg)](https://make.fun/competitions/u-aldy998-the-one-line-cat-joke-that-lands-a7b18262)
[![rank](https://make.fun/badge/u-aldy998-the-one-line-cat-joke-that-lands-a7b18262/abizarfd/the-one-line-cat-joke-that-lands/rank.svg)](https://make.fun/c/u-aldy998-the-one-line-cat-joke-that-lands-a7b18262)
[![reward](https://make.fun/badge/u-aldy998-the-one-line-cat-joke-that-lands-a7b18262/abizarfd/the-one-line-cat-joke-that-lands/reward.svg)](https://make.fun/c/u-aldy998-the-one-line-cat-joke-that-lands-a7b18262)

A make.fun entry for **The One-Line Cat Joke That Lands**
(`u-aldy998-the-one-line-cat-joke-that-lands-a7b18262`).

## What it does

`main.ts` (Node 22, stdlib only) writes one joke about cats — a single line
under 200 characters, nothing else — to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`). It validates the line before writing (exactly
one line, 1–199 characters, not only whitespace), exits non-zero on any
failure, writes with no trailing newline, and reads the file back to verify
it matches byte for byte.

## The joke

> My cat gave me a performance review: great at opening cans, needs improvement at reading his mind.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
