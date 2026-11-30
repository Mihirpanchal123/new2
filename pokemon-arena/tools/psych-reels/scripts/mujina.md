# चेहरा — single reel (adapted from Lafcadio Hearn, "Mujina", Kwaidan 1904, public domain)

Playbook §12 output. Status: BUILT (2026-11-24), 66.7 s. Changes in the build: the blank face stays on screen through "ना आँखें… ना नाक… ना मुँह" (no bottle shot); the girl's face is veiled by her dupatta in the ID-card close-up; cover = the faceless girl with "चेहरा था ही नहीं…"; the dhaba voice is ashutosh_hi_conversational.

## 0. Data check
The reel log (§11) is still empty, so nothing here is data-driven.
- This is a **single reel**, not a series. Posted between the series, it tests whether short standalone reels beat multi-part ones.
- Things kept out to avoid repeating recent reels:
  - no door and no knock (only the brand knock in second 1);
  - no CCTV;
  - no fire.
- Twist type: "the helper is the threat", not used in a recent reel.

## A. Concept and score
**Premise:** सुनसान हाईवे पर एक रोती लड़की का चेहरा नहीं था… और मदद करने वाले ढाबे वाले का भी नहीं।

**Changes from Hearn**
| Hearn (1904) | Our version | Why |
|---|---|---|
| A merchant on a dark slope beside a moat in Edo | **You, on a lonely highway at 1:30 AM; the bike runs out of petrol; a canal bridge; no network** | The playbook's "highway at 2 AM" setting, plus a reason you're stranded and can't call anyone |
| A young woman crying into her sleeves | **A young office worker with her ID card, face hidden in her dupatta.** You ask "आख़िरी बस छूट गई क्या?" and offer your water bottle | A modern, believable reason she's there. Your kindness becomes the trap. (You offer water instead of touching her shoulder, to avoid bad optics.) |
| A soba seller's lantern | **A dhaba's single bulb, seen far away from the start** as the only safe place | Plant: the "safe place" is the trap |
| The soba seller asks what happened | **The dhaba man never turns around**, and asks "कोई भूत देख लिया?" **before you've said anything** | A fair clue that he already knows |
| Ends when the lantern goes out | **The phone sting:** at the start your phone unlocks with your face. At the end, in the dark, it fails: **"चेहरा पहचाना नहीं गया"** | Implies your face is gone now too, and loops back to the hook frame |
| — | **A black-screen beat:** 1.5 s of full black with "अपनी स्क्रीन में देखिए…". The viewer sees their own face reflected in the dark phone. | Interactive, built for phones at night, and something people will send to friends |

**Score:** H5 (×2) · S5 (×2) · C4 · E3 · V5 · R4 = **36/40**
**Length:** about 164 words, about 70 s including the silences and the black beat.

## B. Hooks
| # | Pattern | Voiceover | First frame | On-screen | ~s |
|---|---|---|---|---|---|
| **1 ✅** | Contradiction / evidence | रात दो बजे… आपके अपने फ़ोन ने, आपको पहचानने से मना कर दिया। | A phone in a trembling hand on a dark highway; the lock screen glows red: "चेहरा पहचाना नहीं गया" | चेहरा पहचाना नहीं गया | 3.0 |
| 2 (Trial) | Rule / stakes for आप | सुनसान सड़क पर कोई लड़की रोती दिखे… तो उसका चेहरा मत देखना। | Seen from behind: a girl crouched on a canal bridge under one lamp | उसका चेहरा मत देखना | 2.9 |
| 3 | Wrong count | हाईवे पर उस रात तीन लोग थे… और चेहरा, सिर्फ़ एक के पास था। | Three silhouettes on the road, one lit | तीन लोग… एक चेहरा | 3.0 |
| 4 | Contradiction | उस रात दो लोगों ने मुझे अपना चेहरा दिखाया… दोनों के चेहरे थे ही नहीं। | The dhaba bulb far away | चेहरे थे ही नहीं | 3.4 |
| 5 | Interrupted normal | मैं बस ढाबे वाले को बताने गया था… उसने पूछा, क्या कुछ ऐसा था? | The dhaba man's back | "कुछ ऐसा था?" | 3.3 |

**Why pick 1:** a familiar modern object, a question nobody has seen before, and the reel ends on this exact frame, so it loops. **Trial:** hook 2.

## C. Script (`LINES`)
| id | voice | text | gap | visual | sfx |
|---|---|---|---|---|---|
| hook | nar | रात दो बजे… आपके अपने फ़ोन ने, आपको पहचानने से मना कर दिया। | 0.5 | The phone's red error close-up; your face lit from below; dark highway. Text "चेहरा पहचाना नहीं गया" | signature drone + knock; error buzz (tap ×2) |
| bike | nar | डेढ़ बजे, सुनसान हाईवे पर, आपकी बाइक का पेट्रोल ख़त्म हो गया। | 0.3 | Rewind glitch + small text "आधा घंटा पहले". Wide: an empty highway, one sodium lamp, the bike sputtering to a stop | glitch, engine dies (thud), night + wind |
| unlock | nar | फ़ोन ने आपका चेहरा देखा, और खुल गया। पर नेटवर्क नहीं था। **[P1]** | 0.3 | Face scan → green tick → map → "नेटवर्क नहीं" | pop |
| bulb | nar | दूर, एक ढाबे का अकेला बल्ब जल रहा था। **[P2]** | 0.3 | Far away: one warm bulb; you start pushing the bike toward it (parallax) | steps |
| cry | nar | नहर के पुल पर… कोई लड़की बैठी रो रही थी। | 0.3 | The canal bridge, a broken railing; a girl crouched, back to us | **sob** (new) |
| card | nar | गले में ऑफ़िस का कार्ड। चेहरा, दुपट्टे में छुपा हुआ। | 0.3 | Close-up: the lanyard; hands and dupatta hiding her face | sob |
| ask1 | nar | आपने पूछा— आख़िरी बस छूट गई क्या? | 0.4 | Over the shoulder: you, keeping a polite distance | |
| water | nar | आपने पानी की बोतल आगे बढ़ाई… | 0.5 | Your hand holding out the bottle | |
| stop | nar | रोना… अचानक रुक गया। | 0.8 | Hold. Wind only. Slow push-in. | silence |
| turn | nar | वो धीरे से, आपकी तरफ़ मुड़ी। | 0.6 | She turns; the dupatta slips | creak |
| noface | nar | उसका चेहरा… था ही नहीं। **[R / reveal 1]** | 0.4 | **A smooth face like an egg**: no eyes, nose or mouth, just soft shading | impact (snap 1), coral flash |
| egg | nar | ना आँखें… ना नाक… ना मुँह। | 0.3 | The bottle drops and rolls | thud |
| run | nar | आप भागे। बाइक वहीं छोड़कर। | 0.2 | Running; the bulb bobs closer | run, heartbeat |
| behind | nar | पीछे, वो रोना… फिर शुरू हो गया। | 0.3 | Behind you: the empty bridge, nobody there | sob (faint, close) |
| dhaba | nar | ढाबे वाला केतली के पास, पीठ किए खड़ा था। **[P3]** | 0.3 | The dhaba: a charpai, steel glasses, a kettle steaming, one bulb; an old man with a towel on his shoulder, back to us, wiping a glass | bulb hum |
| breath | nar | आप कुछ बोल ही नहीं पाए। | 0.2 | You bent over, gasping | breath |
| uncle1 | dhaba | क्या हुआ बेटा? कोई भूत देख लिया? **[P4: he knows]** | 0.4 | He doesn't turn | |
| tell | nar | आपने हाँफकर कहा— पुल पर एक लड़की… उसका चेहरा… | 0.5 | You point back at the dark | |
| glass | nar | ढाबे वाले ने गिलास रख दिया। | 0.7 | Close-up: the glass set down; the bulb flickers | tap, then silence |
| uncle2 | dhaba | क्या उसका चेहरा… | 0.4 | His shoulders start to turn | |
| uncle3 | dhaba | …कुछ ऐसा था? **[T]** | 0.5 | **He turns: the same smooth face** | impact (snap 2), coral |
| dark | nar | और बल्ब बुझ गया। | 0.9 | Hard cut to black | pop, then hum stops |
| glow | nar | अँधेरे में, फ़ोन जला… | 0.5 | Only the phone glow; face-scan frame | tap |
| loop | nar | चेहरा… पहचाना नहीं गया। **[L → hook]** | 0.6 | **The exact hook frame**: red error | error buzz |
| closing | nar | …और ये कहानी अभी ख़त्म नहीं हुई। | 0.3 | The phone dims | drone |
| black | — | *(text)* अपनी स्क्रीन में देखिए… | 1.6 s | **Full black**, tiny grey text centred. The viewer sees their own face in the dark screen. | silence |
| ask | — | पुल पर रोती लड़की दिखे… आप रुकेंगे?\n1 = हाँ\n2 = कभी नहीं | 3.8 s | End card | pop |

**About 164 words, about 70 s.**
- Reveal 1 lands at about 50 %.
- The twist lands at about 85 %.
- After the twist, about 7 s of sting and loop.
- Two snap zooms.
- Silence before both reveals.

## D. Production
- **Story file:** `stories/smujina.mjs`. It can borrow `view`, `talk` and `makeSequence` from `dadaji.mjs` (no new shared module needed for a single reel).
- **Cast:** AARAV (adult.mjs person and bust); GIRL (office kurta, dupatta, lanyard; faceless variant = face.mjs head with features hidden and only soft shading); DHABA (old man, towel, vest, back view plus a faceless turn).
- **Sets:**
  - Highway: road, sodium lamp, distant dhaba bulb, parallax fields.
  - Canal bridge: railing, dark water.
  - Dhaba: charpai, steel glasses, kettle, one bulb.
  - Phone UI: face scan, green tick, map, "नेटवर्क नहीं", red error.
- **Channel handle `@unfiltered.80s`:** drawn automatically by `main.mjs` in the top-left corner of every frame and the cover. Keep the phone UI and the dhaba bulb away from that corner. It stays visible during the black-screen beat too, which is fine: a viewer who sees their reflection also sees the channel name.
- **Look:** night grade. Cold teal moonlight; amber for the dhaba bulb and phone glow; coral only on the two reveals and the red error.
- **New sounds:**
  - `sob` (soft female crying: synthesise it, or test a Sarvam take);
  - bulb hum and click-off;
  - engine dying.
- **Ambience:** night + wind.

## E. Voices and lexicon
| key | speaker | pace | notes |
|---|---|---|---|
| nar | mukul_hi_suspense | 1.15 | Brand narrator |
| dhaba | audition: a warm, old, rural male. Fallback: mani_hi_conversational | 0.9 | Viewers know mani as Dadaji, so audition first |
| girl | — | — | No lines; only the sob sound |

**Lexicon:** none needed. Listen-check "फ़ेस-लॉक" (not used in the voice), "नेटवर्क" and "हाँफकर".

## F. Packaging
**Covers:**
1. चेहरा पहचाना नहीं गया
2. पुल पर रोती लड़की… मत रुकना
3. उसका चेहरा था ही नहीं

**Caption**
```
रात दो बजे… आपके अपने फ़ोन ने, आपको पहचानने से मना कर दिया। 📱
सुनसान हाईवे, नहर का पुल, और एक रोती हुई लड़की…
पुल पर रोती लड़की दिखे… आप रुकेंगे? 1 = हाँ, 2 = कभी नहीं 👇

जापानी लोककथा "Mujina" (Lafcadio Hearn, 1904) से प्रेरित
horror story hindi • highway horror • डरावनी कहानी • faceless ghost
#horrorstory #hindihorror #highwayhorror #डरावनीकहानी #horrorreels
```
**Pinned comment:** "आख़िर में अपनी स्क्रीन में देखा? 😶 पुल पर रोती लड़की दिखे तो आप रुकेंगे… 1 या 2?"

## G. QC (§13)
**Script**
- [x] The hook is 13 words, has a contradiction (your own phone doesn't know you) and opens a question
- [x] Image, text and voice land in the first 2 s
- [x] About 164 words; a 60–75 s reel
- [x] Every line climbs the escalation ladder
- [x] Reveal 1 at about 50 % works as the re-hook
- [x] Plants paid off: face unlock, the bulb as the safe place, the dhaba man's turned back, "कोई भूत देख लिया?"
- [x] Motives: you are stranded and kind; the creature uses kindness as bait
- [x] No repeats from recent reels (no door, knock or CCTV)
- [x] Ending: a loop to the hook frame plus the black-screen beat
- [x] Shareable: the reflection trick and the question "would you stop?"

**Production**
- [x] One style. The phone motif appears at the start, middle and end.
- [x] Brand signature, including the `@unfiltered.80s` handle top-left
- [x] Two snap zooms
- [x] Silence before each reveal
- [ ] Safe zone and cover: check at the stills stage

**Truth and safety**
- [x] Credit to Hearn (public domain)
- [x] Not labelled as a true story
- [x] No gore: the faceless look is uncanny, not graphic
