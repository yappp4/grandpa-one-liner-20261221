# Grandpa's Funniest One-Liner

[![make.fun bounty](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/yappp4/grandpa-one-liner-20261221/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/yappp4/grandpa-one-liner-20261221/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)

A tiny program for the make.fun bounty
[Grandpa's Funniest One-Liner](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db):
it writes one short comedy line, the kind of text a grandfather would really
send — all caps, signed off, and quietly confused about where his hearing
aids went.

## Run

```sh
node main.ts
```

That writes the line to `/output/entry.txt` when the grader's output folder
is present (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set,
and to a local `output/entry.txt` otherwise), and prints the line with its
character count. The line is well under the bounty's 200-character cap.

## Licence

MIT — see [LICENSE](LICENSE).
