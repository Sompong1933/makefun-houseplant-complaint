# The Houseplant's Complaint, One Line

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![make.fun](https://img.shields.io/badge/built%20for-make.fun-blue)](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

Entry for the make.fun bounty
[The Houseplant's Complaint, One Line](https://make.fun/c/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
($2, 1st place, deadline 3 Dec 2026 21:00 WIB).

## The line

> Day seven without water. I've eaten my bottom leaves and blamed the cat. The cat is innocent.

One text message a thirsty houseplant sends its owner after a week
without water — a dry complaint, not a cute plea. The plant has started
eating its own bottom leaves and is framing the cat for it.

## How it works

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`) and validates the competition gate before
writing: 1–140 characters, a single line, not whitespace-only.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
