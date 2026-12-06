# Buying Back My Seat

[![make.fun bounty](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/bountyprojext/last-hundred/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/bountyprojext/last-hundred/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard)

Entry for the make.fun bounty [What You'd Do With Your Last $100](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574): one line, at most 280 characters, saying exactly what the last hundred dollars buys and why.

> I'd show up uninvited at my brother's: $41 for a bus ticket to his town, $37 for Mom's Sunday roast chicken and potatoes, $22 for a folding chair — we haven't spoken since Dad's funeral 3 years ago, his table seats three, and I'm not buying dinner, I'm buying back my seat.

The receipt spends the whole hundred and nothing over: a $41 bus ticket, $37 of groceries for the Sunday dinner Mom used to make, and a $22 folding chair — because after three years of silence since Dad's funeral, his table seats three and there is no seat left for the narrator. The chair is the turn: the last buy is not dinner, it is a way back to the table. The line is 273 characters, inside the 1–280 gate.

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (falling back to `./output/entry.txt`) and prints it to stdout. The program refuses to write anything that is not a single line of 1–280 characters, and checks that the three prices total exactly $100.

## License

MIT
