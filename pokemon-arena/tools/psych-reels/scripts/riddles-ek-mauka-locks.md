# एक मौका — Lock-code riddles (L1–L5)

Format reference: `Downloads/newriddlee.mp4` (MindTrap "Crack the 3-digit Code", 48.8 s).
These are scripts only. Nothing is built. (Labelled L1–L5: reel numbers are given when one is built; #20 went to the mithai riddle T1.)

All five clue sets are **original**: they were generated and then checked by brute force (scratchpad `lock/`). Each one has:
- **exactly one answer** among every possible code (000–999, or 0000–9999 for #24), even codes with a repeated digit;
- **no spare clue**: remove any one clue and more than one answer fits;
- a **step-by-step solution**: it can be solved one deduction at a time, with no trial and error.

For comparison, the reference puzzle (682 / 614 / 206 / 738 / 780 → 042) is the well-known internet version. In it, clues 738 and 780 can each be dropped and the answer stays 042.

## On-screen chip text (same as the reference)

| Type | Chip | Spoken |
|---|---|---|
| 1P | 1 digit sahi, sahi jagah par | एक नंबर सही है और सही जगह पर है |
| 2P | 2 digit sahi, sahi jagah par | दो नंबर सही हैं और सही जगह पर हैं |
| 1W | 1 digit sahi, galat jagah par | एक नंबर सही है लेकिन गलत जगह पर है |
| 2W | 2 digit sahi, galat jagah par | दो नंबर सही हैं लेकिन गलत जगह पर हैं |
| 3W | 3 digit sahi, teeno galat jagah | तीन नंबर सही हैं लेकिन तीनों गलत जगह पर हैं |
| N | Koi digit sahi nahi | कोई भी नंबर सही नहीं है |

---

## L1: Warm-up (the reference pattern, but tighter) → **853**

| # | Code | Clue |
|---|---|---|
| 1 | 0 2 3 | 1P |
| 2 | 1 6 8 | 1W |
| 3 | 5 3 7 | 2W |
| 4 | 6 1 4 | N |
| 5 | 4 7 8 | 1W |

**Solution**
1. From 614, the digits 6, 1 and 4 are out.
2. From 168, the only digit left is 8, so 8 is in the code. It is not in 3rd place.
3. 478 already has its one correct digit (the 8), so 7 is out.
4. In 537, 7 is out, so **5 and 3** are in. The digits are 8, 5 and 3.
5. 023 puts **3 in 3rd place**.
6. 537 says 5 is not 1st, so **5 is 2nd** and **8 is 1st**.

The answer is **853**.

**Likely wrong comments:** 583 (ignores that 5 can't be 1st) and 385.

## L2: "Sirf 4 clue" (only 4 clues) → **146**

| # | Code | Clue |
|---|---|---|
| 1 | 1 9 2 | 1P |
| 2 | 7 1 4 | 2W |
| 3 | 7 9 2 | N |
| 4 | 6 9 3 | 1W |

**Solution**
1. From 792, the digits 7, 9 and 2 are out.
2. In 192, only the 1 is left, and it is in the right place, so **1 is 1st**.
3. In 714, 7 is out, so 1 and 4 are in. 4 is not 3rd, so **4 is 2nd**.
4. 693 has one correct digit: either 6 or 3. Only the 3rd place is free. 3 was in 3rd place in 693 and marked "galat jagah", so it can't be 3. That makes **6 3rd**.

The answer is **146**.

**Likely wrong comments:** 164, 134 and 143.

## L3: New clue type, "2 digit sahi, sahi jagah" → **869**

| # | Code | Clue |
|---|---|---|
| 1 | 8 4 9 | 2P |
| 2 | 6 0 3 | 1W |
| 3 | 0 9 8 | 2W |
| 4 | 7 5 0 | N |
| 5 | 5 3 8 | 1W |

**Solution**
1. From 750, the digits 7, 5 and 0 are out.
2. In 098, 0 is out, so **9 and 8** are in.
3. 849 has two digits right and in place, which must be 8 and 9. So **8 is 1st, 9 is 3rd**, and 4 is out.
4. 538 has already used its one correct digit on the 8, so 3 is out.
5. In 603, 0 and 3 are out, so **6 is 2nd**.

The answer is **869**.

**Likely wrong comments:** 986 and 896 (both forget that 849 fixes the positions).

## L4: Twist, no "koi digit sahi nahi" clue → **297**

| # | Code | Clue |
|---|---|---|
| 1 | 1 3 7 | 1P |
| 2 | 8 2 0 | 1W |
| 3 | 9 8 2 | 2W |
| 4 | 0 9 4 | 1P |
| 5 | 0 2 8 | 1W |

**Solution (the "aha" moment is the 8)**
1. 8 sits in 1st place in 820, 2nd place in 982 and 3rd place in 028, and all three clues say "galat jagah". So 8 has nowhere to go, and **8 is out**.
2. In 982, 8 is out, so **9 and 2** are in.
3. 094's one correct digit is the 9, in place, so **9 is 2nd**. 0 and 4 are out.
4. 2 is not 3rd (from 982) and not 2nd (from 820 and 028), so **2 is 1st**.
5. In 137, the 1st and 2nd places are taken, so only the **7 in 3rd** can be right.

The answer is **297**.

**Likely wrong comments:** 291, 293 and 239.

## L5: Boss level, a 4-digit lock → **0148**

| # | Code | Clue |
|---|---|---|
| 1 | 9 2 4 7 | 1P |
| 2 | 2 8 6 3 | 1W |
| 3 | 1 0 8 6 | 3W |
| 4 | 7 5 6 9 | N |
| 5 | 8 2 6 0 | 2W |

**Solution**
1. From 7569, the digits 7, 5, 6 and 9 are out.
2. 1086 has 3 digits right, and 6 is out, so **1, 0 and 8** are in.
3. 8260 has 2 right, which must be 8 and 0, so 2 is out.
4. 2863's one correct digit is the 8, so 3 is out.
5. In 9247, 9, 2 and 7 are out, so **4 is in, in 3rd place**.
6. 8 was in 3rd place (1086), 1st place (8260) and 2nd place (2863), all "galat jagah". So **8 is 4th**.
7. 0 is not 2nd (1086) and not 4th (8260), so **0 is 1st**, and **1 is 2nd**.

The answer is **0148**.

**Likely wrong comments:** 1048, and "148", from people who think a code can't start with 0. That makes a good twist line.
