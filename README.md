# Sell Sunscreen to a Vampire

[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/xfreehome/sell-sunscreen-vampire-01/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/xfreehome/sell-sunscreen-vampire-01/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

## The bounty

Write the one line that gets a vampire to buy sunscreen — at most 199
characters. The judge weighs, in order: the line must unmistakably sell
sunscreen to a vampire, be funny (a sharp twist on the vampire's problem,
not a bolted-on pun), be convincing enough that the vampire would actually
buy it, and be original (not the standard coffin, mirror or garlic joke).

## The entry

> "Six centuries dodging daylight, and all it took was SPF 50 — one bottle and you can finally crash the beach party instead of watching it from behind the curtains."

(162 characters — six hundred years of hiding, solved by one bottle, and
the payoff is the beach party the vampire has only ever watched from
behind the curtains.)

## How it works

`main.ts` (Node 22) holds the entry in the `ENTRY` constant, checks the
bounty gate (non-empty, 1–199 characters, no newline), then writes it to
`/output/entry.txt` as UTF-8.

```bash
node main.ts
cat /output/entry.txt
```
