# Strong Suit

A free daily scenario game from PowerTies Consulting Group. Live at
https://strong-suit-one.vercel.app and on the apps hub at
https://powerties-apps.vercel.app/games/strong-suit.

## The game

Strengths and weaknesses are not fixed traits. They are actions on a
sliding scale: the same quality (empathy, directness, caution,
speed, independence) is a strength at the right measure and a
weakness past it. Each day brings one round of three scenarios. Read
the setup, pick the action whose measure fits the moment, and see
what the moment needed. The right measure is not always the middle:
sometimes the far end of the scale is correct.

Three stages unlock as you play:

- **Stage 1, Know your own hand** (plays 1 to 7): scenarios about
  you. Your answers also place the five dials in the "Your hand so
  far" panel, a mirror of the measures you choose.
- **Stage 2, Read other hands** (from play 8): scenarios about
  another person. Name their strength and their gap.
- **Stage 3, Build the table** (from play 15): three or four people
  with known dials and a real job. Pick the lineup that fits, so
  gaps are covered and nobody is asked to be what they are not.

Each day is dealt Easy, Standard, or Hard by a date-seeded schedule
(about 30/45/25 across the year, never three Hard days in a row),
and the round draws only scenarios of that tier. One scored round
per day; the next round unlocks at the later of the next local
midnight and twelve hours after you finished. A completed round
counts toward your streak whatever the score. The habit is the
play.

No sign-in, no accounts, no database. Everything (streak, dials,
history) lives in your browser's local storage.

## The scenario bank

All 60 scenarios live in one data file, `src/lib/bank.ts`, so the
content can be reviewed and edited without touching game logic.
Stage 1: 24, Stage 2: 20, Stage 3: 16, spread across the three
tiers. A styled review document (DOCX + PDF) of the full bank sits
at `~/workspace/your_files/Strong-Suit-Scenario-Bank.docx/.pdf`.

## Develop

```sh
npm install
npm run dev     # local dev server
npm test        # the full test plan (tests/strong-suit.test.mjs)
npm run build   # type-check + production build into dist/
```

The build uses a relative asset base (`base: "./"`) so the same
`dist/` works at the app's own domain root and under the hub's
`/games/strong-suit/` rewrite.
