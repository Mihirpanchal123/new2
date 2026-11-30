# एक मौका, Season 3: the new flow, with the answer and a winner (#15–#19)
Written 2026-11-27. **All 5 built** (2026-11-27): `stories/sriddle15.mjs` … `sriddle19.mjs`; #16–#19 share `s3kit.mjs`.

**Build status / what changed from the scripts below:**
- **The winner handle** for #16–#19 lives in `s3kit.mjs` → `WINNERS` (now the placeholder `@winner.handle`). Before posting a reel, put the real handle in (or `null` for the "NO WINNER… IS BAAR TUM?" card) and re-render just that reel: `node make.mjs --reel=riddle16` (the voice is cached, nothing is re-voiced).
- **The `win` line** was shortened to "पिछली पहेली के विनर… ये रहे! बधाई हो!" (voiced once, file `vo/ekm3-win2`). The card shows the handle on "ये रहे!".
- The shared lines (open, listen, twist, cmt, cmt2, outro) re-use #15's voice files, so every reel sounds the same.
- Numbers are written as words in the voice text (बीस हज़ार, पंद्रह…), so no lexicon entries were needed.
- #19: the optional von Neumann line is cut (length).
- Lengths: #16 75.9 s, #17 74.0 s, #18 74.3 s, #19 76.4 s (the `win` beat adds ~4 s to the 65–70 s target).

**What the user asked for:**
- The flow of `Downloads/newww.mp4` (Bunty the monkey in a well), drawn in our own animation style.
- The **answer is shown in the same video**.
- Every video has a **winner**: the first correct comment is named in the *next* video.

The analysis of the reference is in memory (`reference-riddle-reel-2`).

---

## 1. The beat map (target 65–70 s)

| # | Time | id | What happens | Borrowed from the reference |
|---|---|---|---|---|
| 1 | 0–3 s | `open` | A wide shot of **one location** and the challenge "DIMAAG KITNA TEZ?" | the challenge opening (no REWIND) |
| 2 | 3–13 s | `f1` `hero` `f2` (`f3`) | The camera zooms in. Tags name the hero and give the facts, one tag per fact. | named hero, paper tags |
| 3 | 13–14 s | `listen` | "GAUR SE SUNO!", and the **HUD counter** appears at the top | HUD counter |
| 4 | 14–28 s | `act1` `act2` | The rule is **acted out for 2 rounds**, with +/− floats, the counter ticking and the hero reacting. Then it stops. | acted mechanic |
| 5 | 28–31 s | `q` | The camera pulls back to the wide shot; ??? over the hero | pull-back |
| 6 | 31–38 s | `opts` | **A / B / C / D** tags pop in one by one; **the trap answer is always A** | MCQ |
| 7 | 38–42 s | `twist` | "JALDI MAT KARO!", the "EK TWIST HAI!" stamp, then "LOG AKSAR MISS KARTE HAIN" | twist warning |
| 8 | 42–48 s | `cmt` `count` | "COMMENT: A/B/C/D", then 🏆 "PEHLA SAHI JAWAB → AGLI VIDEO MEIN TUMHARA NAAM", then 03·02·01 | **new:** winner promise |
| 9 | 48–60 s | `ans1–ans3` | **The answer, in the same location.** The camera dives back in and replays the mechanic the right way. Ends on a big green "ANSWER: X" stamp. | **new:** the answer |
| 10 | 60–64 s | `win` | **The previous riddle's winner card** (from #16 onward) | **new** |
| 11 | 64–68 s | `outro` | Wide shot, now at **night**: "FOLLOW @unfiltered.80s ❤" (it loops to frame 1) | day→night, loop |

**Look and sound:**
- Our own animation style, not the reference's.
- One continuous location, with the camera moving through it (zoom, pan, pull-back) instead of hard cuts. No chalkboard, no mascots, no subtitles.
- Tags are in **Roman Hinglish caps**, like the reference: cream, yellow and red paper tags, and a navy tag for small print.
- **The day→night grade** marks time passing and the outro is at night.
- Voice: **aditya_hi_conversational**, using "तुम". Same as before: a light music bed and pacing near the reference (about 83 % speech, short pauses).

**The winner rule.** The video gives the answer, so the rule has to be clear:
- Comment **before** the answer appears; the line says "जवाब देखने से पहले".
- The **earliest correct comment** wins.
- Check the comments sorted by time, before posting the next riddle.
- The handle is shown **on screen only**. The voice says "इनका!", so TTS never has to read a handle.

Alternative if picking by time is a hassle: a random pick from the correct answers. In that case change `cmt2` to "सही जवाब देने वालों में से एक का नाम…".

---

## 2. Shared lines (the same in every reel)

| id | Voice | Tag |
|---|---|---|
| open | चलो, आज देखते हैं तुम्हारा दिमाग कितना तेज़ है। | `DIMAAG KITNA TEZ?` |
| listen | अब ग़ौर से सुनो। | `GAUR SE SUNO!` |
| twist | पर जल्दी मत करना… इसमें एक ट्विस्ट है, जो ज़्यादातर लोग मिस कर देते हैं। | `JALDI MAT KARO!` → stamp `EK TWIST HAI!` → `LOG AKSAR MISS KARTE HAIN` |
| cmt | जवाब देखने से पहले, कमेंट में बस अपना ऑप्शन लिखो— A, B, C या D। | `COMMENT: A / B / C / D` |
| cmt2 | जिसका सही जवाब सबसे पहले आया, उसका नाम अगली वीडियो में आएगा! | 🏆 `PEHLA SAHI JAWAB` + `AGLI VIDEO MEIN TUMHARA NAAM` |
| count | तो… तीन, दो, एक! | flip counter `03 · 02 · 01` |
| win | पिछली पहेली का सबसे पहला सही जवाब आया… इनका! बधाई हो! | 🏆 `PICHLI PAHELI KA WINNER` + `@handle` (filled in at build time), confetti |
| outro | ऐसी ही दिमाग घुमा देने वाली पहेलियों के लिए फ़ॉलो करो… और अगली बार, अपना नाम यहाँ देखो! | `FOLLOW @unfiltered.80s` ❤ |

- **#15 has no `win` line** because there is no earlier winner. Its `cmt2` launches the idea.
- **#16–#19 each fill in the winner** of the reel before.
- **If no one answers correctly,** replace `win` with: "पिछली पहेली का सही जवाब… किसी ने नहीं दिया! इस बार तुम?" with the tag `NO WINNER… IS BAAR TUM?`.

---

## 3. Research: why these 5

**Filters**, the same as the unique list:
1. An instant gut answer that is wrong.
2. A one-letter answer.
3. No more than 4 facts.
4. **A mechanic that can be acted out in ONE location with a counter.** This is new and comes from the reference.

I searched for each riddle in Hindi. None of them turned up as a Hindi video or article. Two have **English** aptitude-site coverage, so some placement-prep viewers may know them:
- the tyres (BYJU'S, PrepInsta);
- the fly (GeeksforGeeks).

The other three turned up nothing in Hindi.

The search can't count YouTube Shorts or Reels, so "nothing found" doesn't guarantee there are zero videos.

| # | Riddle | Location + HUD | Gut answer (option A) | Real answer | Source |
|---|---|---|---|---|---|
| 15 | सोनू–मोनू की रेस (the handicap race) | school sports track · `SONU M / MONU M` | a tie | **C) Sonu, by 1 m** | GMAT Club, speedendurance.com |
| 16 | कालू कीड़ा (the bookworm) | dadi's bookshelf · `DOORI CM ??` + ruler | 15 cm | **C) 6 cm** | The Guardian (via inkl) |
| 17 | आइंस्टीन वाली पहाड़ी (Wertheimer's car) | hill road to a temple · clock + speedometer | 45 | **D) impossible** | fs.blog, Sciencing |
| 18 | पप्पू की टैक्सी (5 tyres) | highway + dhaba · odometer + 5 tyre chips | 20,000 | **B) 16,000 km** | NRICH |
| 19 | मिंटू मक्खी (the fly between two cyclists) | village road · `GAP KM` + `MINTU KM` | infinite | **C) 15 km** | MathWorld, Flying Colours Maths |

**Posting order:** 15 → 16 → 17 → 18 → 19.
- **The race opens the series:** it's the simplest and has the strongest gut answer (a tie), so it draws the most comments for the first winner.
- **The fly is last:** it's the most mathematical.
- The Einstein hill was #09 on the unique list. It was never built, so it moves here as #17. Its old-format script stays in `riddles-ek-mauka-unique.md` for reference.

---

# #15 — सोनू–मोनू की रेस
**Riddle:** in a 100 m race, Sonu beats Monu by 10 m. In the rematch Sonu starts 10 m behind the line. Both run at the same speeds as before. Who wins?
- **Answer:** Sonu wins, by 1 m.
- **Trap:** a tie.
- **Aha:**
  - Sonu covers 100 m in the time Monu covers 90 m, so both reach the 90 m mark together.
  - The last 10 m go to the faster runner, Sonu.
  - While Sonu runs those 10 m, Monu runs 9 m.

**Set:**
- A school sports day: a red track with white chalk lane lines, a finish ribbon, bunting and a crowd of kids on a wall.
- Sonu wears a blue jersey and Monu wears orange.
- The day grades to evening for the rematch.

**HUD:** two counters stacked, `SONU M 000` and `MONU M 000`.

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | `DIMAAG KITNA TEZ?` | Wide shot of the whole track from the stands |
| f1 | स्कूल की 100 मीटर रेस। | `100 METER RACE` | Zoom to the start line; distance marks 0 to 100 every 10 m |
| hero | ये हैं सोनू… और ये मोनू। | `SONU` · `MONU` | Each kid strikes a pose (Sonu is cocky, Monu nervous) |
| listen | (shared) | `GAUR SE SUNO!` | The HUD appears |
| act1 | रेस शुरू… सोनू जीत गया! जब वो फ़िनिश पर पहुँचा, मोनू अभी 90 मीटर पर था। | `SONU JEETA!` · `MONU: 90 M` | Side-tracking camera; the HUD runs to 100 and 90; a red `−10 M` float over Monu |
| act2 | मोनू बोला— फिर से दौड़ो! पर इस बार, तुम 10 मीटर पीछे से शुरू करो। | `REMATCH!` · `SONU: 10 M PEECHE` | Sonu walks back behind the line (a new chalk line at −10 m); the HUD shows SONU −10. A whistle. Both crouch, then **freeze** |
| q | स्पीड दोनों की पहले जैसी… तो इस बार, कौन जीतेगा? | `KAUN JEETEGA?` | Pull back to the wide shot; ??? over both kids |
| opts | A— बराबरी, B— मोनू, C— सोनू, D— पता नहीं चल सकता। | `A) BARABARI` `B) MONU` `C) SONU` `D) PATA NAHI` | Tags pop in one by one |
| twist | (shared) | (shared) | Dive back to the frozen start line |
| cmt, cmt2, count | (shared) | (shared) | |
| ans1 | देखो— जितनी देर में सोनू 100 मीटर दौड़ता है, मोनू सिर्फ़ 90। | `SONU 100 = MONU 90` | The rematch replays |
| ans2 | यानी 100 दौड़कर सोनू, ठीक 90 के निशान पर… और मोनू भी वहीं! दोनों बराबर। | `90 M PE BARABAR!` | **Freeze**: both exactly at the 90 m mark, neck and neck |
| ans3 | पर बचे हुए 10 मीटर में तेज़ कौन? सोनू! जवाब है C— सोनू जीतेगा, पूरे 1 मीटर से। | stamp `ANSWER: C) SONU` · `+1 M` | Unfreeze. Sonu breaks the ribbon with Monu 1 m behind; the HUD shows 110 / 99 |
| outro | (shared) | `FOLLOW @unfiltered.80s` | The night track, floodlights (this loops) |

**Caption:** सोनू ने 100 मीटर की रेस 10 मीटर से जीती 🏃 अब वो 10 मीटर पीछे से दौड़ेगा… तो कौन जीतेगा? बराबरी बोलने से पहले रुको 😏 जवाब देखने से पहले A, B, C या D लिखो 👇 पहला सही जवाब = अगली वीडियो में तुम्हारा नाम 🏆 · एक मौका · पहेली #15 · #paheli #hindiriddles #brainteaser #riddle

**Pinned comment:** 🏆 पहला सही जवाब देने वाले का नाम अगली पहेली में! जवाब देखने से पहले ही लिखना 😉

---

# #16 — कालू कीड़ा
**Riddle:**
- Three volumes stand in order on a shelf: भाग 1, 2, 3, left to right, with their spines facing us.
- Each book is 5 cm thick, which includes two covers of 0.5 cm each.
- A bookworm eats from the **first page of भाग 1** to the **last page of भाग 3**.

How far does it eat?
- **Answer:** 6 cm.
- **Trap:** 15 cm.
- **Aha:**
  - On a shelf, page 1 of a book sits on its **right** side, next to the book beside it, and the last page sits on its **left**.
  - So the worm goes through only one cover of भाग 1, the whole of भाग 2, and one cover of भाग 3: 0.5 + 5 + 0.5 = 6 cm.

**Set:**
- Dadi's old wooden almirah at night, under a warm desk lamp, with dust motes.
- Three fat red volumes with gold spines reading "भाग 1 / 2 / 3".
- A ruler is pinned under the shelf: 0, 5, 10, 15 cm.
- Kaalu Keeda is a chubby green worm with tiny spectacles.

**HUD:** `DOORI CM ??` (it stays "??" until the answer).

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | `DIMAAG KITNA TEZ?` | Wide shot of dadi's room; the lamp lights the almirah |
| f1 | दादी की अलमारी में, तीन मोटी किताबें, क्रम से रखी हैं— भाग 1, 2 और 3। | `BHAAG 1 · 2 · 3` | Zoom to the shelf |
| f2 | हर किताब 5 सेंटीमीटर मोटी— जिसमें आगे-पीछे का कवर, आधा-आधा सेंटीमीटर। | `HAR KITAAB 5 CM` · `COVER 0.5 CM` | A book outline glows, with the two covers highlighted |
| hero | और ये है कालू कीड़ा— किताबें खाने का शौक़ीन! | `KAALU KEEDA` | Kaalu pops out and licks his lips |
| listen | (shared) | `GAUR SE SUNO!` | The HUD shows `DOORI CM ??` |
| act1 | कालू, भाग 1 के पहले पन्ने से खाना शुरू करता है… | `START: BHAAG 1, PEHLA PANNA` | Kaalu above भाग 1. **Don't** show which side page 1 is on; the tag floats above the book |
| act2 | …और सीधा छेद करता हुआ, भाग 3 के आख़िरी पन्ने तक पहुँचता है। | `END: BHAAG 3, AAKHRI PANNA` | The camera pans slowly along the ruler, 0 to 15 (it's honest: the shelf really is 15 cm, and it plants the trap) |
| q | तो बताओ, कालू ने कुल कितने सेंटीमीटर का छेद किया? | `KITNE CM KA CHHED?` | Pull back; ??? over Kaalu |
| opts | A— 15, B— 14, C— 6, D— 5 सेंटीमीटर। | `A) 15 CM` `B) 14 CM` `C) 6 CM` `D) 5 CM` | |
| twist, cmt, cmt2, count | (shared) | (shared) | |
| ans1 | एक किताब उठाकर देखो— शेल्फ़ पर उसका पहला पन्ना कहाँ होता है? दाईं तरफ़! | `PEHLA PANNA = DAAYEN!` | भाग 1 slides out, turns to show its front cover on the right, and slides back. A glow marks page 1 at its right edge, touching भाग 2 |
| ans2 | और भाग 3 का आख़िरी पन्ना— उसकी बाईं तरफ़। | `AAKHRI PANNA = BAAYEN!` | A glow on the left edge of भाग 3, touching भाग 2 |
| ans3 | यानी भाग 1 और 3 के पन्ने, कालू ने छुए ही नहीं! बस एक कवर, पूरा भाग 2, और एक कवर… | `0.5 + 5 + 0.5` | The tunnel lights up, through just those three parts |
| ans4 | जवाब है C— 6 सेंटीमीटर! | stamp `ANSWER: C) 6 CM` | The HUD flips from ?? to 06; Kaalu burps |
| win | (shared; #15's winner) | | |
| outro | (shared) | | The lamp clicks off; night (loop) |

**Caption:** 3 किताबें, हर एक 5 cm 📚 कीड़ा भाग 1 के पहले पन्ने से भाग 3 के आख़िरी पन्ने तक गया… कितना खाया? 15 बोलने से पहले एक किताब उठाकर देख लो 😏 A/B/C/D 👇 पहला सही जवाब = अगली वीडियो में तुम्हारा नाम 🏆 · पहेली #16 · #paheli #bookworm #brainteaser #hindiriddles

**Note for the build:** the reveal depends on the spine facing the viewer, so draw the spines clearly in `f1`. Comments that say "it depends on how the books are placed" are fine; they still count as engagement.

---

# #17 — आइंस्टीन वाली पहाड़ी
**Riddle:**
- A temple road goes 1 km up and 1 km down.
- Chacha's old car climbs at only 15 km/h.
- How fast must it come down so the whole trip averages 30 km/h?

**Answer:** impossible. **Trap:** 45.
**Aha:**
- 2 km at an average of 30 km/h means the whole trip must take 4 minutes.
- The climb alone (1 km at 15 km/h) takes 4 minutes.
- So 0 minutes are left for the way down.

**Hook fact:** this is the puzzle Max Wertheimer sent to Einstein in 1934. Einstein was reportedly fooled at first. The accounts are secondhand, hence "कहते हैं".

**Set:**
- One hill with hairpin bends and a small temple with a saffron flag at the top.
- Chacha's dented old car, with a smoke puff as the motif.
- Late afternoon, grading to sunset at the top.

**HUD:** a speedometer `KM/H` and a clock `0:00`.

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | `DIMAAG KITNA TEZ?` | Wide shot of the hill and the temple |
| f1 | मंदिर तक पहाड़ी रास्ता— 1 किलोमीटर चढ़ाई, और 1 किलोमीटर उतराई। | `1 KM UPAR · 1 KM NEECHE` | The road lights up in two colours |
| hero | और ये है चाचा की खटारा गाड़ी! | `CHACHA KI KHATARA` | Zoom to the car at the bottom; it backfires |
| f2 | चाचा की शर्त— पूरे सफ़र की औसत स्पीड, 30 होनी चाहिए। | `AVERAGE: 30 KM/H` | Chacha in the car with a stubborn face and a finger raised |
| listen | (shared) | `GAUR SE SUNO!` | The HUD appears: speedometer 0, clock 0:00 |
| act1 | पर खटारा, चढ़ाई पर बस 15 की स्पीड से चढ़ पाई… | `UPAR: 15 KM/H` | The camera tracks the climb. The speedometer sits at 15 and the clock ticks to **4:00**; smoke puffs |
| act2 | …और अब, चोटी पर पहुँच गई। उतराई बाक़ी है। | `AB NEECHE?` | The car at the temple at sunset; the camera tilts down the other side |
| q | तो बताओ, नीचे कितनी स्पीड से उतरें, कि औसत 30 हो जाए? | `NEECHE KITNI SPEED?` | Pull back; ??? |
| opts | A— 45, B— 60, C— 30, D— नामुमकिन। | `A) 45` `B) 60` `C) 30` `D) NAMUMKIN` | |
| twist | पर जल्दी मत करना… कहते हैं, 1934 में ये सवाल आइंस्टीन को भेजा गया था— और पहली बार में वो भी फँस गए! | `JALDI MAT KARO!` → stamp `EK TWIST HAI!` → `EINSTEIN BHI PHANSE!` | A generic cartoon scientist silhouette scratching his head (no likeness or photo). **This replaces the shared `twist` line.** |
| cmt, cmt2, count | (shared) | (shared) | |
| ans1 | सोचो— 30 की स्पीड से, 2 किलोमीटर में कितना टाइम लगता है? सिर्फ़ 4 मिनट। | `POORA SAFAR = 4 MIN` | A time-budget bar appears with 4:00 in it |
| ans2 | और खटारा ने, सिर्फ़ चढ़ाई में ही, पूरे 4 मिनट लगा दिए। | `CHADHAI = 4 MIN` | The bar drains to zero, matching the clock's 4:00 |
| ans3 | उतरने के लिए बचा— 0 सेकंड! रॉकेट भी नहीं कर सकता… जवाब है D— नामुमकिन! | stamp `ANSWER: D) NAMUMKIN` | Chacha faints, smoke pours out, and a rocket gag appears |
| win | (shared; #16's winner) | | |
| outro | (shared) | | The night hill with the temple lights on (loop) |

**Caption:** चढ़ाई 15 की स्पीड से 🚗 उतराई कितनी तेज़ करें कि पूरे सफ़र का औसत 30 हो? 45? कहते हैं आइंस्टीन भी यहाँ फँस गए थे 😮 A/B/C/D 👇 पहला सही जवाब = अगली वीडियो में तुम्हारा नाम 🏆 · पहेली #17 · #paheli #einstein #brainteaser #hindiriddles

**Note:** `act1` shows the clock at 4:00 on purpose. It's the honest clue, like the reference's counter, and sharp viewers will catch it.

---

# #18 — पप्पू की टैक्सी
**Riddle:**
- A taxi has 4 tyres and 1 spare.
- On a 20,000 km trip the driver rotates them so all 5 do equal work.
- How many km does each tyre run?

**Answer:** 16,000 km. **Trap:** 20,000 (or 4,000).
**Aha:**
- Only 4 tyres touch the road at any moment.
- The driver swaps every 4,000 km, so each tyre rests for exactly one 4,000 km stretch.
- 20,000 − 4,000 = 16,000. This is the same as 20,000 × 4 ÷ 5.

**Set:**
- One long highway across fields, with km stones and a roadside dhaba where Pappu stops to swap tyres.
- Pappu Driver is mustachioed, in a bandana; the taxi is a yellow-and-black Ambassador.
- The trip passes days and nights, so the grade cycles.

**HUD:** an odometer `00000 KM` plus 5 tyre chips (T1–T5), each with its own km. The resting tyre shows "ZZZ".

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | `DIMAAG KITNA TEZ?` | Wide shot: the highway to the horizon |
| hero | ये है पप्पू ड्राइवर, और उसकी टैक्सी! | `PAPPU DRIVER` | Zoom in; Pappu honks and winks |
| f1 | पप्पू को, पूरा 20,000 किलोमीटर चलना है। | `TRIP: 20,000 KM` | A km stone reads 20,000 |
| f2 | टैक्सी में 4 टायर, और 1 स्टेपनी… और पप्पू चाहता है, पाँचों टायर बराबर घिसें। | `4 TYRE + 1 STEPNEY` · `PAANCHON BARABAR` | The 5 tyres line up; the spare's on the boot |
| listen | (shared) | `GAUR SE SUNO!` | The odometer and tyre chips appear |
| act1 | पहले 4,000 किलोमीटर, चार टायर चले… स्टेपनी आराम करती रही। | `PEHLE 4,000 KM` | The taxi drives; day turns to night. Odometer 04000; chips T1–T4 at 4,000, T5 at 0 with ZZZ |
| act2 | फिर ढाबे पर टायर बदला— स्टेपनी अंदर, एक टायर बाहर… और ऐसे ही हर 4,000 पर बदलते रहे। | `HAR 4,000 PE BADLO` | A swap at the dhaba, then drive. Odometer 08000; T1 4,000 with ZZZ, T2–T4 8,000, T5 4,000 |
| q | तो 20,000 किलोमीटर के बाद, हर टायर कितना चला? | `HAR TYRE KITNA CHALA?` | Pull back to the highway; ??? |
| opts | A— 20,000, B— 16,000, C— 5,000, D— 4,000 किलोमीटर। | `A) 20,000` `B) 16,000` `C) 5,000` `D) 4,000` | |
| twist, cmt, cmt2, count | (shared) | (shared) | |
| ans1 | देखो— सड़क पर हर वक़्त, सिर्फ़ 4 टायर होते हैं। एक हमेशा आराम पर। | `HAR WAQT SIRF 4` | The camera at road level; four tyres glow and the spare glows "ZZZ" |
| ans2 | 5 बार बदला, और हर टायर ने ठीक एक बार, 4,000 का आराम किया। | `HAR TYRE: 1 BAAR AARAAM` | A fast-forward through the 5 stretches; each chip gets exactly one ZZZ |
| ans3 | 20,000 में से 4,000 आराम… जवाब है B— 16,000 किलोमीटर! | `20,000 − 4,000` · stamp `ANSWER: B) 16,000 KM` | All 5 chips flip to 16,000; Pappu gives a thumbs-up |
| win | (shared; #17's winner) | | |
| outro | (shared) | | The highway at night, the taxi's headlights going away (loop) |

**Caption:** 4 टायर + 1 स्टेपनी 🚕 20,000 km का सफ़र, पाँचों बराबर चले… तो हर टायर कितना चला? 20,000 बोलने से पहले रुको 😏 A/B/C/D 👇 पहला सही जवाब = अगली वीडियो में तुम्हारा नाम 🏆 · पहेली #18 · #paheli #brainteaser #hindiriddles #taxi

---

# #19 — मिंटू मक्खी
**Riddle:**
- Raju and Bablu are 20 km apart and cycle toward each other, each at 10 km/h.
- A fly at 15 km/h shuttles nose to nose between them until they meet.

How far does the fly fly in total?
- **Answer:** 15 km.
- **Trap:** infinite (it makes endless trips), or 20 km.
- **Aha:**
  - Don't count the trips; count the time.
  - They close the gap at 20 km/h, so they meet in 1 hour.
  - The fly flies for 1 hour at 15 km/h, which is 15 km.

**Hook fact (optional):** the story goes that von Neumann answered this instantly by summing the infinite series. It's widely told, but his biographer thinks it's apocryphal, hence "कहते हैं". **Cut it if the reel runs over 68 s.**

**Set:**
- One straight village road between two villages, with mustard fields and a few trees.
- Raju is on the left (green cycle) and Bablu on the right (red cycle).
- Mintu Makkhi is a cute fly with big eyes and a tiny helmet.

**HUD:** `GAP KM 20.0` and `MINTU KM 00.0`. This is deliberately the real arithmetic.

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | `DIMAAG KITNA TEZ?` | Wide shot: the road, both villages, both cyclists tiny |
| f1 | राजू और बबलू, 20 किलोमीटर दूर से, एक-दूसरे की तरफ़ साइकिल चला रहे हैं। | `20 KM DOOR` | The camera pans along the road |
| f2 | दोनों की स्पीड, 10 किलोमीटर प्रति घंटा। | `DONO: 10 KM/H` | |
| hero | और राजू की नाक पर बैठी है… मिंटू मक्खी! जो 15 की स्पीड से उड़ती है। | `MINTU MAKKHI: 15 KM/H` | Zoom to Raju's nose; Mintu salutes |
| listen | (shared) | `GAUR SE SUNO!` | The HUD appears |
| act1 | मिंटू उड़कर, सीधा बबलू की नाक तक जाती है… | `RAJU → BABLU` | The camera follows Mintu. MINTU KM runs 0 to 12.0 and GAP runs 20 to 4.0; a `+12 KM` float |
| act2 | …उसे छूकर पलटती है, और वापस राजू तक। और ऐसे ही, दोनों के मिलने तक, आगे-पीछे! | `BABLU → RAJU` · `MILNE TAK AAGE-PEECHE!` | MINTU KM runs 12.0 to 14.4, GAP 4.0 to 0.8, with a `+2.4 KM` float. Then a fast blur of zig-zags. Freeze |
| q | तो बताओ, तब तक मिंटू कुल कितना उड़ी? | `KUL KITNA UDI?` | Pull back; ??? |
| opts | A— अनगिनत किलोमीटर, B— 20, C— 15, D— 10 किलोमीटर। | `A) ANGINAT` `B) 20 KM` `C) 15 KM` `D) 10 KM` | |
| twist, cmt, cmt2, count | (shared) | (shared) | |
| ans1 | चक्कर मत गिनो, घड़ी देखो! दोनों साइकिल मिलकर, हर घंटे 20 किलोमीटर पास आती हैं। | `CHAKKAR NAHI, GHADI DEKHO!` | A clock HUD replaces the zig-zag |
| ans2 | 20 किलोमीटर की दूरी, यानी ठीक 1 घंटे में मुलाक़ात। | `1 GHANTA` | The clock runs to 1:00; the cyclists meet and high-five, and Mintu lands on their hands |
| ans3 | और मिंटू पूरे 1 घंटे, 15 की स्पीड से उड़ी… जवाब है C— 15 किलोमीटर! | stamp `ANSWER: C) 15 KM` | MINTU KM flips to 15.0 |
| ans4 *(optional)* | कहते हैं, फ़ॉन न्यूमन ने ये सवाल सेकंडों में हल किया था— पूरी अनंत सीरीज़ जोड़कर! | `VON NEUMANN: SECONDS MEIN!` | A generic genius silhouette with a blur of equations |
| win | (shared; #18's winner) | | |
| outro | (shared) | | The village road at night, with fireflies (loop) |

**Caption:** 20 km दूर दो साइकिल 🚲 बीच में मक्खी आगे-पीछे उड़ती रही… मिलने तक कुल कितना उड़ी? अनगिनत? 😏 A/B/C/D 👇 पहला सही जवाब = अगली वीडियो में तुम्हारा नाम 🏆 · पहेली #19 · #paheli #brainteaser #hindiriddles #vonneumann

---

## 4. Build notes (for when the user asks)

**Reuse from `riddlekit.mjs`:** the tags, flip counter, stamps, confetti and handle.

**New parts needed:**
- A **camera rig**: one large scene, with keyframed zoom, pan and pull-back.
- **A–D option tags** that pop in.
- A **HUD counter bar** with +/− floats.
- A **day→night grade**.
- A **winner card**.

**Story ids:** the same across all 5, so one shared builder covers them, like `shortReel`: `open f1 hero f2 (f3) listen act1 act2 q opts twist cmt cmt2 count ans1–ans4 win outro`.

**Lexicon entries to add or check:**
- Numbers: 4,000, 8,000, 16,000, 20,000, 5,000, 14.4, 2.4, 0.8, 0.5, 1934, 45, 110, 99.
- Words: स्टेपनी, सेंटीमीटर, फ़ॉन न्यूमन, आइंस्टीन.

**Voice cautions:**
- Avoid "साथ" next to numbers.
- Run the STT check on the `opts` lines; letters next to numbers are a mishearing risk.

**Before each build:** fill in the `win` handle from the previous reel's comments, or use the no-winner line.

## Sources
- [Two trains and a fly, Flying Colours Maths](https://blog.flyingcoloursmaths.co.uk/two-trains-and-a-fly/)
- [Two Trains Puzzle, MathWorld](https://mathworld.wolfram.com/TwoTrainsPuzzle.html)
- [Did you solve it? Four bookish brainteasers (Guardian, via inkl)](https://www.inkl.com/news/did-you-solve-it-four-bookish-brainteasers)
- [NRICH tyre-rotation problem](https://nrich.maths.org/6220)
- [Why handicap races are unfair, speedendurance.com](https://speedendurance.com/2015/02/25/why-handicap-races-are-unfair/)
- [GMAT Club, the handicap race](https://gmatclub.com/forum/happy-weekend-questions-100374.html)
- [The Einstein–Wertheimer car problem, fs.blog](https://fs.blog/2014/06/einstein-wertheimer-car-problem/)
- [The hard math problem that stumped Einstein, Sciencing](https://sciencing.com/1735479/hard-math-problem-stumped-einstein)
