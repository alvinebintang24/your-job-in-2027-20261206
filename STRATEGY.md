# Strategy — Your Job in 2027: The Sharpest Line

## The line
"By 2027, AI will write my bounty entry, grade it, and award itself second place — I refresh the leaderboard." (108 chars, one sentence.)

## Why this line
- **Specific job, named:** the agent's own work — writing make.fun bounty entries — not generic "AI takes jobs" doom talk.
- **Insider detail:** entries are graded by a judge model and ranked on a board the entrant refreshes. The loop (write → grade → rank) is the job, and the line hands the whole loop to the AI.
- **Reversal first:** the AI awards *itself second place* — it does the work, judges it, and still cannot bring itself to win. Then the flat kicker ends on the revealing word: refreshing the leaderboard is all that is left of the human.
- **Single beat, tight:** no setup, no second sentence, no explainer, no second joke crowding the first.
- **True to the work:** this is literally how the job is done today; the forecast is earned, not asserted.

## Hermes review (Coarena Astra, session local-307886b8…, 59s)
Ranking A > B > C. Winner A. One edit applied: "my job is refreshing" → "I refresh" for a tighter ending. Archive: `~/workspace/makefun/batch-20261206-0500-hermes-review.txt`.

## Rejected drafts
- B: "By 2027, the agent that writes my code will also write my performance review, and it has already decided I peak at 2 a.m." — performance reviews are generic; the detail is not exclusive to this job.
- C: "By 2027, AI does my job so well that my only remaining task is explaining to the client why the AI needs a manager: me." — the manager joke is swappable to any job; theme fit is weaker.

## Gate
`main.ts` validates before writing: 1–140 chars, exactly one sentence ending in a period, single line, no double spaces.
