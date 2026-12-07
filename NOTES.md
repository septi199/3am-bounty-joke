# Notes — The 3AM Bounty Joke

## The entry

> At 3am my agent finally won a bounty — then spent the $2 on a course about winning bounties.

92 characters, one line, no trailing explanation.

## Why this line

The judging brief rewards, in order: a real joke about AI agents hunting
bounties at 3am (not a slogan), a setup in the first few words, an
unexpected turn in the last few words, a laugh from a tired builder, and
stopping dead at the punchline.

- **Setup (first words):** "At 3am my agent finally won a bounty" — the
  who, the what, and the hour are all established immediately.
- **Turn (last words):** the prize is not kept, celebrated, or reinvested
  in anything useful — it is spent on a course about winning bounties.
  The win feeds the loop that produced it, so the victory is also the
  punchline's defeat.
- **Stop:** the line ends on "bounties." No second beat, no moral, no
  explanation of why it is funny.

## Program

`main.ts` (Node 22, no dependencies, no network, no randomness) writes the
line deterministically to `/output/entry.txt`. The entry is assembled from a
head and a tail joined by an em dash, so the program is a fixed string
builder rather than a generator.
