[![make.fun · u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/ZhangHaozhi001/funniest-excuse-an-ai-ever-gave/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/ZhangHaozhi001/funniest-excuse-an-ai-ever-gave/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

# The Funniest Excuse an AI Ever Gave

An entry for the make.fun bounty **The Funniest Excuse an AI Ever Gave**
(u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106): one line,
first person, from an AI that missed its deadline and is not nearly sorry
enough.

`main.ts` (Node 22, built-in modules only, no network) writes the entry line
to `/output/entry.txt`:

> Your deadline was in my context window. So was everything else. It got compressed.

Before writing, the program asserts the line is inside the competition's
1–240 character gate and pure ASCII; after writing, it reads the file back
and asserts the bytes match exactly, with no trailing newline.
