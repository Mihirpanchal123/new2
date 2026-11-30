# एक मौका: unique riddles #07–#14 (scripts only, not built)

Written 2026-11-26. The user approved the **52 s short-gate format** (#06 B) and asked for riddles that are **unique**: little known, with few videos made on them, especially in Hindi.

These replace Season 2's #07–#13 (fake note, dhaba ₹10, Monty Hall, clock strikes, phone resale, frog in a well, digit 9). Those are classic WhatsApp and aptitude riddles that many Indian viewers already know; keep them as a backlog only.

Every script below uses the **#06 B structure with the same line ids**, so each one can be built as a copy of `stories/riddle6core.mjs` with variant B:

`hook` (the question) → REWIND → `f1–f3` → `q` → `most` → `wrong` → short gate (`cmt` + 3·2·1) → `sol1`, `sol2`, `st1`, `st2` → `hold` → `recap` → `outro` → loop to frame 1.

---

## 1. How these were chosen

**Filters.** A riddle had to pass all of these:
1. **The gut-answer test** from Season 2: an instant, confident wrong answer, and a one-word or one-number answer.
2. **Little or no Hindi coverage.** I searched for each one in Hindi; for every riddle on this list, the search returned only English material.
3. **A source that confirms the answer.** Where possible, it also has a true "even experts got this wrong" fact for the hook.

**Not chosen, because they are already common in Hindi and aptitude content:**
- clock hands overlapping 22 times (all over Indian aptitude sites);
- the birthday paradox (Hindi edu classes exist);
- lily pond, bat-and-ball, fake note, missing rupee, frog in a well, sister's age.

**Limit of this research:** web search can't count YouTube Shorts. "No Hindi video found" means none showed up in search, not a guaranteed zero. Most of these do have English videos (Veritasium, Mathologer, PBS), which is fine: the Hindi Reels audience hasn't seen them.

| # | Riddle | Gut answer | Real answer | Hindi coverage found | "Experts got it wrong" hook | Source |
|---|---|---|---|---|---|---|
| 07 | सूखते तरबूज़ (potato paradox) | 99 kg | **50 kg** | none | — | Wikipedia, MathWorld |
| 08 | सिक्के का चक्कर (coin rotation) | 1 बार | **2 बार** | none | the 1982 SAT question had no correct option | Scientific American, MathWorld |
| 09 | आइंस्टीन वाली पहाड़ी (Wertheimer's car) | 45 | **नामुमकिन** | none | Einstein reportedly missed the trick at first | fs.blog (secondhand accounts) |
| 10 | नाव और पत्थर (boat and stone) | ऊपर | **नीचे** | none | Oppenheimer and Gamow answered wrong | PBS NOVA |
| 11 | चाय और दूध (tea and milk) | चाय में दूध ज़्यादा | **बराबर** | none | said to be Lewis Carroll's favourite | Wikipedia, Plus Magazine |
| 12 | चार कार्ड (Wason selection task) | लड्डू + लाल | **लड्डू + हरा** | none | over 90 % fail (Wason, 1966) | Wikipedia |
| 13 | धरती पर रस्सी (string girdling Earth) | बाल जितना | **~16 cm** | none | puzzle from 1702 | Wikipedia, Plus Magazine |
| 14 | तीन पोटली (Bertrand's box) | 50-50 | **2/3** | none | 35 of 53 students said ½ in one study | Wikipedia |

**Posting order:** 08 → 10 → 07 → 12 → 09 → 11 → 13 → 14.
- **#08 first:** the strongest visual, and "try it with two coins right now" drives rewatches.
- **#10 next:** a one-word answer that splits the comments into ऊपर and नीचे.
- **#14 last:** probability is the hardest to explain in 20 s.

---

## 2. Shared notes
- **Format:** #06 B: question hook, REWIND, 3 facts, question, wrong guess, the `cmt` line + SOLUTION IN 03·02·01, chalkboard, recap, outro, and the loop back to frame 1. About 50–55 s.
- **The `cmt` line** stays `अपना आंसर कमेंट्स में लिखो— बस एक नंबर।` For the word answers (#10, #11, #12, #14), use `अपना आंसर कमेंट्स में लिखो— बस एक शब्द।`.
- **"Experts got it wrong" lines** go in `wrong`, never in the hook. The hook is always the question itself.
- **Avoid "साथ" next to numbers.**
- **New `LEXICON` entries:** `'99%'`, `'98%'`, `'2%'`, `'1%'`, `'100'`, `'99'`, `'98'`, `'50'` (already there), `'1982'`, `'45'` (already there), `'4'`, `'0'`, `'10%'`, `'90%'`, `'16'` (already there), `'6.28'`, `'40,000'`, `'50-50'`, `'2/3'`, `'66%'`. Listen-check: परिधि, त्रिज्या, पाई, ओपेनहाइमर, आइंस्टीन.

**Table format below:** `id` | voice line | on-screen tag (English, reference style) | what is drawn.

---

# #07 — सूखते तरबूज़
**Riddle:** 100 kg of watermelons are 99 % water. They sit in the sun until they are 98 % water. What do they weigh now?
- **Answer:** 50 kg.
- **Trap:** 99 kg.
- **Aha:** the pulp (1 kg) never dries. At 98 % water that 1 kg is 2 % of the total, so the total is 50 kg.

**Realism note:** real watermelons are about 92 % water. The puzzle's numbers are the famous ones; a "तरबूज़ में 92% होता है" comment is welcome engagement. Realistic alternative numbers: 96 % → 92 % also halves the weight.

**Set:** a summer mandi: a big pile of watermelons on a cart, a hanging scale, the sun beating down.

| id | Voice | Tag | Drawn |
|---|---|---|---|
| hook | तरबूज़ का पानी बस 1% सूखा… तो वज़न कितना बचा? | frame 1: Hindi question | The cart, the scale needle at "??", the sun |
| f1 | मंडी में 100 किलो तरबूज़ रखे हैं। | `100 KG` | The scale reads 100 |
| f2 | इनमें 99% पानी है। | `99% WATER` | A water-fill bar inside a cut watermelon |
| f3 | दिन भर धूप में पड़े रहे, और पानी घटकर रह गया 98%। | `NOW 98% WATER` | A sun time-lapse; the bar ticks 99 → 98 |
| q | तो सवाल ये है, अब तरबूज़ों का वज़न कितना है? | `WEIGHT = ??` | The scale needle spins |
| most | ध्यान से सोचना, ज़्यादातर लोग कहते हैं— 99 किलो, बस 1 किलो पानी उड़ा। | `“99 KG”` | The needle at 99 |
| wrong | पर ये जवाब बहुत दूर है। | `WRONG!` | Stamp |
| cmt + count | (short gate) | | |
| sol1 | अब देखते हैं। पानी के अलावा जो गूदा है, वो सूखता नहीं। 100 का 1%— बस 1 किलो। | `PULP = 1 KG` | Chalkboard: 100 kg = 99 water + 1 pulp |
| sol2 | और वो 1 किलो, कहीं नहीं गया। | `STILL 1 KG` | The pulp block is circled |
| st1 | अब पानी 98%, यानी गूदा 2%। मतलब वही 1 किलो, अब पूरे वज़न का 2% है। | `1 KG = 2%` | |
| st2 | और जिसका 2%, 1 किलो हो… वो पूरा है— 50 किलो! | `ANSWER: 50 KG` | "1 ÷ 0.02 = 50", circled |
| recap | पानी सिर्फ़ 1% घटा… और वज़न आधा हो गया। | `1% → HALF!` | The scale drops to 50; the seller faints, the mascots laugh |
| outro | तो तुमने भी 99 बोला था? कमेंट्स में बताओ, और ये उस दोस्त को भेजो जो ख़ुद को गणित का टॉपर समझता है। | `AND YOU?` `“99?”` | |

**Caption:** 100 किलो तरबूज़, 99% पानी 🍉 धूप में सूखकर 98% पानी रह गया… अब वज़न कितना? 99 बोलने से पहले रुको 😏 सिर्फ़ नंबर लिखो 👇 · एक मौका · पहेली #07 · #paheli #hindiriddles #brainteaser #potatoparadox

**Pinned comment:** 🧩 बोनस: और सूखकर 96% पानी रह जाए, तो वज़न? जवाब कल 👇
**Reply after 24 h:** 25 kg. The 1 kg of pulp is now 4 % of the total.

---

# #08 — सिक्के का चक्कर
**Riddle:** two identical ₹5 coins. One is fixed. The other rolls around its edge, without slipping, back to its starting point. How many times does the moving coin rotate?
- **Answer:** 2.
- **Trap:** 1.
- **Aha:** the coin both rolls along the edge (1 turn) and travels around the centre (1 more turn).
- **Hook fact:** a version of this question was on the May 1982 SAT, and the correct answer wasn't among the options; the test was rescored.

**Set:** a wooden table top-down under a lamp, two big shiny ₹5 coins. A **red arrow** drawn on the moving coin is the motif.

| id | Voice | Tag | Drawn |
|---|---|---|---|
| hook | एक सिक्के को दूसरे के चारों ओर घुमाओ… वो ख़ुद कितनी बार घूमेगा? | frame 1: Hindi question | Two coins, a dotted path around, the arrow coin, "??" |
| f1 | मेज़ पर 5 रुपये के, दो एक जैसे सिक्के। | `2 SAME COINS` | |
| f2 | एक सिक्का बीच में चिपका है। | `THIS ONE: FIXED` | A pin on the centre coin |
| f3 | दूसरा उसके किनारे-किनारे लुढ़कता है, बिना फिसले, और एक पूरा चक्कर लगाकर वापस आता है। | `ROLL ALL THE WAY AROUND` | A dotted orbit with a ghost coin (the motion is not shown yet) |
| q | तो सवाल ये है, इस दौरान घूमने वाला सिक्का, ख़ुद कितनी बार घूमा? | `TURNS = ??` | The flip counter "??" |
| most | ध्यान से सोचना, ज़्यादातर लोग कहते हैं— 1 बार। दोनों सिक्के बराबर हैं ना। | `“1 TURN”` | |
| wrong | पर ये ग़लत है। इसी तरह के सवाल पर, 1982 में अमेरिका का एक बड़ा एग्ज़ाम भी ग़लत निकला था। | `WRONG!` + `SAT 1982` | Stamp, then a tiny exam sheet with a red ✗ |
| cmt + count | (short gate) | | |
| sol1 | अब देखते हैं। सिक्के पर एक तीर बनाओ, और धीरे-धीरे घुमाओ। | `WATCH THE ARROW` | The coin rolls slowly; the counter follows the arrow |
| sol2 | सिर्फ़ आधा रास्ता, यानी दूसरी तरफ़ पहुँचा… और तीर पहले ही पूरा घूम चुका। | `HALF WAY = 1 TURN!` | Freeze at the opposite side: the arrow points up again; counter 01 |
| st1 | क्योंकि सिक्का दो काम कर रहा है— किनारे पर लुढ़कना भी, और बीच वाले के चारों ओर मुड़ना भी। | `ROLL + ORBIT` | Split: a straight roll (1) and an orbit (1) |
| st2 | लुढ़कने का 1 चक्कर, और मुड़ने का 1— कुल 2 बार! | `ANSWER: 2 TURNS` | The full loop completes; counter 02 |
| recap | देखने में 1… पर असल में 2। यक़ीन ना हो, तो अभी दो सिक्के लेकर ट्राई करो। | `TRY IT NOW!` | A hand with two coins (this drives rewatches and duets) |
| outro | तो तुमने कितना बोला था? कमेंट्स में बताओ, और ये उस दोस्त को भेजो जिसकी जेब में हमेशा छुट्टे होते हैं। | `AND YOU?` `“1?”` | |

**Caption:** दो एक जैसे सिक्के 🪙 एक को दूसरे के चारों ओर घुमाओ… वो ख़ुद कितनी बार घूमेगा? 1982 में ऐसे ही सवाल पर बड़ा एग्ज़ाम भी फँसा था 😳 सिर्फ़ नंबर 👇 · पहेली #08 · #paheli #coinparadox #brainteaser #hindiriddles

**Pinned comment:** 🧩 बोनस (असली 1982 वाला सवाल): अगर बीच वाला सिक्का 3 गुना बड़ा हो, तो छोटा कितनी बार घूमेगा? जवाब कल 👇
**Reply after 24 h:** 4 times, by the formula 1 + R/r. The SAT expected 3, which is why the test was rescored.

---

# #09 — आइंस्टीन वाली पहाड़ी
**Riddle:**
- A temple road goes 1 km up and 1 km down.
- An old scooty climbs at only 15 km/h.
- How fast must you come down so the whole trip averages 30 km/h?

**Answer:** impossible. **Trap:** 45.
**Aha:**
- 2 km at an average of 30 km/h means the whole trip must take 4 minutes.
- The climb alone (1 km at 15 km/h) takes 4 minutes.
- So 0 minutes are left for the way down.

**Hook fact:** Max Wertheimer sent this puzzle to Einstein (1934). Einstein reportedly said he didn't notice the trick until he calculated it. The accounts are secondhand, hence "कहते हैं".

**Set:** a hill road with hairpin bends to a small temple at the top. A pink old scooty is the motif.

| id | Voice | Tag | Drawn |
|---|---|---|---|
| hook | चढ़ाई 15 की रफ़्तार से… उतराई कितनी तेज़ करें, कि औसत 30 हो? | frame 1: Hindi question | The hill, the scooty halfway up, a speedometer "??" |
| f1 | मंदिर तक पहाड़ी रास्ता— 1 किलोमीटर चढ़ाई, 1 किलोमीटर उतराई। | `1 KM UP · 1 KM DOWN` | |
| f2 | पुरानी स्कूटी, चढ़ाई पर बस 15 किलोमीटर प्रति घंटा चली। | `UP: 15 KM/H` | The scooty struggles and puffs smoke |
| f3 | और तुम चाहते हो, कि पूरे सफ़र की औसत रफ़्तार 30 हो। | `AVERAGE: 30` | |
| q | तो सवाल ये है, उतराई कितनी रफ़्तार से करनी होगी? | `DOWN = ??` | The speedometer spins |
| most | ध्यान से सोचना, ज़्यादातर लोग कहते हैं— 45। क्योंकि 15 और 45 का औसत, 30। | `“45 KM/H”` | |
| wrong | पर ये ग़लत है। कहते हैं, इस सवाल पर आइंस्टीन भी पहली बार में चूक गए थे। | `WRONG!` + `EINSTEIN 1934` | A cartoon Einstein silhouette scratching his head (generic, no likeness or photo) |
| cmt + count | (short gate) | | |
| sol1 | अब देखते हैं। 30 की रफ़्तार से 2 किलोमीटर, यानी पूरे सफ़र के लिए, सिर्फ़ 4 मिनट। | `TOTAL TIME: 4 MIN` | Chalkboard: 2 km ÷ 30 = 4 min |
| sol2 | और 15 की रफ़्तार से, 1 किलोमीटर चढ़ने में लगे— 4 मिनट। | `UP: 4 MIN` | 1 km ÷ 15 = 4 min |
| st1 | यानी चढ़ाई में ही, पूरा समय ख़त्म। | `4 − 4 = 0` | |
| st2 | उतराई के लिए बचा— ज़ीरो मिनट। ये नामुमकिन है! | `ANSWER: IMPOSSIBLE` | Circled |
| recap | रफ़्तार का औसत नहीं निकलता… समय का हिसाब निकलता है। | `COUNT THE TIME` | The scooty at the top, out of time; a clock showing 0 |
| outro | तो तुमने भी 45 बोला था? कमेंट्स में बताओ, और ये उस दोस्त को भेजो जो हर जगह लेट पहुँचता है। | `AND YOU?` `“45?”` | |

**Caption:** चढ़ाई 15 की रफ़्तार से 🛵 उतराई कितनी तेज़ करें कि पूरे सफ़र का औसत 30 हो? 45? कहते हैं आइंस्टीन भी यहाँ चूक गए थे 😮 जवाब 👇 · पहेली #09 · #paheli #einstein #brainteaser #hindiriddles

**Pinned comment:** 🧩 बोनस: अगर चढ़ाई 20 की रफ़्तार से हुई हो, तो उतराई कितनी तेज़ करनी होगी? जवाब कल 👇
**Reply after 24 h:** 60 km/h. The climb takes 3 minutes, which leaves 1 minute for 1 km.

---

# #10 — नाव और पत्थर
**Riddle:** you're in a boat on a small pond, with a heavy stone in the boat. You throw the stone in and it sinks. Does the pond's water level go up, go down, or stay the same?
- **Answer:** down.
- **Trap:** up.
- **Aha:** in the boat, the stone displaces water equal to its **weight**. Sunk, it displaces only its **volume**, and stone is denser than water.
- **Hook fact:** PBS NOVA says Oppenheimer and Gamow answered this wrong.

**Set:** a small village pond at dusk, a wooden boat, a big grey stone, and a level mark on a post in the water (the motif).

| id | Voice | Tag | Drawn |
|---|---|---|---|
| hook | नाव से पत्थर तालाब में फेंका… पानी ऊपर जाएगा, या नीचे? | frame 1: Hindi question | The boat, the stone mid-air, the level post with "?" |
| f1 | एक छोटे तालाब में, तुम नाव पर बैठे हो। | `SMALL POND` | |
| f2 | नाव में एक भारी पत्थर रखा है। | `HEAVY STONE` | The boat sits low |
| f3 | तुम पत्थर उठाकर, तालाब में फेंक देते हो। वो डूबकर तले में बैठ जाता है। | `SPLASH!` | The stone sinks; the boat rises |
| q | तो सवाल ये है, तालाब का पानी ऊपर जाएगा, नीचे जाएगा, या वहीं रहेगा? | `UP? DOWN? SAME?` | Three buttons |
| most | ध्यान से सोचना, ज़्यादातर लोग कहते हैं— ऊपर। पत्थर पानी में गया ना। | `“UP”` | |
| wrong | पर ये ग़लत है। और ये सवाल, ओपेनहाइमर जैसे बड़े वैज्ञानिक से भी ग़लत हुआ था। | `WRONG!` + `EVEN OPPENHEIMER` | A generic scientist silhouette with a lab coat and a "?" (no likeness) |
| cmt + count | (short gate, `cmt` = "बस एक शब्द") | | |
| sol1 | अब देखते हैं। पत्थर नाव में था, तो नाव को उसका पूरा वज़न उठाना पड़ रहा था। | `BOAT CARRIES THE WEIGHT` | Chalkboard: the boat sits low |
| sol2 | इसलिए नाव ज़्यादा दबी थी, और पत्थर के वज़न जितना पानी हटा रही थी। | `PUSHES: WEIGHT` | A big blue water block |
| st1 | पर डूबकर, पत्थर सिर्फ़ अपने साइज़ जितना पानी हटाता है। | `PUSHES: SIZE` | A small water block |
| st2 | और पत्थर पानी से भारी है… तो साइज़ वाला पानी कम। यानी पानी— नीचे जाएगा! | `ANSWER: DOWN` | The big block next to the small one; circled |
| recap | नाव में पत्थर ज़्यादा पानी हटाता है… तालाब में कम। | `IN BOAT > IN POND` | The level mark on the post drops a notch |
| outro | तो तुमने ऊपर बोला था, या नीचे? कमेंट्स में बताओ, और उस दोस्त को भेजो जो साइंस में टॉपर था। | `AND YOU?` `“UP?”` | |

**Caption:** नाव में बैठकर पत्थर तालाब में फेंका 🪨 पानी ऊपर जाएगा या नीचे? ओपेनहाइमर भी इसमें ग़लत निकले थे 😳 कमेंट में एक शब्द: ऊपर / नीचे / वहीं 👇 · पहेली #10 · #paheli #physicsriddle #brainteaser #hindiriddles

**Pinned comment:** 🧩 बोनस: पत्थर की जगह लकड़ी का लट्ठा फेंको (जो तैरता है), तो पानी? जवाब कल 👇
**Reply after 24 h:** it stays the same. A floating log displaces its own weight both in the boat and in the water.

---

# #11 — चाय और दूध
**Riddle:**
- Two identical cups hold equal amounts: one tea, one milk.
- One spoon of milk goes into the tea and is stirred.
- Then one spoon of the mixture goes back into the milk.
- Is there more milk in the tea, or more tea in the milk?

**Answer:** equal. **Trap:** more milk in the tea.
**Aha:**
- Both cups end with the same volume as they started.
- Whatever milk is missing from the milk cup was replaced by exactly that much tea.

**Hook fact:** this is the wine/water problem from 1896, said to be a Lewis Carroll favourite. The hook doesn't need it.

**Set:** a tapri at dawn with two glass cups (cutting chai and milk), a steel spoon (the motif) and steam.

| id | Voice | Tag | Drawn |
|---|---|---|---|
| hook | एक चम्मच दूध चाय में, एक चम्मच वापस… किसमें मिलावट ज़्यादा? | frame 1: Hindi question | Two glasses, a spoon mid-air, "?" between them |
| f1 | दो एक जैसे कप— एक में चाय, एक में दूध। दोनों बराबर भरे। | `TEA · MILK · EQUAL` | |
| f2 | एक चम्मच दूध, चाय वाले कप में डाला, और अच्छे से मिलाया। | `1 SPOON MILK → TEA` | |
| f3 | फिर उसी चाय वाले कप से, एक चम्मच वापस दूध वाले कप में। | `1 SPOON MIX → MILK` | |
| q | तो सवाल ये है, चाय में दूध ज़्यादा है, या दूध में चाय? | `WHICH IS MORE?` | |
| most | ध्यान से सोचना, ज़्यादातर लोग कहते हैं— चाय में दूध ज़्यादा, क्योंकि वापस वाले चम्मच में तो मिक्स था। | `“MORE MILK IN TEA”` | |
| wrong | पर ये ग़लत है। | `WRONG!` | |
| cmt + count | (short gate, "बस एक शब्द") | | |
| sol1 | अब देखते हैं। आख़िर में दोनों कपों में, उतना ही है, जितना शुरू में था। | `SAME LEVEL` | Both glasses at the same line |
| sol2 | मान लो, दूध वाले कप से थोड़ा दूध ग़ायब है। | `MILK MISSING: X` | A gap in the milk glass |
| st1 | तो उसकी जगह किसने भरी? चाय ने। ठीक उतनी ही चाय। | `TEA FILLED IT: X` | Tea fills the gap |
| st2 | और ग़ायब दूध गया कहाँ? चाय वाले कप में। यानी दोनों— बराबर! | `ANSWER: EQUAL` | X = X, circled |
| recap | कितनी भी बार मिलाओ… जितना दूध गया, उतनी ही चाय आई। | `X = X` | The chaiwala pours a perfect cutting chai |
| outro | तो तुम्हारा जवाब क्या था? कमेंट्स में बताओ, और ये अपने चाय वाले ग्रुप में डालो। | `AND YOU?` `“MORE MILK?”` | |

**Caption:** एक चम्मच दूध चाय में, फिर एक चम्मच वापस ☕ चाय में दूध ज़्यादा या दूध में चाय? चाय वाले ग्रुप में भेजो और देखो कौन सही बोलता है 👇 · पहेली #11 · #paheli #chai #brainteaser #hindiriddles

**Pinned comment:** 🧩 बोनस: अगर दूसरी बार चम्मच से पहले ठीक से मिलाया ही ना हो, तब भी बराबर? जवाब कल 👇
**Reply after 24 h:** yes, it's still equal. Stirring doesn't matter; only the equal volumes do.

---

# #12 — चार कार्ड
**Riddle:**
- Each card has a sweet on one side and a colour on the other.
- The rule: if a card has a laddu on one side, the other side is red.
- The visible faces are laddu, samosa, red and green.
- What is the minimum set of cards to flip to check the rule?

**Answer:** laddu and green. **Trap:** laddu and red.
**Aha:** flip only the cards that could *break* the rule. A green card hiding a laddu would break it; a red card can't break it, whatever is behind.
**Hook fact:** in Wason's 1966 experiment, over 90 % of people got it wrong.

**Set:** a halwai's counter with four big cards laid face up (the motif).

| id | Voice | Tag | Drawn |
|---|---|---|---|
| hook | चार कार्ड, एक नियम… कौन-से कार्ड पलटोगे? | frame 1: Hindi question | 4 cards: 🟡laddu, samosa, 🔴, 🟢 |
| f1 | हर कार्ड के एक तरफ़ मिठाई है, और दूसरी तरफ़ एक रंग। | `SWEET / COLOUR` | One card flips to show both sides |
| f2 | नियम है— जिस कार्ड पर लड्डू है, उसकी दूसरी तरफ़ लाल रंग है। | `RULE: LADDU → RED` | The rule on a paper tag |
| f3 | सामने दिख रहे हैं— लड्डू, समोसा, लाल, और हरा। | `LADDU · SAMOSA · RED · GREEN` | |
| q | तो सवाल ये है, नियम चेक करने के लिए, कम से कम कौन-से कार्ड पलटने होंगे? | `WHICH CARDS?` | |
| most | ध्यान से सोचना, ज़्यादातर लोग कहते हैं— लड्डू और लाल। | `“LADDU + RED”` | Both glow |
| wrong | पर ये ग़लत है। एक रिसर्च में, 10 में से 9 से ज़्यादा लोग यहीं ग़लत निकले। | `WRONG!` + `90% FAIL` | |
| cmt + count | (short gate, `cmt` = `अपना आंसर कमेंट्स में लिखो— कौन-से दो कार्ड?`) | | |
| sol1 | अब देखते हैं। लड्डू पलटना ज़रूरी है— पीछे लाल नहीं हुआ, तो नियम टूटा। | `LADDU ✓` | |
| sol2 | समोसा? नियम समोसे के बारे में कुछ कहता ही नहीं। छोड़ दो। | `SAMOSA ✗` | |
| st1 | लाल? पीछे कुछ भी हो, नियम नहीं टूटता। नियम ये नहीं कहता कि लाल सिर्फ़ लड्डू का है। | `RED ✗` | The red card flips to a samosa: "still OK" |
| st2 | पर हरा! उसके पीछे लड्डू निकला, तो नियम टूट गया। तो जवाब— लड्डू और हरा! | `ANSWER: LADDU + GREEN` | The green card flips to a laddu: a red ✗ on the rule |
| recap | जो नियम को सही दिखाए वो नहीं… जो उसे तोड़ सके, वही कार्ड पलटो। | `FLIP WHAT CAN BREAK IT` | |
| outro | तो तुमने भी लाल चुना था? कमेंट्स में बताओ, और उस दोस्त को भेजो जो हर बहस जीतता है। | `AND YOU?` `“RED?”` | |

**Caption:** नियम: जिस कार्ड पर लड्डू, उसके पीछे लाल 🃏 कम से कम कौन-से कार्ड पलटोगे? रिसर्च में 90% लोग फ़ेल हुए 😮 कमेंट में दो कार्ड लिखो 👇 · पहेली #12 · #paheli #logicpuzzle #wason #hindiriddles

**Pinned comment:** 🧩 बोनस: नियम— "जो गाड़ी चला रहा है, उसकी उम्र 18+"। कार्ड: चला रहा है / पैदल / 25 साल / 15 साल। कौन-से पलटोगे? और ये वाला आसान क्यों लगा? 🤔 जवाब कल 👇
**Reply after 24 h:** "चला रहा है" and "15 साल". It's the same logic; our brains are just better at catching rule-breakers.

---

# #13 — धरती पर रस्सी
**Riddle:**
- A rope is tied tight around the Earth's equator (about 40,000 km).
- Add just 1 m and lift the rope evenly all around.
- How big is the gap?

**Answer:** about 16 cm (a cat fits under). **Trap:** thinner than a hair.
**Aha:** circumference = 2πr, so +1 m of circumference adds 1/2π ≈ 0.16 m of radius. The size of the Earth doesn't matter.
**Hook fact:** the puzzle dates from 1702 (William Whiston).

**Set:** space: a cartoon Earth with a golden rope (the motif), then a close-up on the ground with a cat.

| id | Voice | Tag | Drawn |
|---|---|---|---|
| hook | धरती के चारों ओर रस्सी… बस 1 मीटर जोड़ी, तो गैप कितना? | frame 1: Hindi question | The Earth with the rope, "+1 m", "GAP = ??" |
| f1 | मान लो, धरती के चारों ओर, एक रस्सी बिल्कुल टाइट बँधी है। लगभग 40,000 किलोमीटर लंबी। | `40,000 KM ROPE` | |
| f2 | अब उसमें, सिर्फ़ 1 मीटर रस्सी और जोड़ दो। | `+ 1 METRE` | A tiny piece added (zoom in) |
| f3 | और रस्सी को चारों तरफ़ से, बराबर ऊपर उठा दो। | `LIFT IT EVENLY` | |
| q | तो सवाल ये है, रस्सी और ज़मीन के बीच कितना गैप बनेगा? | `GAP = ??` | |
| most | ध्यान से सोचना, ज़्यादातर लोग कहते हैं— बाल जितना भी नहीं। 40,000 किलोमीटर में, 1 मीटर क्या है? | `“THINNER THAN A HAIR”` | |
| wrong | पर ये ग़लत है। | `WRONG!` | |
| cmt + count | (short gate, "बस एक नंबर", in cm) | | |
| sol1 | अब देखते हैं। गोले की परिधि होती है— 2 गुना पाई, गुना त्रिज्या। | `C = 2πr` | Chalkboard |
| sol2 | यानी परिधि 1 मीटर बढ़े, तो त्रिज्या बढ़ेगी— 1 को, 2 पाई से भाग दो। | `GAP = 1 ÷ 2π` | |
| st1 | 1 बटा 6.28— यानी लगभग 16 सेंटीमीटर। | `≈ 16 CM` | |
| st2 | और धरती का साइज़ इसमें आया ही नहीं! इतने गैप में, बिल्ली नीचे से निकल जाए। | `ANSWER: 16 CM` | The cat mascot walks under the rope |
| recap | पूरी धरती पर बस 1 मीटर… और नीचे से बिल्ली निकल गई। | `+1 M = 16 CM` | |
| outro | तो तुमने कितना सोचा था? कमेंट्स में बताओ, और ये उस दोस्त को भेजो जो कहता है, गणित किसी काम का नहीं। | `AND YOU?` `“A HAIR?”` | |

**Caption:** धरती के चारों ओर टाइट रस्सी 🌍 उसमें बस 1 मीटर जोड़ो… गैप कितना बनेगा? बाल जितना? 😏 सेंटीमीटर में लिखो 👇 · पहेली #13 · #paheli #mathriddle #brainteaser #hindiriddles

**Pinned comment:** 🧩 बोनस: यही 1 मीटर रस्सी एक फ़ुटबॉल पर जोड़ो… गैप कितना? जवाब कल 👇
**Reply after 24 h:** the same 16 cm. The gap depends only on the added length, not on the size of the ball.

---

# #14 — तीन पोटली
**Riddle:**
- Three pouches: one holds 2 gold coins, one holds 2 silver, one holds 1 gold and 1 silver.
- Pick a pouch at random and pull out one coin: it's gold.
- What is the chance the other coin in that pouch is gold?

**Answer:** 2/3. **Trap:** 50-50.
**Aha:** count the gold coins, not the pouches. You're holding one of 3 gold coins, and 2 of those 3 have a gold partner.
**Hook fact:** in one study, 35 of 53 students answered ½ and only 3 answered 2/3.

**Set:** a grandmother's old trunk with three red cloth pouches (the motif) and glinting coins.

| id | Voice | Tag | Drawn |
|---|---|---|---|
| hook | पोटली से सोने का सिक्का निकला… दूसरा भी सोने का होने का चांस? | frame 1: Hindi question | The pouch, a gold coin in a hand, "??" |
| f1 | तीन पोटलियाँ। पहली में 2 सोने के सिक्के, दूसरी में 2 चाँदी के, तीसरी में 1 सोना, 1 चाँदी। | `GG · SS · GS` | X-ray view of the three pouches |
| f2 | तुमने बिना देखे, एक पोटली उठाई, और उसमें से एक सिक्का निकाला। | `PICK 1 POUCH, 1 COIN` | |
| f3 | सिक्का निकला— सोने का। | `GOLD!` | |
| q | तो सवाल ये है, उसी पोटली का दूसरा सिक्का भी सोने का होने का, चांस कितना है? | `CHANCE = ??` | |
| most | ध्यान से सोचना, ज़्यादातर लोग कहते हैं— 50-50। या तो सोना-सोना वाली पोटली, या सोना-चाँदी वाली। | `“50-50”` | |
| wrong | पर ये ग़लत है। | `WRONG!` | |
| cmt + count | (short gate) | | |
| sol1 | अब देखते हैं। पोटलियाँ मत गिनो… सोने के सिक्के गिनो। | `COUNT THE COINS` | Chalkboard |
| sol2 | सोने के कुल 3 सिक्के हैं, और तुम्हारे हाथ में, इनमें से कोई भी एक हो सकता है। | `3 GOLD COINS` | G1 G2 (GG pouch), G3 (GS pouch) |
| st1 | इनमें से 2 सिक्के, सोना-सोना वाली पोटली के हैं। सिर्फ़ 1, सोना-चाँदी वाली का। | `2 OF 3` | |
| st2 | यानी 3 में से 2 बार, दूसरा सिक्का भी सोने का— 2/3, यानी लगभग 67%! | `ANSWER: 2/3` | |
| recap | पोटलियाँ दो दिखती हैं… पर मौके, सिक्कों के होते हैं। | `COINS, NOT POUCHES` | |
| outro | तो तुमने भी 50-50 बोला था? कमेंट्स में बताओ, और उस दोस्त को भेजो जो हर बार टॉस हारता है। | `AND YOU?` `“50-50?”` | |

**Caption:** तीन पोटली 💰 सोना-सोना, चाँदी-चाँदी, सोना-चाँदी। एक सिक्का निकला: सोना। दूसरा भी सोना होने का चांस? 50-50 बोलने से पहले पूरा देखो 😏 👇 · पहेली #14 · #paheli #probability #brainteaser #hindiriddles

**Pinned comment:** 🧩 बोनस: अगर पहला सिक्का चाँदी का निकलता, तो दूसरा भी चाँदी होने का चांस? जवाब कल 👇
**Reply after 24 h:** 2/3 again, by the same count with the silver coins.

---

## Sources
- Potato paradox: [Wikipedia](https://en.wikipedia.org/wiki/Potato_paradox), [MathWorld](https://mathworld.wolfram.com/PotatoParadox.html)
- Coin rotation paradox and the 1982 SAT: [Wikipedia](https://en.wikipedia.org/wiki/Coin_rotation_paradox), [Scientific American](https://www.scientificamerican.com/article/the-sat-problem-that-everybody-got-wrong/), [MathWorld](https://mathworld.wolfram.com/CoinParadox.html)
- Einstein and Wertheimer: [fs.blog](https://fs.blog/2014/06/einstein-wertheimer-car-problem/)
- Boat and stone, Oppenheimer and Gamow: [PBS NOVA](https://www.pbs.org/wgbh/nova/lasalle/buoypool02.html)
- Wine/water (tea and milk): [Wikipedia](https://en.wikipedia.org/wiki/Wine/water_mixing_problem), [Plus Magazine](https://plus.maths.org/content/puzzle-page-33)
- Wason selection task: [Wikipedia](https://en.wikipedia.org/wiki/Wason_selection_task)
- String girdling Earth: [Wikipedia](https://en.wikipedia.org/wiki/String_girdling_Earth)
- Bertrand's box: [Wikipedia](https://en.wikipedia.org/wiki/Bertrand%27s_box_paradox)
