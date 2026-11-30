# एक मौका — 7 new riddle types (T1–T7)

Written 2026-11-30, after the user asked for "different types, not just one type" (the lock codes are in `riddles-ek-mauka-locks.md`). **All seven are BUILT (2026-11-30)** in the Season 3 flow on `s3kit.mjs`:

| Type | Reel | Story | Output (videos/psych-reels/) | Length | Answer |
|---|---|---|---|---|---|
| T1 mithai | #20 | sriddle20.mjs | reelriddle20-ek-mauka-20-mithai.mp4 | 77.9 s | B) 18 |
| T2 matchstick | #21 | sriddle21.mjs | reelriddle21-ek-mauka-21-tili.mp4 | 81.9 s | D) 4 = 9 − 5 |
| T3 laddu chor | #22 | sriddle22.mjs | reelriddle22-ek-mauka-22-laddu-chor.mp4 | 76.7 s | C) Bunty |
| T4 dice | #23 | sriddle23.mjs | reelriddle23-ek-mauka-23-dice.mp4 | 78.2 s | B) 3 |
| T5 samosa triangles | #24 | sriddle24.mjs | reelriddle24-ek-mauka-24-samosa.mp4 | 71.1 s | D) 30 |
| T6 gears | #25 | sriddle25.mjs | reelriddle25-ek-mauka-25-balti.mp4 | 77.8 s | C) Upar |
| T7 paper | #26 | sriddle26.mjs | reelriddle26-ek-mauka-26-kagaz.mp4 | 74.0 s | B) 16 |

**Voice:** #21–#26 are voiced as ONE natural take each (`s3Lines({ take: true })` + `oneTake: TAKE`). The take is cut by alignment with each line read on its own (`align.mjs`), and every cut was checked by speech-to-text. #20 keeps the older line-by-line voice.
- **3 cuts slipped** and were repaired by moving the audio tail between the two pieces in `vo/`: #23 act1→act2; #25 act2/q and ans1/ans2. A `--revoice` of #23 or #25 would bring those slips back, so re-check with `vid/sttclips.mjs` after any re-voice.
- **Before posting:** fill `s3kit.mjs` → `WINNERS[21..26]` (each is the previous reel's winner) and re-render that reel. The voice is cached.

The scripts below are the originals; the built stories hold the final wording.

All seven fit the `Downloads/newriddlee.mp4` board flow:
1. a title tag and a hook;
2. the clues build up one at a time on a single board;
3. the board hides ("AB BATAO");
4. a "SIRF 5 SECONDS" countdown;
5. "COMMENT YOUR ANSWER" and follow.

Every answer was checked with code (scratchpad `types/`: `match.mjs`, `dice*.mjs`, `liar.mjs`, `verify.mjs`). Each has exactly one answer.

| # | Type | Title tag | Comment | Answer |
|---|---|---|---|---|
| T1 | Emoji/mithai maths | MITHAI KA HISAAB | a number | **18** |
| T2 | Matchstick | SIRF 1 TILI | an equation | **4 = 9 − 5** |
| T3 | Liar logic | LADDU CHOR KAUN? | a name | **Bunty** |
| T4 | Dice views | ULTI TARAF KYA? | a number | **3** |
| T5 | Counting | SAMOSE MEIN KITNE TRIANGLE? | a number | **30** |
| T6 | Gears + belt | BALTI UPAR YA NEECHE? | A/B/C | **B) Upar** |
| T7 | Paper folding | KAGAZ KE CHHED | a number | **16** |

---

## T1: Mithai ka hisaab (emoji maths, the viral "fruit math" format) → **18**  ✅ BUILT as #20

**Built version (#20):**
- **Set:** Lalloo Halwai's shop ("लल्लू मिष्ठान भंडार"). The puzzle is chalked on his slate row by row; the HUD is a TOTAL counter (24 / 20 / 16, then ?? until 18).
- **Options:** A) 32 (the trap) · **B) 18** · C) 56 · D) 36.
- **Voice:** aditya, as in #15–#19. The shared lines reuse #15's takes; the 9 new lines were checked back with speech-to-text and came back clean. Word timings were measured and set with `wordTimes` (Sarvam was up to 0.5 s early on "अठारह").
- **Length / cover:** 77.9 s. The cover is the 31.8 s frame (the whole board + all four options).
- **Before posting:** put #19's winner in `s3kit.mjs` → `WINNERS[20]` and re-render.

**Board rows**
| Row | Equation |
|---|---|
| 1 | 🍽️(plate of **4** laddu) + 🍽️(4 laddu) + 🍽️(4 laddu) = **24** |
| 2 | 🥟🥟 (pair) + 🥟🥟 (pair) + 🍽️(4 laddu) = **20** |
| 3 | ☕ + 🥟🥟 + 🥟🥟 = **16** |
| Q | 🍽️(plate of **3** laddu) + 🥟 (**one** samosa) × ☕ = **?** |

**Solution**
1. Row 1: a plate is 8, so **one laddu is 2**.
2. Row 2: two pairs are 12, so a pair is 6 and **one samosa is 3**.
3. Row 3: chai is 16 − 12, so **chai is 4**.
4. The question uses 3 laddu = 6 and 1 samosa = 3. Multiply first: 6 + 3 × 4 = **18**.

**Likely wrong comments**
- 32 (missed both count changes: 8 + 6 × 4)
- 36 (counted right but worked left to right)
- 56 (both mistakes)

**Twist line:** "Plate dhyaan se dekho, laddu kitne hain?" (Look closely at the plate: how many laddus?)

## T2: Sirf 1 tili (matchstick) → **4 = 9 − 5**

**Board**
- The equation **4 − 9 = 5**, drawn in matchsticks.
- Rule tag: "SIRF 1 TILI KHISKAO" (move only 1 stick).

**Solution:** take one stick from the **=** and add it to the **−**. The first sign becomes "=" and the second becomes "−", giving **4 = 9 − 5**. The numbers don't change at all.

**Solver check:** I tried every possible one-stick move, including sticks moving between a sign and a digit. This is the only one that works.

**Likely wrong comments**
- "9 − 4 = 5" (swapping numbers isn't a stick move)
- "4 + 1 = 5" (needs 4 sticks)

**Backup puzzle with one answer:** 10 + 12 = 38 → **18 + 12 = 30** (the middle stick of the 8 jumps into the 0).

## T3: Laddu chor kaun? (liar logic) → **Bunty**

**Board:** Dadi's laddus are missing. Four kids, one statement each (one row per kid):

| Kid | Statement |
|---|---|
| Pappu | "Maine nahi khaya" (I didn't eat them) |
| Golu | "Chintu ne khaya" (Chintu ate them) |
| Chintu | "Golu ne khaya" (Golu ate them) |
| Bunty | "Golu sach bol raha hai" (Golu is telling the truth) |

**Rule tag:** "SIRF EK SACH BOL RAHA HAI" (only ONE of them tells the truth).

**Solution**
1. Bunty is backing Golu, so those two are either both true or both false. Only one person can be telling the truth, so **both are lying**. That means Chintu is innocent.
2. The one truth-teller is therefore Pappu or Chintu.
3. If Chintu were truthful, Golu would be the thief. Then Pappu's "maine nahi khaya" would also be true, giving 2 truths, which isn't allowed. So **Pappu is the truth-teller**.
4. Pappu is innocent, Golu didn't do it (Chintu lied) and Chintu didn't do it (Golu lied). That leaves **Bunty**, the only one nobody accused.

**Likely wrong comments:** Golu or Chintu (the two who were accused).

**Solver:** across every thief and every true/false combination, exactly one answer fits.

## T4: Ulti taraf kya? (dice views) → **3**

**Board:** three views of the **same** die, each showing (top, front, right):

| View | Faces |
|---|---|
| 1 | top **1**, front 4, right 2 |
| 2 | top 2, front 3, right 5 |
| 3 | top 6, front **1**, right 5 |

**Question:** "1 ki ulti taraf kaunsa number hai?" (Which number is on the opposite side from 1?)

**Twist line:** "Ye normal dice nahi hai!" (This isn't a normal die!) On this die, no opposite pair adds up to 7.

**Solution**
1. View 1 shows that 1 touches 4 and 2.
2. View 3 shows that 1 touches 6 and 5.
3. So 1 touches 2, 4, 5 and 6, and the only number left is **3**.

**Likely wrong comment:** 6, the normal-die habit of 7 − 1. But view 3 shows 6 right next to 1.

**Solver:** the three views fix the whole die (1↔3, 2↔6, 4↔5), checked over all 720 possible labellings.

## T5: Samose mein kitne triangle? (counting) → **30**

**Board, drawn line by line**
- One big triangle (the samosa).
- **3 lines** from the top corner down to the base, cutting it into 4 slices.
- **2 lines** across, parallel to the base, making 3 layers.

**Solution:** every triangle has its point at the top corner. Pick any 2 of the 5 slanted lines (the 2 sides plus the 3 inner lines): that's 10 ways. Each pair can sit on any of the 3 flat lines (the 2 across lines plus the base): 3 ways. 10 × 3 = **30**.

**Likely wrong comments:** 12, 16, 18 or 24. People count the pieces, not the bigger triangles.

**Solver:** a brute-force count of every triangle in the drawing gives 30.

## T6: Balti upar ya neeche? (gears + belt) → **B) Upar**

**Board, built piece by piece**
1. Gear 1 has a handle and is turned **clockwise**.
2. Gear 1 meshes with gear 2, and gear 2 with gear 3.
3. Gear 3 has a small belt wheel on the **same axle**.
4. A **crossed belt** (an X shape) runs to a big wheel.
5. The big wheel has a rope drum on the same axle.
6. The rope hangs from the **right** side of the drum, down to a bucket.

**Options:** A) Neeche (down; the trap) · B) Upar (up) · C) Hilegi hi nahi (won't move)

**Solution**
1. Gear 1 turns clockwise, so gear 2 turns anticlockwise and gear 3 turns clockwise.
2. The belt wheel shares gear 3's axle, so it also turns **clockwise**.
3. A crossed belt **reverses** the direction, so the big wheel turns **anticlockwise**, and so does the drum.
4. An anticlockwise drum moves its right side upward, winding the rope in. The bucket goes **UP**.

**Likely wrong comment:** A) Neeche, from people who treat the crossed belt like a straight one.

**Drawing note:** the rope must clearly leave the drum on its RIGHT side, and the belt cross must be obvious.

## T7: Kagaz ke chhed (paper folding) → **16**

**Board rows (each fold animates)**
1. A square sheet.
2. "Aadha moda" (folded in half).
3. "Phir aadha" (half again).
4. "Ek baar aur aadha" (one more half).
5. "2 chhed kiye" (2 holes punched, both away from the folds).

**Question:** "Kholne par kitne chhed?" (How many holes when you unfold it?)

**Solution:** each fold doubles the layers: 2, then 4, then 8. Each hole goes through all 8 layers, so 2 × 8 = **16**.

**Likely wrong comments:** 6 (3 folds × 2 holes), 8 or 12.

**Solver:** unfolding the paper step by step gives 16 separate holes.

---

**Considered and dropped**
- **Clock angle at 6:30 (15°):** the clock-angle question is a common interview puzzle.
- **"Which glass fills first" pipes:** the viral versions often have disputed answers because the water physics is unclear.
- **Balance scales:** the same algebra as T1.
