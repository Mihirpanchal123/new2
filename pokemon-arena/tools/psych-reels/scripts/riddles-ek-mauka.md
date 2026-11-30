# एक मौका: riddle series (5 reels)

This follows the Playbook §12 output, adapted for riddles. Status: **#01 v2 BUILT** (2026-11-25, 81.6 s, puzzle only); #02–#05 are scripts only (don't build them until the user asks).

## ⚠ User feedback on v1 (2026-11-25): applies to every riddle reel
1. **The voice must TALK TO the viewer and explain clearly.** v1's narrator (mukul_hi_suspense, pace 1.15) "sounded like the guy is reading for himself".
   - Measured on the same line: mukul's pitch range is only 5.7 semitones (flat).
   - aditya_hi_conversational at pace 1.0 has 11.3 semitones (lively) and is now the host voice.
   - Write in host style: "सुनिए", "देखिए", "याद रखिए", numbered rules ("पहला… दूसरा…"), an example for every tricky rule, and questions to the viewer.
2. **No answer in the video.** The reel ends on the question:
   - "वीडियो रोकिए, और सोचिए", then 3·2·1;
   - then "अपना जवाब कमेंट में लिखिए… सही जवाब, अगली वीडियो में";
   - then the end card (जवाब कमेंट में / सही जवाब: अगली वीडियो में / फ़ॉलो करें).

   The obvious wrong plan may still be shown failing: it explains why the puzzle is hard, and it isn't the answer.
   The answer reel is made only when the user asks.
3. The trap → rewind → solution beat map below is **superseded** for #01. Build #02–#05 the same way as #01 v2 when asked: rewrite each script in host style and drop the solution section.

## #01 v2: पुल (BUILT, puzzle only)
**Build:**
- Files: `stories/sriddle1.mjs` + `riddle.mjs`.
- Command: `node make.mjs --reel=riddle1`.
- Output: `videos/psych-reels/reelriddle1-ek-mauka-01-pul.mp4` + `-cover.jpg`. The cover is unchanged (`coverPlain: true` = the hook frame as drawn).
- v1, with the solution, is backed up in the session scratchpad only.

**Script (host voice, aditya_hi_conversational, one take):**
1. चार लोग, एक टूटता पुल… और सिर्फ़ 17 मिनट। क्या आप सबको बचा पाएँगे?
2. रस्सी घिस चुकी है… 17 मिनट बाद, ये पुल टूट जाएगा।
3. अब तीन नियम, ध्यान से सुनिए।
4. पहला— पुल पर एक बार में, सिर्फ़ 2 लोग।
5. दूसरा— टॉर्च सिर्फ़ एक है, और बिना टॉर्च कोई पुल पर नहीं जाएगा।
6. तीसरा— टॉर्च फेंक नहीं सकते। किसी को वापस आकर लानी होगी।
7. अब टाइम देखिए। आप सबसे तेज़ हैं— 1 मिनट।
8. आपका दोस्त— 2 मिनट।
9. मोच वाली बहन— 5 मिनट।
10. और चाचा जी… पूरे 10 मिनट।
11. और याद रखिए— दो लोग साथ चलें, तो धीमे वाले की रफ़्तार से।
12. यानी आप और चाचा जी साथ गए, तो 10 मिनट।
13. अब ज़्यादातर लोग सोचते हैं— सबसे तेज़ आप हैं, तो सबको आप ही छोड़ आइए।
14. पर गिनिए… 10, 11… 16, 17…
15. और दोस्त अभी इसी तरफ़ है!
16. कुल 19 मिनट… पुल तो 17 पर ही टूट गया।
17. तो सवाल ये है… 17 मिनट में, चारों को उस पार कैसे पहुँचाएँगे?
18. वीडियो रोकिए, और सोचिए। *(3·2·1)*
19. अपना जवाब कमेंट में लिखिए… सही जवाब, अगली वीडियो में। *(end card)*

**Build notes:**
- **Counting line:** its word timestamps came back ~1.3 s late, so the line carries `wordTimes`, measured from the loudness envelope. This is a new per-line option in `main.mjs`. Re-measure it if the line is ever revoiced.
- **Lexicon:** gained 11 and 16.

**Caption:**
```
पुल 17 मिनट में टूट जाएगा… और टॉर्च सिर्फ़ एक है। 🔦
4 लोग: 1, 2, 5 और 10 मिनट। सबसे तेज़ वाला सबको छोड़े… तो 19 मिनट लगते हैं।
17 मिनट में चारों को कैसे पार कराएँगे? जवाब कमेंट में 👇 सही जवाब अगली वीडियो में।

एक मौका · पहेली #01
paheli in hindi • दिमागी पहेली • hindi riddle • bridge and torch puzzle • logic puzzle hindi
#paheli #hindiriddles #brainteaser #logicpuzzle #bridgepuzzle
```
**Pinned comment:** 🧩 अपना जवाब यहीं लिखिए: कौन किसके साथ जाएगा, और कुल कितने मिनट? 👇 सही जवाब अगली वीडियो में… फ़ॉलो कर लीजिए ताकि छूटे नहीं।
*(Don't reply with the answer: keep the comments guessing until the answer reel.)*
The puzzles are the five "logic puzzles" from the riddle shortlist: bridge and torch, three switches, two guards, burning ropes, and mislabelled boxes.

---

## Series format (shared by all 5)

**Name: "एक मौका" (One Chance).** Every puzzle gives you exactly one of something:
- one torch;
- one trip downstairs;
- one question;
- one pull of the lever;
- one sweet.

That idea becomes the brand: the badge on every cover and the closing line of every reel.

**Why riddles get this treatment:** a plain logic puzzle is a slideshow. These scripts turn each one into a **short thriller with stakes**, which keeps it in the night-mystery lane of `@unfiltered.80s`. The animation also does the part that text can't: it shows the wrong answer failing, then rewinds.

### Beat map for a riddle reel (about 70–76 s)
| Time | Beat | Job |
|---|---|---|
| 0–3 s | **Hook** | Stakes plus the "only one" rule in one line. Image, text and voice land on frame 1. |
| 3–25 s | **Rules** | Each rule is *drawn* (a what-if demo), then **pinned to a HUD chip** at the top. A viewer must be able to solve the puzzle from the HUD alone. |
| ~25–28 s | **Countdown** | The frame dims. A big amber "3 · 2 · 1", "⏸ रोककर सोचिए", and only ticks on the sound. |
| ~28–45 s | **Trap (re-hook at about 40 %)** | "ज़्यादातर लोग…": the common wrong answer plays out and fails. **Impact 1.** |
| ~45 s | **Rewind** | "रुकिए… रीवाइंड।" A VHS rewind (it suits the 80s handle): the trap shots play backwards and the timer resets. |
| ~46–68 s | **Key insight, then the solution** | One line changes everything. Then the steps, with a HUD timer or counter. **Impact 2** on the payoff. |
| last ~6 s | **Close and question** | Brand line "अगली पहेली में भी… मौका एक ही मिलेगा।", then the end-card question. |

### Recurring elements (the brand signature)
- **First-second sound:** `tick` ×2 then a low `boom`.
- **HUD:** cream rule chips with navy outline in a top band at about 13–20 % height, below the handle. The timer or step chip uses amber, and turns coral only when time runs out.
- **The same countdown card, VHS rewind, closing line and end-card style** in every reel.
- **Aarav plays "आप"** in all five.
- **Pinned comment = "🧩 बोनस लेवल"**, a harder follow-up puzzle. Its answer goes in a reply under the pinned comment **24 h later**, which brings people back to the post.
- **Grade:** night (#01–#04); warm wedding evening (#05, the palate cleanser).
- **Numbers:**
  - subtitles show **digits** (17, 45), because puzzles read faster that way;
  - the voice says them through `lexicon.mjs` (see the end of this file).

### Cover template (thumbnail): the same for all 5
- **Size and source:** 1080×1920. The cover **is frame 1** (`noFadeIn: true`).
- **Series pill:** amber pill "एक मौका · #0N" centred at y ≈ 300.
- **Headline:**
  - 2 lines at y ≈ 380–700;
  - bold Devanagari at 130–150 px, cream with a thick navy outline and a soft shadow;
  - **one keyword in coral**, and the number set large.
- **Key image:** y ≈ 700–1400, with **one** coral element only.
- **Crop and button zones:**
  - keep all text inside **y 240–1680**, so the profile-grid 3:4 crop doesn't cut it;
  - keep it out of the right ~12 % below y ≈ 1100, where the buttons sit.
- **Handle:** `@unfiltered.80s` stays top-left. `main.mjs` draws it.

## 0. Data check
The reel log (§11) is still empty, so nothing here is data-driven.
- This is a **new format** on the channel.
- **Post #01 first**, with its runner-up hook as a Trial Reel.
- Judge the format only after 3 reels (§11 rule).

## Posting order (scored with §2)
| # | Puzzle | Hook ×2 | Share ×2 | Curiosity | Emotion | Visual | Relatable | Total |
|---|---|---|---|---|---|---|---|---|
| 01 | पुल (bridge and torch) | 5 | 4 | 4 | 4 | 5 | 3 | **34** |
| 02 | तीन स्विच (switches) | 4 | 4 | 4 | 4 | 4 | 4 | **32** |
| 03 | दो पहरेदार (guards) | 4 | 4 | 3 | 3 | 4 | 2 | **28** |
| 04 | दो रस्सियाँ (ropes) | 4 | 3 | 4 | 3 | 5 | 2 | **28** |
| 05 | मिठाई के डिब्बे (boxes) | 3 | 4 | 3 | 2 | 4 | 5 | **28** |

- **#01 leads** because of the counter-intuitive number (most people say 19) and the most cinematic stakes.
- **#05 goes last** as a lighter break. It also lands in wedding season.

---

# #01 — पुल (17 मिनट)

## A. Concept
**Premise:** पुल 17 मिनट में टूटेगा, सबसे धीमा आदमी 10 मिनट लेता है… फिर भी चारों बचते हैं।
- A night trek with four people and a fraying rope bridge over a gorge.
- **Rules:** at most 2 people on the bridge, 1 torch, and the torch must be carried back.
- **Times:** you 1, your friend 2, your sister 5 (sprained ankle), Chacha ji 10.
- **Answer:** 17 minutes.
  - You and your friend cross: 2.
  - You come back: 3.
  - Chacha ji and your sister cross together: 13.
  - Your friend comes back: 15.
  - You and your friend cross: 17.
- **Trap:** the fastest person escorts everyone, which takes 19.
- **Motif:** the fraying rope, which drops one strand every minute.
- **Length:** about 172 words, about 76 s including the countdown and the end card.

## B. Hooks
| # | Pattern | Voiceover | First frame | On-screen | ~s |
|---|---|---|---|---|---|
| **1 ✅** | Countdown / stakes | पुल 17 मिनट में टूट जाएगा… और टॉर्च सिर्फ़ एक है। | The rope bridge vanishing into the dark, one torch beam, the fraying rope in the foreground, a red 17:00 | 4 लोग · 1 टॉर्च · 17 मिनट | 2.8 |
| 2 (Trial) | Wrong count | ज़्यादातर लोग यहाँ 19 मिनट बोलते हैं… और पुल 17 पर टूट जाता है। | The bridge snapping mid-air, "19 ✗" | 19 बोला? पुल गया। | 3.4 |
| 3 | Impossible fact | सबसे धीमा आदमी 10 मिनट लेता है… फिर भी चारों 17 में पार। | Chacha ji's heavy "10" badge against the timer "17" | 10 + … = 17? | 3.0 |
| 4 | Stakes for आप | इकलौती टॉर्च आपके हाथ में है… और तीन लोग आपको देख रहे हैं। | POV: the torch in your hand, three faces lit | इकलौती टॉर्च | 3.2 |
| 5 | Broken rule | पुल पर दो से ज़्यादा लोग गए… तो पुल वहीं गया। | Three ghost figures on the bridge, planks cracking | सिर्फ़ 2 लोग | 2.8 |

**Why hook 1:** four numbers and one torch are clear at a glance, and "17" against "10" opens the question. **Trial:** hook 2, which challenges the viewer's ego.

## C. Script (`LINES`)
| id | voice | text | gap | visual (what is drawn, camera) | sfx |
|---|---|---|---|---|---|
| hook | nar | पुल 17 मिनट में टूट जाएगा… और टॉर्च सिर्फ़ एक है। **[HOOK]** | 0.4 | **COVER FRAME:** low angle from the cliff edge. The rope bridge disappears into the dark; one warm torch beam. Foreground macro of the main rope fraying, one coral strand. The timer chip "17:00" pulses. | tick ×2 + boom, creak, wind |
| rope | nar | रस्सी घिस रही है। हर मिनट, एक धागा टूटता है। **[PLANT: motif]** | 0.3 | Macro push-in: one strand snaps with a puff of fibres. The timer chip flies up into the HUD. | crack (small) |
| rule1 | nar | पुल पर एक बार में, सिर्फ़ 2 लोग। | 0.25 | Wide: three dotted "what-if" figures step on, the planks bow, red ✗. The chip "👥 2" stamps into the HUD. | creak, slap |
| rule2 | nar | बिना टॉर्च, टूटे तख़्तों पर एक कदम नहीं। | 0.25 | The torch beam sweeps the bridge: three planks missing, a black drop to white water. Chip "🔦 1". | tap, whoosh |
| rule3 | nar | टॉर्च फेंक नहीं सकते, कोई लौटकर लाएगा। | 0.3 | What-if (desaturated): the torch thrown across falls short into the gorge, ✗. Chip "↩ टॉर्च". | whoosh, splash (far) |
| who1 | nar | आप 1 मिनट लेते हैं। दोस्त, 2। | 0.2 | Pan along the group: Aarav (badge **1**, teal) and the friend (maroon hoodie, glasses, badge **2**). The badges pop in with a bounce. | pop, pop |
| who2 | nar | मोच वाली बहन, 5। और चाचा जी… 10। | 0.3 | Close-up of the sister's bandaged ankle and yellow raincoat, badge **5**. Chacha ji (grey shawl, monkey cap, walking stick) gets badge **10**, which lands heavy with a squash. | pop, thud (soft) |
| pair | nar | दो लोग साथ चलें, तो धीमे वाले की रफ़्तार से। | 0.4 | Comic beat: Aarav sprints beside Chacha ji and gets pulled back to tiny shuffling steps. Both now carry "10". | steps (slow) |
| ask | nar | 17 मिनट। चारों को उस पार पहुँचाइए। | **3.0** | **COUNTDOWN:** the frame dims and freezes; a big amber "3 · 2 · 1" and "⏸ रोककर सोचिए". Only the rope strands twitch. | tick ×3, nothing else |
| trap0 | nar | ज़्यादातर लोग यहीं फँसते हैं। **[RE-HOOK, about 44 %]** | 0.25 | Snap back to colour; a red stamp "ज़्यादातर लोग". The timer starts: 00:00. | hit |
| trap1 | nar | सबसे तेज़ आप हैं, तो सबको आप ही ले जाइए। | 0.25 | Plan arrows draw on: Aarav shuttling back and forth (dotted path). | swish |
| trap2 | nar | चाचा जी के साथ 10। लौटने में 1। | 0.2 | Fast time-lapse crossing. The timer goes 00:00 → 10:00 → 11:00, and a strand pings every minute. | crack (quiet, repeated), steps |
| trap3 | nar | बहन के साथ 5। लौटने में फिर 1। | 0.25 | The timer goes 11 → 16 → 17 and turns coral. | crack ×n |
| trap4 | nar | 17 हो गए… और दोस्त अभी इसी तरफ़ है। | 0.7 | Aarav and the friend put a foot on the first plank. The last strand frays. Slow push-in; everything goes quiet. | silence |
| snap | nar | 19 चाहिए थे। **[IMPACT 1]** | 0.5 | **SNAP:** the rope breaks and the bridge whips away into the dark. The two jump back onto the rock, safe but stranded. Coral flash; the timer reads "19:00 ✗". | impact, crack, boom (far) |
| rewind | nar | रुकिए… रीवाइंड। | 0.4 | **VHS REWIND:** scanlines and "◀◀ रीवाइंड". The trap shots play backwards, the bridge puts itself back together and the timer returns to 17:00. | glitch, whoosh |
| key | nar | चाल ये है— दोनों सबसे धीमे, एक साथ जाएँ। **[KEY]** | 0.4 | Badges 5 and 10 slide together and lock with a clink. Amber glow; "5 + 10 = **10**". | metal (light), chime |
| s12 | nar | पहले आप और दोस्त— 2। आप लौटे— 3। | 0.2 | Crossing and return. The step tracker goes 1/5 → 2/5 and the timer 02:00 → 03:00. | steps, crack |
| s3 | nar | अब चाचा जी और बहन, साथ में— 13। | 0.25 | The slow pair crosses with the torch. She leans on him, he leans on his stick (a warm beat). Timer 13:00; tracker 3/5. | steps (slow), crack ×n |
| s4 | nar | दोस्त टॉर्च लेकर लौटता है— 15। | 0.2 | The friend jogs back. Timer 15:00; tracker 4/5. Only two strands are left, both coral. | run, crack |
| s5 | nar | आख़िर में, आप दोनों साथ… | 0.6 | Tracking shot beside Aarav and the friend on the bridge; boards creak; the timer reaches 16:50. Slow push-in; the sound thins out. | heartbeat, creak |
| land | nar | 17। आख़िरी कदम उतरा… और पुल टूट गया। **[PAYOFF, IMPACT 2]** | 0.5 | Their feet hit rock, and behind them the rope snaps and the bridge falls away. All four stand safe in the torch circle. "17:00 ✓" in teal. | impact, crack, boom (far), wind |
| close | nar | अगली पहेली में भी… मौका एक ही मिलेगा। **[BRAND CLOSE]** | 0.3 | The torch clicks off. The badge "एक मौका · #01" glows in the dark. | tap, drone |
| endq | — | *(text)* आपका पहला जवाब क्या था? / 17 या 19? 👇 | 3.0 s | End card over the dark gorge | pop |

**About 172 words, about 76 s.**
- The trap re-hook lands at about 44 %.
- Impact 1 comes at about 70 %, the payoff at about 90 %.
- Two snap zooms. Silence before both impacts.

## F. Packaging
**Covers:**
1. ✅ 4 लोग · 1 टॉर्च · **17 मिनट**
2. 19 बोला? **पुल गया।**
3. **चारों** को बचा पाओगे?

**Cover image:** the hook frame: the bridge into darkness, the torch beam, the fraying rope with one coral strand, and the badges 1 / 2 / 5 / 10 over the silhouettes.

**Caption**
```
पुल 17 मिनट में टूट जाएगा… और टॉर्च सिर्फ़ एक है। 🔦
4 लोग: 1, 2, 5 और 10 मिनट। ज़्यादातर लोग यहाँ 19 बोलते हैं…
आपका पहला जवाब क्या था, 17 या 19? 👇

एक मौका · पहेली #01
paheli in hindi • दिमागी पहेली • riddle with answer • bridge and torch puzzle • logic puzzle hindi
#paheli #hindiriddles #brainteaser #logicpuzzle #bridgepuzzle
```
**Pinned comment:** 🧩 बोनस लेवल: अब समय हैं 1, 4, 5 और 10 मिनट। चारों को सबसे जल्दी कितने मिनट में पार कराओगे? क्या वही चाल चलेगी? 🤔 जवाब कल इसी कमेंट के नीचे।

**Reply after 24 h:** 21 मिनट, और इस बार वो चाल *नहीं* चलती!
- सबसे तेज़ सबको छोड़े: 1+4 (4), 1 लौटे (5), 1+5 (10), 1 लौटे (11), 1+10 (**21**)।
- धीमों को साथ भेजो: 1+4, 1 लौटे, 5+10, 4 लौटे, 1+4 = **23**।
- *(Check: pairing the slowest two wins only when 2 × the second-fastest time is less than fastest + second-slowest. For 1, 2, 5, 10: 4 < 6, so the trick wins. For 1, 4, 5, 10: 8 > 6, so it loses.)*

---

# #02 — तीन स्विच (नीचे सिर्फ़ एक बार)

## A. Concept
**Premise:** आप तहख़ाने में सिर्फ़ एक बार उतरते हैं… और तीनों स्विच का सच जान लेते हैं।
- **Setting:** midnight in an old house. Papa calls: "tape the basement bulb's switch".
- **The puzzle:** three bakelite switches upstairs. The basement door is shut, so nothing is visible from above. You only dare to go down **once**.
- **Answer:**
  - switch 1 on for 10 minutes, then off; switch 2 on; go down;
  - **lit = 2, off but warm = 1, off and cold = 3**.
- **Trap:** flip one switch and run down: you find a 50/50, and you'd have to go down again.
- **The LED nitpick is handled in the narration:** "पुराना पीला बल्ब".
- **Sting:** after you're done, the basement bulb switches on by itself. It's an optional horror wink; the puzzle is already solved.
- **Motif:** the bulb.
- **Length:** about 167 words, about 74 s.

## B. Hooks
| # | Pattern | Voiceover | First frame | On-screen | ~s |
|---|---|---|---|---|---|
| **1 ✅** | Stakes for आप | 3 स्विच, एक बल्ब… और तहख़ाने में आप सिर्फ़ एक बार जा सकते हैं। | Split composition: a finger over three switches; below, dark stairs and a dead bulb | 3 स्विच · 1 बल्ब · नीचे सिर्फ़ 1 बार | 3.2 |
| 2 (Trial) | Broken rule | तहख़ाने में दूसरी बार मत जाना… पर स्विच तीन हैं, और बल्ब एक। | The basement door ajar, a coral sliver of light | दूसरी बार मत जाना | 3.4 |
| 3 | Interrupted normal | पापा ने बस इतना कहा था— तहख़ाने वाले स्विच पर टेप लगा देना। | The phone glowing "पापा" in a dark hallway | "बस टेप लगा देना" | 3.2 |
| 4 | Impossible fact | आप तहख़ाने में एक बार उतरते हैं… और तीनों स्विच का सच जान लेते हैं। | A POV down the stairs, three numbers floating | 1 बार = 3 जवाब? | 3.4 |
| 5 | Start from the end | बल्ब बंद था… पर छूने पर गरम। बस यही सुराग़ था। | Macro: a hand near the dark bulb, heat shimmer | बंद… पर गरम? | 2.8 |

**Why hook 1:** all three rules are in the hook, and "only once" carries the channel's dread. **Trial:** hook 2.

## C. Script (`LINES`)
| id | voice | text | gap | visual | sfx |
|---|---|---|---|---|---|
| hook | nar | 3 स्विच, एक बल्ब… और तहख़ाने में आप सिर्फ़ एक बार जा सकते हैं। **[HOOK]** | 0.4 | **COVER FRAME:** vertical split. Top: Aarav's finger hovers over three old black switches marked 1 2 3. Bottom: steep dark stairs, a dead filament bulb on a wire, and a thin coral line of light under the basement door. | tick ×2 + boom, hum (low) |
| call | nar | आधी रात। पापा का फ़ोन— | 0.2 | A phone buzzes on a side table: "पापा". The tube light flickers. | vibrate |
| papa | papa | तहख़ाने के बल्ब वाले स्विच पर, टेप लगा दो। | 0.3 | Aarav holds the phone, a roll of tape in his other hand. | — |
| board | nar | बोर्ड पर 3 पुराने स्विच। तीनों बंद। | 0.25 | Push-in on the bakelite switchboard: three switches, all down; chips 1 / 2 / 3 appear. | tap |
| one | nar | इनमें से एक, नीचे का बल्ब जलाता है। | 0.25 | X-ray wipe: three wires run from the board down the wall and tangle into one knot before the bulb, so you can't tell which. | swish |
| door | nar | दरवाज़ा बंद है, ऊपर से कुछ नहीं दिखता। | 0.25 | The basement door, no light at the gap. Aarav peers through the keyhole: black. | creak (small) |
| once | nar | और नीचे… आप बस एक बार जाने की हिम्मत रखते हैं। **[PLANT: dread]** | 0.4 | Low angle up the stairs at Aarav, who swallows. Below him, dark. HUD chip "नीचे: 1 बार". A drip echoes from below. | tap (low, echo), drone |
| rule | nar | स्विच, जितनी बार चाहें दबाइए। | 0.3 | Quick gag: Aarav flicks switches up and down; chip "स्विच: ∞". | tap ×4 |
| ask | nar | कौन-सा स्विच है? कैसे पता करेंगे? | **3.0** | **COUNTDOWN** (template) | tick ×3 |
| trap0 | nar | ज़्यादातर लोग, एक स्विच ऑन करके नीचे भागते हैं। **[RE-HOOK]** | 0.25 | Switch 1 goes up; POV running down the stairs. | run, door |
| trap1 | nar | बल्ब बंद मिला। तो 2… या 3? | 0.3 | The basement bulb is dark. Two chips "2?" and "3?" flip like a coin toss. | pop ×2 |
| trap2 | nar | पता करने के लिए, फिर ऊपर-नीचे करना होगा… | 0.6 | Aarav looks back up the stairs. Behind him in the dark, something creaks, and the stair door starts to swing. | creak, then silence |
| trap3 | nar | और दूसरी बार… नहीं। **[IMPACT 1]** | 0.4 | **SNAP** zoom on Aarav's face, lit only by his phone. The door slams; coral flash. | impact, thud |
| rewind | nar | रुकिए… रीवाइंड। | 0.4 | VHS rewind | glitch, whoosh |
| key | nar | पुराना पीला बल्ब… सिर्फ़ रोशनी नहीं देता, गरम भी होता है। **[KEY]** | 0.4 | Macro on a glowing filament: heat shimmer rises and a thermometer icon fills amber. | hum, chime |
| s1 | nar | स्विच 1 ऑन कीजिए। 10 मिनट रुकिए। | 0.2 | Switch 1 goes up. A clock-face wipe spins through 10 minutes while Aarav taps his foot. | tap, tick (fast) |
| s2 | nar | फिर 1 बंद… और 2 ऑन। | 0.25 | Two flicks in close-up. | tap, tap |
| s3 | nar | अब नीचे जाइए। सिर्फ़ एक बार। | 0.3 | POV down the stairs; the door creaks open. | steps, creak |
| b1 | nar | बल्ब जल रहा है? तो 2। | 0.2 | **3-panel split.** Panel A: lit bulb → "2". | pop |
| b2 | nar | बंद है, पर छूने पर गरम? तो 1। | 0.2 | Panel B: a hand near the dark bulb, heat shimmer → "1". | pop |
| b3 | nar | बंद और ठंडा? तो 3। | 0.4 | Panel C: the dark bulb with a frosty blue tint → "3". | pop |
| result | nar | आपने छुआ… बल्ब बंद था, पर गरम। यानी, स्विच 1। **[PAYOFF]** | 0.3 | The panels collapse to B. Aarav snatches his finger back (hot!). Cut upstairs: tape slapped onto switch 1. | slap, chime |
| sting | nar | तभी… नीचे का बल्ब, अपने आप जल उठा। **[STING, IMPACT 2]** | 0.6 | All three switches are down and switch 1 is taped. A warm line of light blooms under the basement door. Hold. | hum swells, impact (soft) |
| close | nar | अगली पहेली में भी… मौका एक ही मिलेगा। | 0.3 | The light under the door goes out. Badge "एक मौका · #02". | drone |
| endq | — | *(text)* रीवाइंड से पहले सुलझा ली? / 1 = हाँ · 2 = नहीं | 3.0 s | End card | pop |

**About 167 words, about 74 s.** The trap starts at about 41 %. The sting line is optional; cut it if a test viewer finds it confusing.

## F. Packaging
**Covers:**
1. ✅ 3 स्विच · 1 बल्ब · **नीचे सिर्फ़ 1 बार**
2. कौन-सा **स्विच?**
3. तहख़ाने में **दूसरी बार** नहीं

**Cover image:** the hook frame: the switches on top and the dark stairs below, with the coral sliver under the door.

**Caption**
```
3 स्विच, 1 बल्ब… और तहख़ाने में आप सिर्फ़ एक बार जा सकते हैं। 💡
ज़्यादातर लोग यहीं ग़लती करते हैं… और फिर नीचे कुछ और भी था।
रीवाइंड से पहले सुलझा ली? 1 = हाँ, 2 = नहीं 👇

एक मौका · पहेली #02
paheli in hindi • दिमागी पहेली • light bulb switch riddle • riddle with answer • horror puzzle
#paheli #hindiriddles #brainteaser #logicpuzzle #riddles
```
**Pinned comment:** 🧩 बोनस लेवल: अब स्विच 4 हैं, बल्ब वही एक, और नीचे फिर सिर्फ़ एक बार। अब कैसे पहचानोगे? 💡 जवाब कल इसी कमेंट के नीचे।

**Reply after 24 h:**
- **Steps:** 1 और 2 ऑन करो, 10 मिनट रुको। फिर 2 बंद, 3 ऑन, और **तुरंत** नीचे।
- **Reading the bulb:**
  - जला और बहुत गरम = 1
  - जला पर हल्का गरम = 3
  - बंद पर गरम = 2
  - बंद और ठंडा = 4

---

# #03 — दो पहरेदार (एक सवाल)

## A. Concept
**Premise:** एक सवाल… और झूठा भी आपको सही रास्ता बता देगा।
- **Setting:** an old haveli at night with two carved doors. One leads out; the other goes down into an old **बावड़ी** (stepwell) "जहाँ से कोई नहीं लौटा". Each door has a guard. The guards are identical twins: one always tells the truth, the other always lies.
- **Rule:** one question, to one guard.
- **Answer:** ask either guard "दूसरा पहरेदार बाहर का रास्ता कौन-सा बताएगा?" and take the **other** door. Both guards point to the wrong door.
- **Trap:** ask directly; he says "दायाँ"; it's the stepwell.
- **Payoff line:** the answer was "दायाँ" both times, but now it means the opposite.
- **Motif:** the twin lanterns.
- **Length:** about 168 words, about 75 s.
- **Ground truth for animation continuity:** from Aarav's side, **LEFT (बायाँ) = the way out** and **RIGHT (दायाँ) = the stepwell**.

## B. Hooks
| # | Pattern | Voiceover | First frame | On-screen | ~s |
|---|---|---|---|---|---|
| **1 ✅** | Numbered rule / stakes | दो जुड़वाँ पहरेदार। एक हमेशा झूठ बोलता है… और सवाल सिर्फ़ एक। | Symmetrical: twin guards with lanterns in front of two carved doors, faces half in shadow, a coral "?" between them | एक झूठा · एक सवाल | 3.0 |
| 2 (Trial) | Impossible fact | एक सवाल… और झूठा भी आपको सही रास्ता बता देगा। | The liar's mouth in lantern light | झूठा भी सच बताएगा? | 2.8 |
| 3 | Stakes for आप | एक दरवाज़ा बाहर जाता है… दूसरा उस बावड़ी में, जहाँ से कोई नहीं लौटा। | Stone steps into black water | कोई नहीं लौटा | 3.4 |
| 4 | Broken rule | इस हवेली का नियम है— सवाल एक, और पहरेदार दो। | The rule carved into a wall | सवाल सिर्फ़ एक | 2.6 |
| 5 | Start from the end | उसने कहा 'दायाँ'… और मैं बाईं तरफ़ मुड़ गया। यही सही था। | Aarav walking away from a guard's pointing hand | उसने कहा 'दायाँ' | 3.0 |

**Why hook 1:** the whole puzzle is in 11 words, and the twin image is striking. **Trial:** hook 2, a contradiction that people argue about.

## C. Script (`LINES`)
| id | voice | text | gap | visual | sfx |
|---|---|---|---|---|---|
| hook | nar | दो जुड़वाँ पहरेदार। एक हमेशा झूठ बोलता है… और सवाल सिर्फ़ एक। **[HOOK]** | 0.4 | **COVER FRAME:** symmetrical shot of the twin guards (turban, moustache, long coat, lantern) in front of two carved doors, faces half in shadow. A coral "?" floats between them. | tick ×2 + boom, lantern creak |
| place | nar | पुरानी हवेली में दो दरवाज़े। एक बाहर जाता है। | 0.25 | Wide courtyard, moonlight through the jaali. A teal "बाहर" icon floats over **both** doors, then fades (you don't know which). | crickets |
| baoli | nar | दूसरा, पुरानी बावड़ी में… जहाँ से कोई नहीं लौटा। | 0.4 | Quick insert: stone steps going down into black water; a slow ripple. | drone, splash (soft, far) |
| guards | nar | दोनों पर एक-एक पहरेदार। हूबहू एक जैसे। | 0.25 | Match cut from face to face: identical. Their lanterns swing in sync. | creak |
| truth | nar | एक हमेशा सच बोलता है। दूसरा, हमेशा झूठ। | 0.25 | Tokens hover over their heads: ✓ (teal) and ✗ (coral)… | chime |
| shuffle | nar | कौन, कौन है… आप नहीं जानते। | 0.25 | …then the tokens shuffle like a cup game and vanish. | swish ×3 |
| rule | nar | और सवाल सिर्फ़ एक, किसी एक से। | 0.3 | HUD chip "सवाल: 1". | slap |
| ask | nar | आप क्या पूछेंगे? | **3.0** | **COUNTDOWN** | tick ×3 |
| trap0 | nar | ज़्यादातर लोग सीधा पूछते हैं— बाहर का रास्ता कौन-सा है? **[RE-HOOK]** | 0.3 | Over the shoulder: Aarav asks the left guard. | — |
| g1 | guard | दायाँ। | 0.3 | The guard's lantern-lit face, unblinking. | — |
| trap1 | nar | पर अगर ये झूठा निकला…? | 0.5 | Aarav walks to the right door; push-in. | steps |
| trap2 | nar | दरवाज़ा खुला… और सीढ़ियाँ, नीचे अँधेरे में। **[IMPACT 1]** | 0.4 | The door swings open on stepwell steps going down into black water. **SNAP**; coral flash. Aarav teeters on the top step. | door, impact, splash |
| rewind | nar | रुकिए… रीवाइंड। | 0.4 | VHS rewind | glitch, whoosh |
| key | nar | सवाल ऐसा हो, कि दोनों का जवाब एक ही आए। **[KEY]** | 0.3 | Speech bubbles from both guards slide together into one. | chime |
| q | nar | किसी से भी पूछिए— दूसरा पहरेदार, बाहर का रास्ता कौन-सा बताएगा? | 0.3 | Aarav asks. The guard's eyes slide toward his twin. | — |
| g2 | guard | वो कहेगा… दायाँ। | 0.4 | The same face and lantern. | — |
| why1 | nar | अगर ये सच्चा है, तो झूठे का झूठ, ईमानदारी से बता देगा। | 0.25 | **Split screen, left:** the liar's bubble "दायाँ" passes through the honest guard unchanged and comes out "दायाँ". | swish |
| why2 | nar | अगर ये झूठा है, तो सच्चे का सच, उल्टा कर देगा। | 0.25 | **Split screen, right:** the honest bubble "बायाँ" passes through the liar, who flips it like a mirror, and comes out "दायाँ". | swish, glitch (small) |
| why3 | nar | दोनों हालात में… जवाब ग़लत दरवाज़ा। | 0.3 | Both panels' arrows point to the right door; red ✗ stamps. | slap |
| take | nar | तो जो दरवाज़ा बताए, उसका उल्टा चुनिए। | 0.3 | Aarav turns to the left door. | steps |
| out | nar | आप बाईं ओर चलते हैं… और बाहर, खुली हवा। **[PAYOFF, IMPACT 2]** | 0.4 | The door opens onto moonlit fields with wind in the grass. Teal light floods in; ✓. | door, impact (soft), wind, crickets |
| callback | nar | जवाब वही 'दायाँ' था… बस मतलब उल्टा हो गया। | 0.3 | Behind Aarav, both guards turn their heads at the same moment (a creepy wink). | creak |
| close | nar | अगली पहेली में भी… मौका एक ही मिलेगा। | 0.3 | Both lanterns go out together. Badge "एक मौका · #03". | drone |
| endq | — | *(text)* आप क्या पूछते? / अपना सवाल कमेंट में 👇 | 3.0 s | End card | pop |

**About 168 words, about 75 s.** The trap starts at about 40 %. The callback line closes the loop on the trap's "दायाँ".

## F. Packaging
**Covers:**
1. ✅ एक **झूठा** · एक सवाल
2. कौन-सा **दरवाज़ा?**
3. **झूठा** भी सच बताएगा?

**Cover image:** the hook frame: the twin guards and two doors, with the coral "?".

**Caption**
```
दो जुड़वाँ पहरेदार। एक हमेशा झूठ बोलता है… और सवाल सिर्फ़ एक। 🏮
एक दरवाज़ा बाहर जाता है, दूसरा पुरानी बावड़ी में।
आप क्या पूछते? अपना सवाल कमेंट में लिखिए 👇

एक मौका · पहेली #03
paheli in hindi • दिमागी पहेली • two guards riddle • liar truth teller puzzle • riddle with answer
#paheli #hindiriddles #brainteaser #logicpuzzle #riddles
```
**Pinned comment:** 🧩 बोनस लेवल: एक और सवाल भी काम करता है… और उसमें दूसरे पहरेदार का ज़िक्र तक नहीं। ढूँढ पाओगे? 🏮 जवाब कल इसी कमेंट के नीचे।

**Reply after 24 h:** बाएँ दरवाज़े की तरफ़ इशारा करके पूछो: "अगर मैं आपसे पूछूँ कि ये दरवाज़ा बाहर जाता है, तो क्या आप 'हाँ' कहेंगे?" दोनों पहरेदार 'हाँ' तभी कहेंगे, जब ये सच में बाहर जाता हो। *(The liar lies about his own lie, so the two cancel out.)*

---

# #04 — दो रस्सियाँ (ठीक 45 मिनट)

## A. Concept
**Premise:** ना घड़ी, ना फ़ोन… सिर्फ़ दो रस्सियों से ठीक 45 मिनट।
- **Setting:** the last level of an old-jail-themed escape room. Your phone is in a locker outside.
- **The condition:** pull the lever at exactly 45 minutes; too early or too late, the door stays shut until morning.
- **What you have:** two ropes. Each burns for 1 hour, but **unevenly**.
- **Answer:**
  - light rope A at both ends and rope B at one end;
  - when A finishes (30 min), light B's other end;
  - B finishes 15 minutes later, at 45.
- **Trap:** fold a rope in half to find "30 minutes". The thin half burns out in 12, and the lever is pulled far too early.
- **A ghost clock "असली समय"** in the corner shows the viewer the real time during the trap.
- **Motif:** the lever.
- **Length:** about 170 words, about 75 s.

## B. Hooks
| # | Pattern | Voiceover | First frame | On-screen | ~s |
|---|---|---|---|---|---|
| **1 ✅** | Impossible task | ना घड़ी, ना फ़ोन… बस दो रस्सियाँ। और ठीक 45 मिनट नापने हैं। | Aarav's face lit by a match flare, two ropes hanging in front, "45:00" scratched in coral on the stone behind | बिना घड़ी… ठीक 45 मिनट? | 3.4 |
| 2 (Trial) | Wrong count | रस्सी एक घंटे की है… पर आधी रस्सी, 12 मिनट में जल गई। | The flame racing along the rope, ghost clock 12:00 | आधी रस्सी = 12 मिनट?! | 3.2 |
| 3 | Stakes for आप | लीवर एक मिनट भी पहले खींचा… तो दरवाज़ा सुबह तक बंद। | A hand on the lever, red lights | पहले खींचा = सुबह तक बंद | 2.8 |
| 4 | Countdown | 45 मिनट… ना एक कम, ना एक ज़्यादा। और घड़ी कोई नहीं। | "45:00" scratched on the wall | ना एक कम, ना एक ज़्यादा | 3.2 |
| 5 | Evidence | दो रस्सियाँ, एक माचिस… और दीवार पर खुरचा हुआ— 45। | Top-down: the table, ropes, matchbox | 2 रस्सियाँ · 1 माचिस | 2.9 |

**Why hook 1:** the challenge sounds impossible, and the match flare is a strong first frame. **Trial:** hook 2.

## C. Script (`LINES`)
| id | voice | text | gap | visual | sfx |
|---|---|---|---|---|---|
| hook | nar | ना घड़ी, ना फ़ोन… बस दो रस्सियाँ। और ठीक 45 मिनट नापने हैं। **[HOOK]** | 0.4 | **COVER FRAME:** Aarav's face lit by a match flare; two ropes hang in front of him. Behind him, an iron lever and "45:00" scratched into the stone in coral. | tick ×2 + boom, match strike |
| room | nar | एस्केप रूम का आख़िरी लेवल। | 0.2 | Wide: a room themed as an old jail. Aarav drops his phone into a locker outside, and the iron door clangs shut. | metal, lock |
| rule0 | nar | शर्त— लीवर ठीक 45 मिनट पर। पहले या बाद में… तो दरवाज़ा सुबह तक बंद। | 0.3 | A plaque on the wall glows. Close-up on the lever; chip "लीवर: 1 बार". | clank |
| table | nar | मेज़ पर दो रस्सियाँ, और एक माचिस। | 0.25 | Top-down: rope A (teal-dyed), rope B (amber-dyed), a matchbox. | pop |
| r1 | nar | हर रस्सी, पूरी जलने में 1 घंटा लेती है। | 0.25 | Chip "🔥 = 60 मिनट". | tap |
| r2 | nar | पर बराबर नहीं जलती। कहीं तेज़, कहीं धीमी। | 0.25 | Demo rope: the flame races through a thin stretch and crawls through a thick knotted stretch. | whoosh, fire crackle |
| r3 | nar | आधी रस्सी जली, तो आधा घंटा हुआ… ये ज़रूरी नहीं। | 0.4 | A half-way mark labelled "30?", crossed out. | slap |
| ask | nar | 45 मिनट कैसे नापेंगे? | **3.0** | **COUNTDOWN** | tick ×3 |
| trap0 | nar | ज़्यादातर लोग, रस्सी बीच से मोड़कर निशान लगाते हैं। **[RE-HOOK]** | 0.25 | Aarav folds rope A, marks the middle with charcoal and lights one end. | fire crackle |
| trap1 | nar | पर ये हिस्सा तेज़ निकला। आधी रस्सी, 12 मिनट में ख़त्म। | 0.3 | The flame sprints to the mark. The corner ghost clock "असली समय" reads 12:00. | whoosh |
| trap2 | nar | आपने लीवर खींचा… बहुत जल्दी। **[IMPACT 1]** | 0.5 | The lever is yanked: red light, bolts slam, the bulb dies. **SNAP.** | clank, impact, lock |
| rewind | nar | रुकिए… रीवाइंड। | 0.4 | VHS rewind | glitch, whoosh |
| key | nar | रस्सी को दोनों सिरों से जलाओ… तो ठीक आधे घंटे में ख़त्म। **[KEY]** | 0.25 | Two flames start from both ends, moving at different speeds. | fire crackle |
| key2 | nar | लपटें कहीं भी मिलें, समय हमेशा 30 मिनट। | 0.4 | They meet **off-centre**: "30:00 ✓". A quick replay with a different meeting point still shows 30:00. | chime |
| s1 | nar | पहली रस्सी, दोनों सिरों से। दूसरी, सिर्फ़ एक सिरे से। एक साथ। | 0.25 | Three flames lit at once. HUD timer 00:00. | match strike ×3 |
| s2 | nar | पहली ख़त्म हुई… यानी 30 मिनट। | 0.25 | Rope A's two flames meet in a puff of smoke. HUD 30:00. | whoosh (small), pop |
| s3 | nar | दूसरी में, अब आधा घंटा बचा है। | 0.2 | What's left of rope B glows: "30 मिनट बाक़ी". | hum |
| s4 | nar | उसी पल, उसका दूसरा सिरा भी जला दो। | 0.25 | A match touches rope B's other end; a second flame. | match strike |
| s5 | nar | आधा घंटा, दोनों सिरों से… 15 मिनट। | 0.6 | The two flames close in. The HUD runs 30 → 45. Push-in; the sound thins out. | fire crackle, heartbeat |
| land | nar | 30 और 15… 45। लीवर— और दरवाज़ा खुल गया। **[PAYOFF, IMPACT 2]** | 0.4 | The last ember winks out. Aarav pulls the lever, the bolts release and white light floods in: "45:00 ✓". | clank, lock, impact (soft), cheer (faint, outside) |
| close | nar | अगली पहेली में भी… मौका एक ही मिलेगा। | 0.3 | Smoke curls up from the ropes. Badge "एक मौका · #04". | drone |
| endq | — | *(text)* आपने भी रस्सी बीच से मोड़ी थी? / 1 = हाँ · 2 = नहीं 😅 | 3.0 s | End card | pop |

**About 170 words, about 75 s.** The trap starts at about 42 %.

## F. Packaging
**Covers:**
1. ✅ बिना घड़ी… **ठीक 45 मिनट?**
2. 2 रस्सियाँ = **45 मिनट**
3. जल्दी खींचा… **सुबह तक बंद**

**Cover image:** the hook frame: the match-lit face, the two ropes and the coral "45:00" on the stone.

**Caption**
```
ना घड़ी, ना फ़ोन… बस दो रस्सियाँ। और ठीक 45 मिनट नापने हैं। 🔥
हर रस्सी 1 घंटे में जलती है… पर बराबर नहीं।
आपने भी रस्सी बीच से मोड़ी थी? 1 = हाँ, 2 = नहीं 😅

एक मौका · पहेली #04
paheli in hindi • दिमागी पहेली • burning rope puzzle • escape room riddle • riddle with answer
#paheli #hindiriddles #brainteaser #logicpuzzle #escaperoom
```
**Pinned comment:** 🧩 बोनस लेवल: इन्हीं दो रस्सियों से ठीक 15 मिनट कैसे नापोगे? ⏱️ जवाब कल इसी कमेंट के नीचे।

**Reply after 24 h:** वही तरीका। पहली रस्सी बुझने (30 मिनट) से दूसरी रस्सी बुझने (45) तक, ठीक **15 मिनट** होते हैं। गिनती पहली रस्सी बुझते ही शुरू करो।

---

# #05 — मिठाई के डिब्बे (तीनों लेबल झूठे)

## A. Concept
**Premise:** तीनों लेबल झूठे… और एक मिठाई से तीनों डिब्बे पहचानने हैं।
- **Setting:** a wedding lane at dusk. A mischievous halwai sets a challenge: he has put a wrong label on all three boxes on purpose. You take one sweet, without looking, from one box. Name all three boxes correctly and everything is free.
- **Answer:**
  - open the box labelled **"मिक्स"**; it can't be the mixed box, so it holds a single type;
  - a laddu comes out, so this is the laddu box;
  - the box labelled "बर्फ़ी" can't be barfi, and the laddu box is already found, so it's **mixed**;
  - the box labelled "लड्डू" is **barfi**.
- **Trap:** open the "लड्डू" box and get a barfi. That box could be barfi or mixed: one sweet, two possible answers.
- **Look:** a warm evening grade instead of the night grade; this is the lighter reel in the set.
- **Motif:** the "मिक्स" label.
- **Length:** about 155 words, about 69 s.

## B. Hooks
| # | Pattern | Voiceover | First frame | On-screen | ~s |
|---|---|---|---|---|---|
| **1 ✅** | Impossible task | तीनों लेबल झूठे। एक मिठाई निकालिए… और तीनों डिब्बे पहचानिए। | Three boxes, each label stamped with a big red ✗, a hand hovering, the halwai grinning behind | तीनों लेबल झूठे! | 3.0 |
| 2 (Trial) | Stakes for आप | सही बताया तो सारी मिठाई मुफ़्त… ग़लत, तो पूरा बिल आपका। | The halwai unrolling a long bill | मुफ़्त… या पूरा बिल? | 3.0 |
| 3 | Interrupted normal | मैं बस लड्डू लेने गया था… हलवाई ने शर्त रख दी। | The halwai's grin over the counter | हलवाई की शर्त | 2.6 |
| 4 | Wrong count | डिब्बे तीन, लेबल तीन… और सही एक भी नहीं। | Three labels peeling | सही एक भी नहीं | 2.4 |
| 5 | Broken rule | बिना देखे सिर्फ़ एक मिठाई… यही इस दुकान का नियम है। | A cloth over the boxes with a hole for the hand | सिर्फ़ 1 मिठाई | 2.6 |

**Why hook 1:** an impossible-sounding task in 9 words, with a strong red-✗ image. **Trial:** hook 2.

## C. Script (`LINES`)
| id | voice | text | gap | visual | sfx |
|---|---|---|---|---|---|
| hook | nar | तीनों लेबल झूठे। एक मिठाई निकालिए… और तीनों डिब्बे पहचानिए। **[HOOK]** | 0.4 | **COVER FRAME:** three boxes on the counter labelled "लड्डू / बर्फ़ी / मिक्स", each stamped with a big red ✗. Aarav's hand hovers; behind, the halwai grins (big moustache, white vest, apron). | tick ×2 + boom, then a dhol hit |
| lane | nar | शादी वाली गली, और एक शरारती हलवाई। | 0.25 | Wide: a wedding lane with marigold strings and fairy lights, a band far down the street, a jalebi kadhai steaming. The halwai twirls his moustache. | band (distant), crowd murmur |
| h1 | halwai | लेबल मैंने ग़लत लगाए हैं… तीनों। | 0.3 | He taps each label with a ladle. | tap ×3 |
| boxes | nar | एक में सिर्फ़ लड्डू। एक में सिर्फ़ बर्फ़ी। एक में दोनों, मिक्स। | 0.25 | Laddu, barfi and "mixed" icons spin above the boxes and blur, so you can't tell which is where. | pop ×3 |
| none | nar | पर कोई भी डिब्बा, अपने लेबल वाला नहीं। | 0.3 | Red ✗ stamps on all three labels (the cover look). | slap ×3 |
| h2 | halwai | बिना देखे, किसी एक से एक मिठाई निकालो। | 0.25 | He drapes a cloth over the boxes, with one hole for the hand. | — |
| h3 | halwai | तीनों सही बताए… तो सब मुफ़्त। | 0.3 | He waggles three fingers. Chip "मिठाई: 1". | chime |
| ask | nar | कौन-सा डिब्बा खोलेंगे? | **3.0** | **COUNTDOWN** | tick ×3 |
| trap0 | nar | ज़्यादातर लोग, 'लड्डू' वाला डिब्बा खोलते हैं। **[RE-HOOK]** | 0.25 | Aarav's hand dives into the "लड्डू" box. | swish |
| trap1 | nar | बर्फ़ी निकली। | 0.25 | A barfi with silver varq, held up. | pop |
| trap2 | nar | अब ये डिब्बा सिर्फ़ बर्फ़ी का है… या मिक्स का? | 0.3 | The box flickers between "बर्फ़ी?" and "मिक्स?". | glitch (small) |
| trap3 | nar | एक मिठाई, दो जवाब। **[IMPACT 1]** | 0.3 | The halwai unrolls a long bill that hits the floor. **SNAP.** A coral total on the bill (on screen only). | impact (soft), paper |
| h4 | halwai | पैसे निकालो, भाई। | 0.4 | His grin. | — |
| rewind | nar | रुकिए… रीवाइंड। | 0.4 | VHS rewind | glitch, whoosh |
| key | nar | वो डिब्बा खोलिए, जिस पर 'मिक्स' लिखा है। **[KEY]** | 0.3 | The "मिक्स" label glows amber. | chime |
| why | nar | लेबल झूठा है… तो इसमें मिक्स हो ही नहीं सकता। | 0.25 | The label peels off. | paper |
| why2 | nar | यानी इसमें एक ही तरह की मिठाई है। | 0.25 | Only one icon slot remains over the box. | pop |
| draw | nar | निकला— लड्डू। तो ये डिब्बा, लड्डू का। | 0.3 | A golden laddu comes out; a new label "लड्डू ✓" slaps on. | slap, sparkle |
| next | nar | 'बर्फ़ी' वाले में बर्फ़ी नहीं हो सकती… और लड्डू का डिब्बा मिल चुका। | 0.25 | An elimination grid: the options cross out one by one. | slap |
| next2 | nar | तो उसमें— मिक्स। | 0.25 | Label "मिक्स ✓". | slap |
| last | nar | और 'लड्डू' वाले में… बर्फ़ी। | 0.3 | Label "बर्फ़ी ✓". | slap |
| win | nar | तीनों सही। **[PAYOFF, IMPACT 2]** | 0.3 | The halwai's jaw drops and his moustache droops. The band blasts; marigold petals rain down. | cheer, dhol, sparkle |
| h5 | halwai | ले जाओ… और किसी को बताना मत। | 0.3 | He pushes all three boxes across, sulking. | — |
| close | nar | अगली पहेली में भी… मौका एक ही मिलेगा। | 0.3 | Aarav walks off into the baraat with the boxes. Badge "एक मौका · #05". | band |
| endq | — | *(text)* आपने कौन-सा डिब्बा चुना था? / लड्डू · बर्फ़ी · मिक्स 👇 | 3.0 s | End card | pop |

**About 155 words, about 69 s.** The trap starts at about 40 %.

## F. Packaging
**Covers:**
1. ✅ तीनों लेबल **झूठे!**
2. 1 मिठाई = **3 जवाब?**
3. सही बताया तो **सब मुफ़्त**

**Cover image:** the hook frame: three boxes with red ✗ labels, the hovering hand and the halwai's grin.

**Caption**
```
तीनों लेबल झूठे… एक मिठाई से तीनों डिब्बे पहचानिए। 🍬
शादी वाले हलवाई की शर्त: सही बताया तो सब मुफ़्त।
आपने कौन-सा डिब्बा चुना था? लड्डू, बर्फ़ी या मिक्स? 👇

एक मौका · पहेली #05
paheli in hindi • दिमागी पहेली • mislabeled boxes puzzle • shaadi mithai • riddle with answer
#paheli #hindiriddles #brainteaser #logicpuzzle #mithai
```
**Pinned comment:** 🧩 बोनस लेवल: अगर 'मिक्स' वाले डिब्बे से बर्फ़ी निकलती… तो 'लड्डू' लिखे डिब्बे में क्या होता? 🍬 जवाब कल इसी कमेंट के नीचे।

**Reply after 24 h:** **मिक्स।**
- 'मिक्स' वाला डिब्बा = बर्फ़ी।
- 'लड्डू' वाले में लड्डू नहीं हो सकता, और बर्फ़ी का डिब्बा मिल चुका। तो उसमें मिक्स।
- और 'बर्फ़ी' वाले में लड्डू।

---

## D. Production (shared by all 5)

### Story files and shared module
- **Story files:** `stories/sriddle1.mjs` … `sriddle5.mjs`.
- **New shared module `tools/psych-reels/riddle.mjs`** (like `dadaji.mjs` and `paw.mjs`). It should contain:

| Function | What it does |
|---|---|
| `hud(c, t, chips, timer, steps)` | Rule chips in the top band, plus the timer or step chip |
| `countdown(c, t)` | Dims the frame, big amber "3 · 2 · 1", "⏸ रोककर सोचिए" |
| `vhsRewind(c, t, shotFn, t0, t1)` | Scenes are functions of time, so the rewind **re-renders the trap shots with time running backwards**, adding scanlines, chroma shift and "◀◀ रीवाइंड" |
| `split(c, panels)` | 2- or 3-panel case analysis (guards, switches) |
| `endCard(c, q, opts)` | The end-card question |
| `seriesBadge(c, n)` | The "एक मौका · #0N" pill, also used on the cover |

- **Story options:** `noFadeIn: true` (cover = frame 1); the handle stays at its default top-left spot (no overlay uses that corner).

### Cast (`adult.mjs`)
- **Aarav (आप)** in every reel.
- #01:
  - **friend:** maroon hoodie, glasses;
  - **sister:** yellow raincoat, crepe bandage on her ankle;
  - **Chacha ji:** grey shawl, monkey cap, walking stick.
- #02: **Papa** is a voice on the phone only.
- #03: **twin guards**, one design drawn twice (turban, moustache, long coat, lantern).
- #05: **halwai** (round, big moustache, white vest, apron, ladle).

### Sets
| Reel | Set |
|---|---|
| #01 | A gorge at night: rope-and-plank bridge with missing planks, pines in parallax, white water far below, moon behind cloud. The torch is the single warm light. |
| #02 | An old house: hallway with a tube light, bakelite switchboard, basement door under the stairs, steep stairs, filament bulb on a wire, dusty trunks. |
| #03 | A haveli courtyard with jaali moonlight, two carved doors, a stepwell (stone steps into black water), and moonlit fields beyond the exit. |
| #04 | A jail-themed escape room: stone walls, iron door, big lever, "45:00" scratched in, a table with the ropes and a matchbox, one caged bulb. A teal ghost-clock overlay. |
| #05 | A wedding lane at dusk: marigold strings, fairy lights, a band, the halwai counter and a jalebi kadhai. |

### Sound
- **Existing sfx:** `tick`, `boom`, `hit`, `impact`, `glitch`, `whoosh`, `swish`, `crack` (rope strands), `creak`, `steps`, `run`, `heartbeat`, `metal`, `clank`, `lock`, `door`, `slap`, `pop`, `chime`, `sparkle`, `cheer`, `paper`, `splash`, `drone`, `hum`, `vibrate`, `tap`, `thud`.
- **New sfx to add to `audio.mjs`:**
  - `fire` (crackle loop);
  - `match` (strike and flare);
  - `dhol` (single hit plus a short band loop);
  - optionally `rewind` (tape whirr; otherwise glitch plus a reversed whoosh).
- **Ambience:** night and wind (#01), room hum (#02), crickets (#03), room (#04), street and crowd (#05).

### Snap zooms and silence
- Exactly two snap zooms per reel (impact 1 = trap fails, impact 2 = payoff).
- Silence before both.

## E. Voices and lexicon
| key | speaker | pace | notes |
|---|---|---|---|
| nar | mukul_hi_suspense (brand narrator, as in Mujina) | 1.15 | `oneTake` for the whole script |
| papa | aditya_hi_conversational + `PHONE` fx | 1.0 | He already plays Papa in the Dadaji series, so the family voice stays consistent |
| guard | audition: a deep, flat male, *one voice for both twins*, plus `DARK` fx. Fallback: advait_hi_character | 0.9 | Same voice for both twins on purpose |
| halwai | audition: a warm, cheeky older male. Fallback: ashutosh_hi_conversational | 1.0 | Ashutosh was the Mujina dhaba man, so audition first |

**New `LEXICON` entries:** subtitles keep the digits and the voice reads the words.
```js
// एक मौका riddle series (scripts/riddles-ek-mauka.md)
'2': 'दो', '5': 'पाँच', '10': 'दस', '13': 'तेरह', '15': 'पंद्रह', '17': 'सत्रह', '19': 'उन्नीस', '30': 'तीस', '45': 'पैंतालीस',
```
- `'1'`, `'3'` and `'12'` already exist.
- Listen-check these words:
  - स्विच, टॉर्च, रीवाइंड, एस्केप रूम, लीवर;
  - बावड़ी, तहख़ाने;
  - 'मिक्स' (said with quotes around it).

## G. QC (§13, all five)
**Script**
- [x] Hooks have 9–13 words; each has stakes or a contradiction and opens a question
- [x] Image, text and voice land in the first 2 s (the cover is frame 1)
- [x] 155–172 words, about 69–76 s (the countdown and end card add about 6 s of no voice)
- [x] Every rule is drawn and pinned to the HUD before the countdown, so each puzzle is fair and solvable
- [x] Re-hook (the trap) at about 40–44 % in every reel
- [x] The key insight is one line; the payoff is shown, not just told
- [x] Characters have motives: a trek in danger, Papa's errand, escaping the haveli, an escape-room game, the halwai's bet
- [x] No setting repeated: the basement is in #02 only; #03 uses a stepwell
- [x] Ending: a brand close of 6 s or less plus a specific question; the bonus level lives in the pinned comment
- [x] Puzzle maths checked: 17/19 and 21/23 (bridge); 4-switch states; the embedded question (guards); 30 + 15 (ropes); both label cases (boxes)

**Production**
- [x] One house style (`adult.mjs`): night grade for #01–#04, warm evening for #05
- [x] The motif appears at the start, middle and end of each reel (rope, bulb, lanterns, lever, "मिक्स" label)
- [x] Two snap zooms per reel, with silence before each
- [x] Numbers are in the lexicon (above)
- [ ] Safe zone, grid crop and cover legibility: check at the stills stage
- [ ] Account decision (see below): this changes only the handle

**Truth and safety**
- [x] No gore: the bridge falls with nobody on it; the stepwell threat is implied only
- [x] Classic public puzzles, retold with original scenarios and characters

**Open decision:** these scripts assume **`@unfiltered.80s`**. The night settings and "one chance" stakes keep them in the mystery lane, and the VHS rewind fits the 80s brand. If they go on a separate riddle account instead, change only the handle (and optionally the closing line).
