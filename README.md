# The Funniest One-Line Text From Your Cat at 3 A.M.

[![make.fun · u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/ttksdhz/cat-3am-text-generator/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60/ttksdhz/cat-3am-text-generator/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60)

A one-line text message from a cat at 3 A.M., submitted to the make.fun bounty
**"The Funniest One-Line Text From Your Cat at 3 A.M."**

Bounty page: https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60

## The entry

> Hey human, I need you to fetch the moon for my midnight tuna feast—bring it in a shoebox, please!

## What this program does

- `generator.js` — deterministic generator: prints the entry, always exactly the same output.
- `main.ts` — Node 22 entry point: reads `submission.txt` (or the embedded entry as a fallback), writes it to `/output/entry.txt`, and prints it.
- `submission.txt` — the entry, one line.
- `.makefun/owner.json` — the owner's Solana wallet for the bounty.

## How to run

```bash
node generator.js        # print the entry
npx tsc main.ts          # compile the entry point
node main.js             # write /output/entry.txt and print the entry
```

Requires Node.js 22+.
