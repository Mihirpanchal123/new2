# एक मौका, Season 4: "Einstein-style" riddles (#27–#32)

**All 6 BUILT 2026-12-01.** Each story is `stories/sriddleNN.mjs` (`node make.mjs --reel=riddleNN`), and each output is `videos/psych-reels/reelriddleNN-ek-mauka-NN-<slug>.mp4`.

| Reel | Slug | Length |
|---|---|---|
| #27 | kachhua | 71.0 s |
| #28 | carrom | 73.4 s |
| #29 | paasa | 77.1 s |
| #30 | chain | 71.3 s |
| #31 | pul | 77.9 s |
| #32 | gali | 73.5 s |

- Some lines were shortened from the scripts below for length and for the one-take voice. The story files hold the final text.
- `WINNERS[27..32]` in `s3kit.mjs` are placeholders. Fill each one in before posting, then re-render.

Written 2026-12-01, after **#17 (आइंस्टीन वाली पहाड़ी) got 240k views**. S1 got about 2k per reel.

**The user asked** for more scripts like #17, researched, with questions that are **different** from every riddle already used.

**Format.** Same as S3 (`riddles-ek-mauka-s3.md` §1–§2):
- shared `open / listen / cmt / cmt2 / count / win / outro` lines;
- MCQ A–D, with the trap answer always A;
- the answer in the same video, and the winner named in the next one;
- one location, with the mechanic acted for 2 rounds on a HUD.

**Voice.** One Sarvam take from aditya ([[riddle-voice-one-take]]). Numbers are written as Hindi words, and commas appear only inside lines.

---

## 1. The #17 formula: every riddle below must have all 5

| # | Trait | In #17 |
|---|---|---|
| 1 | **A confident gut answer that is wrong** (option A) | 45 |
| 2 | **A surprising answer** that starts fights in the comments | नामुमकिन |
| 3 | **A famous-name twist** ("even X got fooled") that **replaces the shared `twist` line** | Einstein |
| 4 | **A desi character and set**: Chacha plus a familiar place | Chacha's khatara, the temple hill |
| 5 | **An honest clue on screen** that sharp viewers can catch | the clock reads 4:00 after the climb |

**Chacha is now the recurring hero.** Keep his look from #17: the kurta, the stubborn finger and the khatara motif where it fits. A repeat character builds recognition.

## 2. Already used, so excluded

- **S1–S3, unique list and T1–T7:**
  - bridge-torch, switches, guards, ropes, mithai labels;
  - sister's age, fake note, Monty Hall, clock strikes, phone resale, frog, digit 9, dhaba ₹10;
  - potato, coin rotation, Einstein car, boat-stone, tea-milk, Wason, rope-Earth, Bertrand;
  - race, bookworm, taxi tyres, fly;
  - emoji mithai, matchstick, laddu chor, dice count, samosa triangles, gears, paper folding;
  - locks L1–L5.
- **Rejected earlier as too common in Hindi:** birthday paradox, lily pond, bat-and-ball, overlapping clock hands.

## 3. Research summary

| # | Riddle | Gut answer (A) | Real answer | Famous-name twist | Verified by |
|---|---|---|---|---|---|
| 27 | चाचा vs कछुआ (Zeno) | कभी नहीं | **C) 100 m** | Zeno (~2,500 years ago) "proved" Achilles never catches the tortoise | Cornell / ETSU notes: 9 + 0.9 + … = 10 for a 9 m start at 10× speed; here 90 m → 100 m |
| 28 | कैरम का बँटवारा (problem of points) | ₹67–33 | **C) ₹75–25** | Pacioli, the "father of accounting", published a score-proportional split in 1494; Pascal and Fermat fixed it in 1654 | Wikipedia "Problem of points"; USU history pages |
| 29 | लाल-नीला पासा (Leibniz) | बराबर | **C) बुआ (11 is 2× as likely)** | Leibniz, co-inventor of calculus, wrote that 11 and 12 are equally likely | O'Reilly *Classic Problems of Probability* ch. 15; Math with Bad Drawings |
| 30 | सुनार की चेन (crown balance) | बराबर | **C) the coin pan goes down** | the Archimedes crown story; Galileo's *La Bilancetta* (1586) argued he used exactly this balance-in-water test | NYU Archimedes site; Museo Galileo |
| 31 | सात पुल की मन्नत (Königsberg) | start from the temple island | **D) नामुमकिन** | 1736: a whole city couldn't do it, and Euler proved why (the start of graph theory) | Britannica; Wikipedia: land degrees are 5, 3, 3, 3 |
| 32 | रामानुजन वाली गली (Strand puzzle) | 144 (the middle house) | **C) 204** | Ramanujan solved it while cooking when Mahalanobis read it aloud (Cambridge; dated 1914 or 1915 depending on the source, so no year in the voice) | Quanta Magazine solution; checked: 1+…+203 = 20,706 = 205+…+288 |

**Hindi coverage.**
- Searched in Hindi:
  - Königsberg returned no Hindi result.
  - The Ramanujan house puzzle returned only English and one article.
- Zeno, Leibniz's dice and the problem of points never appear in the Hindi riddle or aptitude content we have seen before.
- The usual limit applies: search can't count Reels or Shorts.

**Considered but not scripted (backlog):**
- **Newton–Pepys (Ludo, 1693):** which is likeliest: at least one 6 with 6 dice, at least two with 12, or at least three with 18? The answer is 6 dice (0.665 / 0.619 / 0.597). The Newton hook is strong, but the answer can't be shown without a calculator.
- **Hospital problem (Kahneman and Tversky):** a village PHC with 15 births a day against a city hospital with 45. Which has more days with more than 60 % boys? The answer is the small one; 56 % of people said "about the same". It has a Nobel hook but weak visuals.
- **Bicycle pedal pull:** pull the low pedal backwards with a string. The bike goes backwards, but the result **depends on the gear**, so a "correct answer" could be argued. Skip it.

**Suggested posting order:** 31 → 28 → 29 → 27 → 30 → 32.
- **#31 first:** it is the closest twin of #17 (an "impossible" answer, Chacha, a temple, a famous name).
- **#32 last:** its hook is the Ramanujan pride, and the puzzle itself is the hardest.

---

# #27: चाचा vs कछुआ
**Riddle:**
- A tortoise starts 90 m ahead.
- Chacha is 10× faster.
- Where does he catch it?

**Answer:** C) 100 m. **Trap:** A) never.

**Aha:** when Chacha has run 100 m, the tortoise has run 10 m, which puts it at 90 + 10 = 100. They are level there.

**Set:**
- A kachchi road along the village pond to the ghat, with bunting and a finish flag at the ghat. Morning.
- The tortoise wears a tiny red headband.

**HUD:** `CHACHA: 0 M` · `GAP: 90 M`.

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | `DIMAAG KITNA TEZ?` | Wide shot: pond road and finish flag |
| f1 | गाँव में आज रेस है— चाचा बनाम कछुआ! | `CHACHA vs KACHHUA` | Villagers on the bank; Chacha twirls his stick |
| hero | कछुए को मिली, नब्बे मीटर की छूट। | `KACHHUA: 90 M AAGE` | The camera pans 90 m down the road to the tortoise |
| f2 | और चाचा, कछुए से पूरे दस गुना तेज़! | `CHACHA = 10x TEZ` | Chacha stretches; his finger raised, cocky |
| listen | (shared) | `GAUR SE SUNO!` | HUD in |
| act1 | सीटी बजी! चाचा नब्बे मीटर दौड़े… पर तब तक, कछुआ नौ मीटर आगे निकल गया। | `GAP: 9 M` | Chacha reaches the tortoise's start mark; the tortoise is ahead. HUD 90 / 9 |
| act2 | चाचा नौ मीटर और दौड़े… कछुआ फिर, ज़रा सा आगे! | `GAP: 0.9 M` | HUD 99 / 0.9. Chacha pants; the tortoise grins |
| q | तो बताओ— चाचा कछुए को, कितने मीटर पर पकड़ेंगे? | `KAHAN PAKDENGE?` | Pull back, with ??? over them |
| opts | ए— कभी नहीं, बी— नब्बे, सी— सौ, डी— निन्यानवे। | `A) KABHI NAHI` `B) 90 M` `C) 100 M` `D) 99 M` | |
| twist | पर जल्दी मत करना… कहते हैं, ढाई हज़ार साल पहले, एक फ़िलॉसफ़र ने 'साबित' कर दिया था— कि कभी नहीं पकड़ पाएगा! | `JALDI MAT KARO!` → `EK TWIST HAI!` → `2500 SAAL PURANI PAHELI` | A generic toga-and-scroll philosopher silhouette (no likeness) |
| cmt, cmt2, count | (shared) | | |
| ans1 | टुकड़े अनगिनत हैं— पर टाइम नहीं! सीधा हिसाब करो। | `90 → 9 → 0.9 → …` | The gap pieces shrink into a blur |
| ans2 | जब चाचा सौ मीटर दौड़ेंगे, कछुआ दस गुना कम— दस मीटर। नब्बे जमा दस— सौ! | `CHACHA 100 · KACHHUA 90+10` | Both markers slide to the 100 m post |
| ans3 | सौ मीटर पर दोनों बराबर— और फिर चाचा आगे! जवाब है सी— सौ मीटर! | stamp `ANSWER: C) 100 M` | Chacha overtakes; the tortoise flips onto its back (gag) |
| win, outro | (shared) | | Night pond: Chacha asleep with his medal, the tortoise beside him (loop) |

**Honest clue:** the HUD shows Chacha's distance as 90 → 99 → 99.9, visibly closing in on 100.

**Caption:** कछुआ 90 मीटर आगे, चाचा 10 गुना तेज़ 🐢🏃 चाचा उसे कहाँ पकड़ेंगे? एक फ़िलॉसफ़र ने कहा था "कभी नहीं"… 😏 A/B/C/D 👇 पहला सही जवाब = अगली वीडियो में तुम्हारा नाम 🏆 · पहेली #27 · #paheli #zeno #brainteaser #hindiriddles

---

# #28: कैरम का बँटवारा
**Riddle:**
- Carrom for ₹100; the first to win 3 boards takes it all.
- The score is Chacha 2, Mamaji 1, and then the power goes.
- What is the fair split?

**Answer:** C) ₹75–25. **Trap:** A) ₹67–33, splitting by score.

**Aha:** imagine the next board.
- Half the time Chacha wins it and takes all ₹100.
- Half the time it's 2–2, and the last board is a coin flip worth ₹50 each.
- So Chacha's share is ½ × 100 + ½ × 50 = ₹75.

**Set:**
- A roof terrace with a carrom board under one bulb and a ₹100 note under the striker. Evening.
- The power cut turns it into **candlelight**, which doubles as the day→night grade.

**HUD:** the scoreboard `CHACHA 0 – 0 MAMA`, plus a small `JEET KE LIYE: 3`.

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | | Wide shot: the terrace and the board |
| f1 | छत पर कैरम— चाचा बनाम मामाजी, सौ रुपये की शर्त! | `₹100 KI SHART` | The note slaps onto the board |
| hero | नियम सीधा— जो पहले तीन बोर्ड जीतेगा, पूरे सौ उसके! | `PEHLE 3 BOARD = ₹100` | Mamaji (moustache, muffler) and Chacha glare at each other |
| listen | (shared) | | HUD in |
| act1 | पहला बोर्ड— चाचा! दूसरा— मामाजी! | HUD 1–0 → 1–1 | Quick strikes; coins sink; flip counter |
| act2 | तीसरा बोर्ड— फिर चाचा! दो-एक… और तभी— बिजली गुल! | `BIJLI GUL!` HUD 2–1 | Blackout, then one candle |
| q | खेल यहीं रुक गया। तो बताओ— सौ रुपये का सही बँटवारा क्या है? | `SAHI BATWARA?` | Both men reach for the note in candlelight |
| opts | ए— सड़सठ-तैंतीस, बी— पचास-पचास, सी— पचहत्तर-पच्चीस, डी— पूरे सौ चाचा के। | `A) ₹67–33` `B) ₹50–50` `C) ₹75–25` `D) ₹100–0` | |
| twist | पर जल्दी मत करना… पाँच सौ साल पहले, हिसाब-किताब के सबसे बड़े उस्ताद ने भी, इसका गलत जवाब छापा था! | `JALDI MAT KARO!` → `EK TWIST HAI!` → `FATHER OF ACCOUNTING BHI PHANSE!` | A generic Renaissance scholar silhouette with a ledger |
| cmt, cmt2, count | (shared) | | |
| ans1 | सोचो, अगला बोर्ड खेलते— आधा चांस, चाचा जीतते, और पूरे सौ ले जाते। | `50% → CHACHA ₹100` | The board splits into two "future" panels |
| ans2 | आधा चांस, मामाजी जीतते— दो-दो। फिर आख़िरी बोर्ड, बराबरी का— यानी पचास-पचास। | `50% → 2–2 → ₹50–50` | |
| ans3 | तो चाचा का हक़— सौ का आधा, जमा पचास का आधा— पचहत्तर! जवाब है सी— पचहत्तर-पच्चीस! | stamp `ANSWER: C) ₹75–25` + small `PASCAL & FERMAT, 1654` | The note tears 3:1; the bulb comes back on |
| win, outro | (shared) | | Night terrace: the two of them playing again by candle (loop) |

**Honest clue:** during act2 the HUD shows `CHACHA KO CHAHIYE: 1 · MAMA KO: 2`. The split depends on the wins *still needed*, not the wins so far.

**Caption:** कैरम, ₹100 की शर्त, पहले 3 बोर्ड वाला जीते 🎯 स्कोर 2-1 और बिजली गुल 💡 सही बँटवारा? 67-33 बोलने से पहले सोचो… 500 साल पहले बड़े-बड़े फँस गए थे 😏 A/B/C/D 👇 · पहेली #28 · #paheli #carrom #brainteaser #hindiriddles

**Note:** Pacioli's own example numbers differ between sources. The voice therefore says only "a split by the score was printed 500 years ago" and does not use his numbers.

---

# #29: लाल-नीला पासा
**Riddle:**
- Saanp-seedhi with two dice thrown together.
- Chacha needs exactly 12 to win; Bua needs exactly 11.
- Who is more likely to win on the next throw?

**Answer:** C) Bua, twice as likely (2/36 against 1/36). **Trap:** A) equal.

**Set:**
- Diwali night on a charpai, with the saanp-seedhi board, diyas and a **red die and a blue die**.
- Chacha's token is on 88 and Bua's on 89.

**HUD:** `CHACHA: 12 CHAHIYE` · `BUA: 11 CHAHIYE`, plus the throw counter `CHAAL 1`.

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | | Wide shot: the charpai, diyas and fireworks far off |
| f1 | दिवाली की रात, साँप-सीढ़ी— और दो पासे एक साथ, लाल और नीला। | `2 PAASE: LAAL + NEELA` | The dice tumble in close-up |
| hero | चाचा अट्ठासी पर— जीतने को चाहिए, पूरे बारह। | `CHACHA: 12 CHAHIYE` | A snake's mouth is right next to his square |
| f2 | बुआ नवासी पर— उन्हें चाहिए, ग्यारह। | `BUA: 11 CHAHIYE` | Bua (big bindi, shawl) smirks |
| listen | (shared) | | HUD in |
| act1 | चाचा ने फेंका— लाल छह, नीला चार… दस। गया! | `10 ❌` | |
| act2 | बुआ ने फेंका— लाल पाँच, नीला पाँच… दस। गई! | `10 ❌` | |
| q | तो बताओ— अगली चाल में, किसके जीतने का चांस ज़्यादा है? | `KISKA CHANCE ZYADA?` | Pull back, ??? |
| opts | ए— दोनों बराबर, बी— चाचा, सी— बुआ, डी— जिसकी बारी पहले। | `A) BARABAR` `B) CHACHA` `C) BUA` `D) JISKI BAARI PEHLE` | |
| twist | पर जल्दी मत करना… कैलकुलस खोजने वाले, बड़े गणितज्ञ लाइबनिज़ ने भी, लिख दिया था— कि दोनों बराबर हैं! | `JALDI MAT KARO!` → `EK TWIST HAI!` → `LEIBNIZ BHI PHANSE!` | Generic wig-and-quill silhouette |
| cmt, cmt2, count | (shared) | | |
| ans1 | देखो— बारह आने का, बस एक ही तरीका— लाल छह, नीला छह। | `12 = 6+6 (1 TARIKA)` | |
| ans2 | पर ग्यारह के दो— लाल पाँच नीला छह, या लाल छह नीला पाँच! | `11 = 5+6 · 6+5 (2 TARIKE)` | The two dice swap colours |
| ans3 | यानी बुआ का चांस, चाचा से दोगुना! जवाब है सी— बुआ! | stamp `ANSWER: C) BUA (2x)` + small `1/36 vs 2/36` | Bua throws 6+5 and climbs; Chacha faints onto the charpai |
| win, outro | (shared) | | Night: diyas, a rocket firework (loop) |

**Honest clue:** the dice are **different colours**, and the voice says "लाल और नीला" in f1.

**Caption:** चाचा को 12 चाहिए, बुआ को 11 🎲🎲 किसका चांस ज़्यादा? "बराबर" बोला तो तुम एक बहुत बड़े गणितज्ञ की टीम में हो 😏 A/B/C/D 👇 · पहेली #29 · #paheli #saanpseedhi #brainteaser #hindiriddles

---

# #30: सुनार की चेन
**Riddle:**
- A gold chain balances Chachi's pure gold coin on a tarazu.
- Both pans are lowered into a bucket of water.
- If the chain has silver mixed in, which side goes down?

**Answer:** C) the coin side. **Trap:** A) it stays level, since the weight is the same.

**Aha:**
- Silver is less dense than gold, so an alloyed chain of the same weight has **more volume**.
- More volume means more upthrust, so the chain rises.

**Set:**
- Chacha's aangan, with an old brass tarazu hanging from a hook and a steel balti.
- **Chachi is the co-hero**, the suspicious one.

**HUD:** a balance needle (−/0/+) and a weight chip `20 G · 20 G`.

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | | Wide shot of the aangan |
| f1 | चाचा सुनार से लाए, बीस ग्राम की सोने की चेन! | `20 G SONE KI CHEN` | The chain sparkles; Chacha is proud |
| hero | पर चाची को शक है— मिलावट तो नहीं? | `MILAWAT?` | Chachi narrows her eyes |
| listen | (shared) | | HUD in |
| act1 | तराज़ू पर— एक तरफ़ चेन, दूसरी तरफ़ चाची का, बीस ग्राम का शुद्ध सोने का सिक्का… बराबर! | `VAZAN BARABAR` needle 0 | The chain looks visibly **bulkier** than the coin |
| act2 | अब चाची ने, पूरा तराज़ू, पानी की बाल्टी में उतार दिया… | `AB PAANI MEIN!` | Freeze just as the pans touch the water |
| q | अगर चेन में चाँदी मिली है— तो पानी में, कौन सा पलड़ा नीचे जाएगा? | `KAUN SA NEECHE?` | ??? |
| opts | ए— बराबर रहेगा, बी— चेन वाला, सी— सिक्के वाला, डी— दोनों ऊपर। | `A) BARABAR` `B) CHEN` `C) SIKKA` `D) DONO UPAR` | |
| twist | पर जल्दी मत करना… कहते हैं, इसी ट्रिक से आर्किमिडीज़ ने, राजा के ताज की मिलावट पकड़ी थी— और चिल्लाए थे, यूरेका! | `JALDI MAT KARO!` → `EK TWIST HAI!` → `EUREKA!` | Generic bearded-Greek silhouette holding a crown |
| cmt, cmt2, count | (shared) | | |
| ans1 | चाँदी, सोने से हल्की धातु है— तो उतने ही वज़न के लिए, ज़्यादा जगह घेरती है। | `CHEN = ZYADA JAGAH` | Cut-away: a chain lump next to a smaller coin |
| ans2 | और पानी, हर चीज़ को ऊपर धकेलता है— जो ज़्यादा जगह घेरे, उसे ज़्यादा! | `ZYADA JAGAH = ZYADA DHAKKA` | Upward arrows, bigger on the chain |
| ans3 | चेन ऊपर उठी, सिक्का नीचे गया— सुनार पकड़ा गया! जवाब है सी— सिक्के वाला! | stamp `ANSWER: C) SIKKA NEECHE` | Chachi's "I knew it" face; Chacha sweats |
| win, outro | (shared) | | Night aangan, the tarazu swinging (loop) |

**Honest clue:** in act1 the chain pan holds a noticeably bigger lump than the coin pan.

**Accuracy note:** in Vitruvius's account, Archimedes measured the water displaced. The balance-in-water method is **Galileo's 1586 reconstruction** (*La Bilancetta*). Keep "कहते हैं" in the voice.

**Caption:** चेन और सिक्का, दोनों 20 ग्राम, तराज़ू बराबर ⚖️ अब दोनों को पानी में डुबाओ… अगर चेन में मिलावट है तो कौन सा पलड़ा नीचे? 🤔 A/B/C/D 👇 · पहेली #30 · #paheli #eureka #brainteaser #hindiriddles

---

# #31: सात पुल की मन्नत
**Riddle:**
- A river has 2 islands, joined by 7 bridges.
- Chacha's mannat is to cross every bridge exactly once, starting and ending anywhere.
- Where should he start?

**Answer:** D) नामुमकिन. **Trap:** A) the temple island.

**Aha:**
- Every visit to a piece of land uses one bridge in and one out, so bridges are used in pairs.
- A piece of land with an odd number of bridges must be the start or the end.
- Here **all four** are odd (5, 3, 3, 3), and a walk has only 2 ends.

**Set:**
- The real Königsberg layout, redrawn desi:
  - **the temple island**, 5 bridges, with a saffron flag;
  - **the garden island**, 3;
  - **the market bank**, 3;
  - **the ghat bank**, 3.
- Late afternoon, grading to evening aarti lamps.

**HUD:** `PUL: 0/7`. Each bridge glows once it is crossed.

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | | Top-down wide shot of the river and the 7 bridges |
| f1 | नदी के बीच दो टापू— और इन्हें जोड़ते हैं, सात पुल। | `7 PUL` | The bridges pop in, numbered 1–7 |
| hero | चाचा की मन्नत— सातों पुल पार करने हैं, पर हर पुल, बस एक बार! | `HAR PUL SIRF 1 BAAR` | Chacha with a puja thali, finger raised |
| f2 | शुरू कहीं से भी करो, ख़त्म कहीं भी। | `SHURU / KHATAM: KAHIN BHI` | |
| listen | (shared) | | HUD in |
| act1 | पहली कोशिश— मंदिर वाले टापू से… छह पुल पार, और सातवाँ, उल्टी तरफ़ छूट गया! | `PUL: 6/7 ❌` | A fast trail of glowing footprints; Chacha is stuck |
| act2 | दूसरी कोशिश— बाज़ार से… फिर छह पर अटके! | `PUL: 6/7 ❌` | A different path that also stops at 6 |
| q | तो बताओ— चाचा कहाँ से शुरू करें, कि सातों पुल, एक-एक बार पार हो जाएँ? | `KAHAN SE SHURU?` | Pull back, ??? |
| opts | ए— मंदिर वाला टापू, बी— बाज़ार वाला किनारा, सी— घाट वाला किनारा, डी— नामुमकिन। | `A) MANDIR TAPU` `B) BAZAAR` `C) GHAT` `D) NAMUMKIN` | |
| twist | पर जल्दी मत करना… ये सवाल, यूरोप के एक पूरे शहर को, सालों तक घुमाता रहा— सत्रह सौ छत्तीस में, एक गणितज्ञ ने इसका राज़ खोला! | `JALDI MAT KARO!` → `EK TWIST HAI!` → `PURA SHEHER PHANSA THA!` | Generic old-city skyline with 7 bridges; a wigged silhouette |
| cmt, cmt2, count | (shared) | | |
| ans1 | नियम देखो— किसी ज़मीन पर आए, तो निकलने को दूसरा पुल चाहिए— यानी पुल, जोड़ी में लगते हैं। | `AANA + JAANA = JODI` | Pairs of bridges pulse together |
| ans2 | जिस ज़मीन के पुल ऑड हों— वहाँ से या तो शुरू करो, या ख़त्म। और यहाँ चारों के ऑड— पाँच, तीन, तीन, तीन! | badges `5` `3` `3` `3` | |
| ans3 | शुरू और ख़त्म— बस दो जगह हो सकते हैं, चार नहीं! जवाब है डी— नामुमकिन! | stamp `ANSWER: D) NAMUMKIN` + small `EULER, 1736` | Chacha sits on the ghat steps, defeated; a boat floats by (gag: "नाव ले लो") |
| win, outro | (shared) | | Night river with the aarti lamps on the bridges (loop) |

**Honest clue:** small bridge-count badges (5 / 3 / 3 / 3) sit faintly on each piece of land from f1 onwards.

**Build check:** the trails in act1 and act2 must be real 6-bridge trails on this layout. Plan them on the graph first; 6 is the maximum possible.

**Caption:** 7 पुल, चाचा की मन्नत: हर पुल बस एक बार 🛕🌉 कहाँ से शुरू करें? एक पूरा शहर सालों तक फँसा रहा… 😮 A/B/C/D 👇 पहला सही जवाब = अगली वीडियो में तुम्हारा नाम 🏆 · पहेली #31 · #paheli #euler #brainteaser #hindiriddles

---

# #32: रामानुजन वाली गली
**Riddle:**
- A gali has 288 houses, numbered 1–288.
- At the friend's house, the sum of all the house numbers before it equals the sum of all the house numbers after it.
- Which house is it?

**Answer:** C) 204. **Trap:** A) 144, the middle.

**Proof shown:**
- 1 + … + 203 = **20,706**.
- 205 + … + 288 = 41,616 − 20,706 − 204 = **20,706**.

The other options fail:

| House | Left sum | Right sum |
|---|---|---|
| 144 | 10,296 | 31,176 |
| 175 | 15,225 | 26,216 |
| 230 | 26,335 | 15,051 |

**Set:**
- One long old-city gali with numbered doors, scootys, wires and a chai tapri. Chacha reads a letter.
- Evening, with the tube lights flickering on.

**HUD:** a tarazu with `BAAYAN JOD` and `DAAYAN JOD` flip counters.

| id | Voice | Tag | Drawn / camera |
|---|---|---|---|
| open | (shared) | | Long pan down the gali |
| f1 | चाचा ढूँढ रहे हैं, पुराने दोस्त का घर— गली में, दो सौ अठासी घर! | `288 GHAR` | Door numbers whiz past |
| hero | दोस्त की चिट्ठी में, बस एक सुराग़— | `CHITTHI KA SURAAG` | Close-up of the letter |
| f2 | मेरे घर से पहले के सारे नंबरों का जोड़— बाद वाले सारे नंबरों के जोड़ के, बराबर है! | `PEHLE KA JOD = BAAD KA JOD` | A tarazu icon appears |
| listen | (shared) | | HUD in |
| act1 | चाचा पहुँचे घर नंबर सौ पर… बायाँ जोड़, पाँच हज़ार से भी कम— दायाँ, छत्तीस हज़ार से ऊपर! | HUD 4,950 / 36,566, tilts right | |
| act2 | फिर भागे ढाई सौ पर… अब बायाँ, इकतीस हज़ार— और दायाँ, सिर्फ़ दस हज़ार! | HUD 31,125 / 10,241, tilts left | Chacha wipes his forehead |
| q | तो बताओ— दोस्त का घर नंबर क्या है? | `GHAR NUMBER?` | Pull back, ??? |
| opts | ए— एक सौ चौवालीस, बी— एक सौ पचहत्तर, सी— दो सौ चार, डी— दो सौ तीस। | `A) 144` `B) 175` `C) 204` `D) 230` | |
| twist | पर जल्दी मत करना… कहते हैं, रामानुजन ने ये सवाल, खाना बनाते-बनाते हल कर दिया था— तुम कितनी देर लगाओगे? | `JALDI MAT KARO!` → `EK TWIST HAI!` → `RAMANUJAN NE KHANA BANATE SOLVE KIYA!` | A ladle stirring a pan; respectful silhouette only, no likeness |
| cmt, cmt2, count | (shared) | | |
| ans1 | पहली बात— दाईं तरफ़ के नंबर बड़े हैं, तो बीच वाला, एक सौ चौवालीस, कभी बराबर नहीं होगा। | `144 ❌` | The tarazu crashes to the right |
| ans2 | घर दो सौ चार पर— बायाँ जोड़, बीस हज़ार सात सौ छह… | `BAAYAN: 20,706` | |
| ans3 | …और दायाँ भी, बीस हज़ार सात सौ छह! जवाब है सी— दो सौ चार! | stamp `ANSWER: C) 204` | The tarazu levels; door 204 opens and the friend hugs Chacha |
| win, outro | (shared) | | Night gali with door 204 lit (loop) |

**Honest clue:** the act fails at 100 and at 250 with opposite tilts, so the answer lies between them and right of the middle.

**Risk:** this one is the most number-heavy, so the line count is at the 75 s limit. If it runs long, cut "पहली बात…" in ans1 down to the tag only.

**Caption:** 288 घर, दोस्त का घर वो जहाँ पहले वाले नंबरों का जोड़ = बाद वालों का जोड़ 🏠 कौन सा? रामानुजन ने ये खाना बनाते-बनाते सॉल्व किया था 🇮🇳 A/B/C/D 👇 · पहेली #32 · #paheli #ramanujan #brainteaser #hindiriddles

---

## Sources
- Zeno: pi.math.cornell.edu/~activelearn/1300Materials/ActivityOverviews/ZenosParadox.pdf · faculty.etsu.edu/gardnerr/3040/Notes-Eves6/Eves6-11-2.pdf
- Problem of points: en.wikipedia.org/wiki/Problem_of_points · usu.edu/math/schneit/StatsHistory/ProbabilityPrompts/Points
- Leibniz's dice: oreilly.com/library/view/classic-problems-of/9781118314333/chapter15.html · mathwithbaddrawings.com/2021/05/20/he-invented-calculus-but-you-could-smoke-him-at-monopoly/
- Crown balance: math.nyu.edu/Archimedes/Crown/bilancetta.html · exhibits.museogalileo.it (La Bilancetta)
- Königsberg: britannica.com/science/Konigsberg-bridge-problem · en.wikipedia.org/wiki/Seven_Bridges_of_Königsberg
- Ramanujan house: quantamagazine.org/solution-puzzles-inspired-by-ramanujan-20160808 · ms.uky.edu/~sohum/ma330/files/ramanujan_houseno.pdf
- Backlog: en.wikipedia.org/wiki/Newton–Pepys_problem · sites.stat.washington.edu/peter/498.Sp16/Tversky.pdf · scientificamerican.com/article/mathematical-impressions-the-bicycle-pulling-puzzle/
