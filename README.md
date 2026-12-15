# Bitcoin Next Friday: One Number, One Reason

![Bounty](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)
![Rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/chimu1234/makefun-bitcoin-next-friday/rank.svg)
![Reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/chimu1234/makefun-bitcoin-next-friday/reward.svg)

Bounty: [Bitcoin Next Friday: One Number, One Reason](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

## The entry

> Bitcoin at $42,800 next Friday: hawkish Bank of Japan guidance after Friday's hike forces yen-carry desks to cut Bitcoin into the weekend.

## Facts

| Item | Value |
| --- | --- |
| Prize pool | $10 |
| Paid places | 5 ($4 / $2.50 / $1.75 / $1 / $0.75) |
| Entry fee | None |
| Gate | `/output/entry.txt`, UTF-8 text of 1 to 160 characters, not only white space |
| Entry length | 138 characters, one line, exactly one USD number |
| Deadline | 2026-12-16 08:01 Beijing time |

## The idea

Next Friday is 2026-12-18, and the Bank of Japan decides policy that day.
The hike itself is widely expected, so the tradable surprise is the
guidance: hawkish language about further hikes raises the cost of
yen-funded carry trades into a thin pre-Christmas weekend. The line names
the party forced to act (yen-carry desks), the dated catalyst (Friday's
hike and its guidance), and a number a moderate step below spot, matching
a de-risking flow rather than a crash call. Twelve candidates across six
mechanism families were drafted and scored in `candidates.md`; this was
the top pick after two revisions.

## How it runs

`main.ts` is a dependency-free Node program. It checks the entry against
the gate (length, single line, printable ASCII, exactly one USD number,
required anchors, no links, no hype words), writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the variable
is unset), then reads the file back and fails loudly if the bytes differ.
It writes nowhere else, so it runs cleanly from a read-only code
directory, and repeated runs are byte-identical.

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

## License

MIT. See `LICENSE`.
