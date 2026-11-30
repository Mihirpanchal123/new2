# Reels Playbook — Hindi animated story reels

> Read this before writing or remaking any story file (`stories/*.mjs`). When the user gives a topic,
> produce the output in §12 and pass the checklist in §13 before writing code.

## 1. Channel rules (the reason views stay stuck if you skip them)
- **One lane per account.** Main lane: **Hindi second-person (“आप…”) psychological horror and mystery**:
  everyday Indian places that turn wrong, phone horror, rule horror, real unsolved cases.
  Aarav psychology explainers go on a *separate* account, or not at all.
- **One house style: cinematic cel-shaded 2D (`adult.mjs`). No chalk style any more** (user decision, Nov 2026: don’t use `chalk.mjs` or the chalk look of `horror.mjs` for new reels). Horror uses the **night grade** of this style (§7). Never mix styles.
- **Audience:** Indian viewers aged 16–35 on a phone at night, often muted, thumb ready to swipe.
- **Length:** 60–75 s by default. **Up to 120 s when the story earns it** (§4: two escalation phases, enough real beats, a re-hook every 25–30 s). Never stretch a 60 s idea. Longer than 120 s becomes a **series** (“भाग 1/3”) that ends on a cliffhanger. Decide the long-reel default from tests (§11), not taste.
- **Same day and time, 5 reels a week.** Post around 8–10 PM IST.
- **Brand signature** (on every reel, so viewers recognise the channel within a second):
  - the same cover template (episode number + 3–7 red/white words + one red image);
  - a signature sound in the first second (for example a low drone swell and a single knock);
  - one recurring closing line before the question (for example “…और ये कहानी अभी ख़त्म नहीं हुई।”);
  - the same narrator voice and caption style;
  - **the channel handle `@unfiltered.80s` in the corner of every frame and the cover.** `main.mjs` draws it automatically: small, white at about 70 % opacity, with a coral dot. The default spot is top-left, just under Instagram's top bar (x 26, y 116). If a story's own overlay uses that corner (the CCTV HUD in the Dadaji series), move it with `handleAt: [x, y]`. Hide it for one shot with `noHandle: true`. Never put it in the right-side button area or the bottom caption area;
  - one recurring motif per story (key, clock, door, phone) shown at the start, middle and end.

## 2. Picking a topic: the 5-question test (need 4 or more yes)
1. Can the premise be said in **one impossible sentence**? (“कमरे में बाथरूम है ही नहीं, फिर भी अंदर से दस्तक आती है।”)
2. Is the setting **familiar to an Indian 20-year-old**? (A PG, the metro, a society lift, a dhaba, a hostel, a train.)
3. Is a **twist that reframes everything** possible, not just “it was a ghost”?
4. Would someone **send it to a friend**? (“रात को अकेले मत देखना”, “ये तेरे हॉस्टल जैसा है”)
5. Is it **safe for recommendations**? No gore, no self-harm, no real recent tragedies or real victims’ names.

### Topic scoring (before every new story)
1. Check §11 first: which categories and hook patterns are winning, and which plots, reveals, openings and twists were used recently (don’t repeat them).
2. Generate **10 candidate topics**.
3. Score each one **1–5** on every criterion below. Use the whole scale: a 5 must be rare, and most ideas should land at 2–4.

   | Criterion | Weight | 1 = | 5 = |
   |---|---|---|---|
   | Hook strength | ×2 | Needs setup to be interesting | One impossible sentence stops the scroll |
   | Shareability | ×2 | Nobody would forward it | “ये तेरे साथ हो सकता है” instantly |
   | Curiosity | ×1 | Ending is guessable | Viewer can’t predict the reveal |
   | Emotional impact | ×1 | Mildly odd | Lingering dread or a gut punch |
   | Visual potential | ×1 | Mostly talking | Every beat has a strong drawable image |
   | Relatability | ×1 | Foreign, abstract place | A place the viewer was in this week |

   Maximum score: 40.
4. Recommend the **top 3**, and say in 2–3 lines why the winner deserves production (and what data from §11 supports it).

### Topic bank
| Type | Ideas |
|---|---|
| Familiar place turns wrong | Last metro, a 2 AM cab, a society lift, a PG room, a hostel corridor, a highway dhaba, a railway platform, the night ward, school after hours, a baraat on a lonely road |
| Phone horror | A call from your own number, a voice note from a dead friend, a selfie in the gallery you never took, “last seen” changing on a deleted contact, a location shared from inside your house |
| Rule horror | “इस हॉस्टल के 4 नियम”, “नाइट-शिफ़्ट गार्ड के नियम”, “इस लिफ़्ट में कभी ये बटन मत दबाना” |
| What-if | “क्या हो अगर आपकी परछाई एक सेकंड देर से चले?”, “अगर हर रात 3:33 पर एक ही सपना आए?” |
| Real mysteries (series, with sources) | Isdal Woman, Dyatlov Pass, Roopkund, Kuldhara, Bhangarh, the Jatinga birds, the Mary Celeste |
| Psychological twist | Time loops, doubles, “you were the ghost”, an unreliable narrator, the helper is the threat |

## 3. The hook (0–2 s): the most important 2 seconds
**Three layers fire together on frame 1:**
1. **Image:** the scariest or strangest frame of the story (a shadow under the door, a handle turning, a phone showing your own number).
2. **On-screen text:** 3–6 big Devanagari words (this is also the cover).
3. **Voice:** the hook line starts at 0.0–0.2 s. No logo, no title card, no slow draw-on, no “नमस्ते”.

**Rules:**
- The first 2 seconds open a question the viewer *needs* answered.
- The hook is at most 12–14 words and can be spoken in about 2.5 s.
- It should contain a **contradiction**, a **broken rule** or **direct stakes for “आप”**.
- Banned openers: “क्या आप जानते हैं”, “आज हम बात करेंगे”, “ये कहानी है…”, long background, the date and place first.

### Hook experiment (for every story)
Write **five hooks, each from a different pattern below** (a different psychological lever: impossibility, rule-breaking, personal threat, secret, evidence…). For each one give:

| Field | Example |
|---|---|
| Opening voiceover | “अगर आपका फ़ोन, आपके ही नंबर से बजे… तो उसे कभी मत उठाना।” |
| First-frame visual | Phone on a dark bed, screen glowing: incoming call, *your* name and number, red accent |
| On-screen text | “अपने ही नंबर से कॉल?” |
| Estimated spoken duration | ~2.6 s |

Pick one, say why in one line, and post the runner-up as a Trial Reel variant (§10).

### 10 hook patterns (rotate them, and log which wins in §11)
| # | Pattern | Example |
|---|---|---|
| 1 | Impossible fact | “कमरा 217 में बाथरूम है ही नहीं… तो रात 12 बजे उसका दरवाज़ा किसने खटखटाया?” |
| 2 | Broken rule | “उसने बस एक बात कही थी — 12 के बाद दरवाज़ा मत खोलना। मैंने खोल दिया।” |
| 3 | Stakes for “आप” | “अगर आपका फ़ोन, आपके ही नंबर से बजे… तो उसे कभी मत उठाना।” |
| 4 | Numbered secret | “इस हॉस्टल के 4 नियम हैं… चौथा कोई ज़ोर से नहीं पढ़ता।” |
| 5 | Start from the end | “जब पुलिस पहुँची, कमरे में सब ठीक था… बस घड़ियाँ उल्टी चल रही थीं।” |
| 6 | Real-case claim | “1970 में नॉर्वे की एक घाटी में एक औरत मिली… जिसके कपड़ों से हर लेबल काट दिया गया था।” |
| 7 | Wrong count | “आख़िरी मेट्रो में हम दो लोग थे… और गार्ड बोला, ट्रेन ख़ाली है।” |
| 8 | Evidence | “ये वॉइस नोट मेरे दोस्त ने भेजा था… उसकी मौत के तीन दिन बाद।” |
| 9 | Countdown | “अगले 60 सेकंड में आप समझ जाएँगे, लिफ़्ट में B3 का बटन क्यों नहीं दबाते।” |
| 10 | Interrupted normal | “मैं बस चाय पी रहा था… तभी ढाबे वाले ने पूछा, आपके साथ वाला कहाँ गया?” (there was no one with me) |

## 4. Story structure

### Word budget (Hindi narration, ~2.3–2.6 spoken words/s including pauses)
| Length | Words | Lines (`LINES`) |
|---|---|---|
| 45 s | 100–115 | 14–18 |
| 60 s | 130–150 | 18–24 |
| 75 s | 165–185 | 22–28 |
| 90 s | 200–220 | 26–32 |
| 120 s | 260–290 | 34–42 (the maximum: anything longer becomes a series) |

The budget limits the **script**, never the **delivery**. If a script runs long, cut words or beats. Never speed up the voice to fit; natural delivery always wins.

### When a story earns 120 s
Only if **all** are true:
- it has **two escalation phases** (for example the room, then the phone call), each with its own mini-reveal;
- there are at least **10 distinct beats**, and none is filler;
- a re-hook can land every **25–30 s**.

Otherwise make the 60–75 s version. A long version is first tested against a short version of the same story (§11).

### Beat map (60 s; scale for other lengths)
| Time | Beat | Job |
|---|---|---|
| 0–2 s | **Hook** | §3. Open the central question. |
| 2–7 s | **Who, where, when** | One line. Plant the **rule or warning** and the **clue** early, without drawing attention to it. |
| 7–25 s | **First wrongness** | The first strange detail, then a rational explanation (“शायद पाइप…”), then it gets worse. |
| 25–30 s | **Re-hook** | A sound hit, a new voice or a reveal of the stakes. This is where retention dips. |
| 30–45 s | **Escalation** | Each line is stranger than the last. One mini-reveal every 5–7 s. |
| 45–52 s | **Twist** | Pays off the planted clue. 0.6–1.0 s of silence, then the reveal line. |
| 52–58 s | **Sting and loop** | One short dread line that leads back to the hook line. |
| last 2–3 s | **Question** | A specific choice question, shown on screen (spoken is optional). |

### Beat map (120 s)
| Time | Beat | Job |
|---|---|---|
| 0–2 s | **Hook** | §3. |
| 2–10 s | **Who, where, when** | Plant the rule or warning and the clue. |
| 10–28 s | **Phase 1: first wrongness** | Strange detail, explained away, then worse. |
| 28–32 s | **Re-hook 1** | A sound hit or a new voice. |
| 32–55 s | **Phase 1 climax** | The first mini-reveal (it knows *you*). |
| 55–60 s | **Re-hook 2** | The situation changes: a call, a new place, a second character. |
| 60–85 s | **Phase 2: escalation** | Stakes rise; escape fails. |
| 85–90 s | **Re-hook 3** | The planted clue returns, now wrong. |
| 90–100 s | **Closed door** | No way out; slow push-in, the sound thins out. |
| 100–110 s | **Twist or reveal** | Silence 0.6–1.0 s, then the reveal line. |
| 110–117 s | **Sting and loop** | Short dread line, back to the hook. |
| last 2–3 s | **Question** | On screen. |

### Escalation ladder (every line must climb one step)
normal, then odd, then explained away, then impossible, then personal (it knows *you*), then a closed door (no escape), then the reveal.

### Every line must do at least one of these. If it doesn’t, cut it.
Reveal something new · raise tension · change the viewer’s understanding · move toward the climax.
Room 217 examples to cut: “कमरा काफ़ी बड़ा था।”, “बिस्तर, अलमारी, खिड़की…”

### Story quality: a short film, not a string of scary moments
- **One central mystery** that every scene serves.
- **Characters have motives.** Why is the receptionist warning you? Why does the guard lie? Even a stick figure needs a reason.
- **Logical escalation:** each beat is caused by the one before.
- **Clues are planted** and paid off.
- **The ending is felt,** not just explained.
- **Don’t force a twist.** If the story lands harder with a quiet, dreadful ending, use one (see “Ending types” below). A forced twist is worse than none.

### Twist bank (it must be planted, surprising and logical)
| Twist | Plant early | Payoff |
|---|---|---|
| You were the ghost or the double | “वो आपकी आँखों में ऐसे देख रहा था जैसे पहचानता हो” | The other you takes the key |
| Time loop | The same warning, the same clock time | The ending repeats the opening line |
| The helper is the threat | A too-helpful guard or receptionist | They smile, they knew all along |
| The warning meant the opposite | “दरवाज़ा मत खोलना” | The door was keeping *you* in, not it out |
| A detail flips meaning | Water under the door, a reflection that doesn’t blink | “पानी नहीं… परछाई” |
| Wrong count | “हम दो लोग थे” | There was only one seat with a ticket |
| Real mystery | One verified strange fact | The last verified fact, left as an open question (never invent an answer) |

### Ending types
- **Loop:** the last line equals the hook or warning line, so the viewer replays. Best for reach.
- **Sting:** one short line, 0.8 s of black, then a hard hit (“अगला मेहमान आ गया।”).
- **Quiet dread:** a calm line that gives the viewer homework (“आज रात अपना फ़ोन उल्टा रखकर सोना।”).

## 5. Writing for the voice (Sarvam TTS)
- **Short sentences:** 4–10 words. Commas mark breaths. “…” before a reveal.
- **“आप” plus present tense** at the climax (“दरवाज़ा धीरे-धीरे खुलता है…”) to pull the viewer inside.
- **Hinglish nouns are fine** (फ़ोन, लिफ़्ट, मेट्रो, वॉइस नोट). Avoid long English phrases.
- **Numbers, times and English words** must be spelled out in `lexicon.mjs` (`'12:07': 'बारह बजकर सात मिनट'`).
- **Pauses** use the line `gap`: 0.16–0.32 normally, 0.4–0.7 before a reveal, 0.8–1.2 for one big silence at most twice per reel.
- **Characters get their own voices and effects:** `PHONE` (bandpass + tremolo), `MUFFLED` (behind a door), `DARK` (lower and slower). Each character line is 1–8 words.
- **Narration is one natural take** (`oneTake`). Don’t stitch per-line clips. Pace about 125–140 wpm.

## 6. Settings and backgrounds
**Background rules:**
- **One light source** per scene (a tube light, a phone screen, a lantern, the moon). Darkness hides; light reveals.
- **Use a lot of empty space.** Fear lives in the empty part of the frame. Leave room where something *could* appear.
- **Three depth layers:** foreground (a door edge, bars, a seat back, moving slightly faster), middle ground (the character) and background (the set).
- **One recurring motif object** that carries the story (the key, the clock, the door, the phone). Show it at the hook, the middle and the end.
- **Continuity of place:** establish each location once with a wide shot, then cut within it. Keep the light source in the same position across shots. Things that stop mattering fall into shadow or out of focus.
- **Specific Indian detail beats a generic set.** A steel cupboard, a bucket and mug, a tube light, a ceiling fan.

| Setting | Draw | Light | Ambience | The “wrong” detail |
|---|---|---|---|---|
| Old hotel or lodge | A reception bell, a key board with hooks, a long corridor, numbered doors | A flickering tube light | A ceiling fan, a clock, a distant TV | One key missing, or a door number that isn’t on the board |
| Last metro | Empty seats, swaying grab handles, a route map | Cold blue fluorescents, tunnel flashes | Rail hum, the door chime, an announcement | A station that isn’t on the map |
| PG or hostel room | A bunk, a steel almirah, a bucket, a charging phone | Phone glow | The fan, mosquitoes, a buzzing phone | An extra bed, freshly made |
| Highway dhaba, 2 AM | A charpai, chai glasses, truck headlights, a generator | One bulb | A far truck horn, dogs, the generator | The waiter has no reflection in the steel glass |
| Society lift | Floor buttons, a mirror, CCTV | A harsh top light | The ding, cable creak | A B3 button in a building with no basement |
| Railway platform at night | A bench, a timetable board, a closed chai stall, fog | Yellow sodium lamps | The PA, a distant horn | A train listed that stopped running years ago |
| Village well or field | A well, a banyan, a lantern | Moon plus lantern | Crickets, wind, cow bells | The rope moves by itself |
| Old haveli | A jharokha, portraits, a jhoola | Candle, moon through a jaali | Jhoola creak, ghungroo | A portrait’s eyes follow you |
| Hospital night ward | Curtained beds, a drip stand, the nurse station | A greenish tube light | A monitor beep, trolley wheels | Bed number 0 |
| School after hours | A blackboard, benches, a bell | Dusk through the windows | The bell, chalk scrape | Your name on the board in your handwriting |
| Baraat on a lonely road | A band, string lights, a horse | Petromax, fairy lights | Dhol far away, then sudden silence | The baraat casts no shadows |

## 7. Animation direction (adapted to our pipeline)

### House styles
- **No chalk.** Don’t use `chalk.mjs` or the chalk look of `horror.mjs` for new reels.
- **The house style is cinematic cel-shaded 2D (`adult.mjs`):** expressive adult characters with consistent proportions, clean medium-weight dark outlines, two-tone cel shading with subtle texture, rigged motion, smear frames, push-ins, pans, 2.5D parallax layers, impact zooms, match cuts.
- **Night grade (horror stories):**
  - deep navy to near-black backgrounds, with characters slightly desaturated;
  - **one warm light source** per scene (amber: a bulb, a phone, a lantern) against cold teal or blue moonlight or CCTV light;
  - **coral-red only for danger**;
  - a heavy vignette and light grain;
  - shadows hide most of the frame.
- **Day grade (psychology stories, calm scenes):** navy, cream and grey with teal, coral and amber accents, as in `s10v3.mjs`.
- **The recurring protagonist:** Aarav can play “आप” in every story, keeping the same design (teal overshirt, cream tee, navy chinos), so viewers recognise the channel. Secondary characters are defined per story, like the cast objects in `s10v3.mjs`. Ghosts and memories use a desaturated version of a character.
- **CCTV, phone and chat screens** are strong horror frames: timestamps, a red REC dot, night-vision teal, notification cards (`phone`, `chat` in `adult.mjs`).
- **Detail serves clarity.** Rich backgrounds are good, but the viewer must always know where to look. Clarity, timing and sound make horror.

### Motion rules
- **Something changes every 2–3 s:** a new stroke, a push-in, a flicker, a prop entering. Long holds only right before a reveal.
- **One visual metaphor per line.** Say it, then draw it (warning, then a speech bubble with a crossed-out door and a clock).
- **Camera vocabulary and when to use it:**

  | Move | Use for |
  |---|---|
  | Slow push-in | Building dread during the setup lines |
  | Wide hold | Showing isolation (an empty corridor or platform) |
  | Close-up (eyes, handle, phone) | The detail that matters |
  | POV drift | “आप” moments: walking, turning around |
  | Over-the-shoulder | Facing the door or the person |
  | Snap or impact zoom plus shake | Only the reveal (once or twice per reel) |
  | Tilt down | Discovering something on the floor (water, a shadow) |

- **Reveal choreography (always in this order):** slow push-in, then the sound drops out (gap 0.6–1.0), then the reveal line, then a snap zoom with a hit sound and the red accent, then a 0.5 s hold.
- **Transitions:** fade through dark (default), match cut on the motif object (key to key, door to door), a light flicker cut for jumps in time.
- **Avoid:** repeated zoom-ins, static frames longer than 3 s, motion without meaning, a design that changes mid-reel.

## 8. Sound design
- **Layers, from bottom to top:** ambience (`night`, `room`), drone (always under horror), story sound effects, voice, music (`level` 0.04–0.08, ducked under the voice).
- **Silence is a sound effect.** Before every reveal, drop music and ambience for 0.6–1.0 s.
- **Effects follow story beats and are timed to words** (`wordAt`): `knock`, `creak`, `heartbeat`, `steps`, `door`, `whisper`, `drone`, `thud`, `tap`, `splash`, `metal`, `pop`.
- **Diegetic sounds are characters too:** knocks, a phone vibrating, a lift ding. Caption them (“ठक… ठक…”).
- **The voice stays clearly on top.** If a line can’t be understood on phone speakers, the mix is wrong.

## 9. Captions, cover and safe zones
- **Subtitles:** 2–5 words per chunk, one row, spoken word highlighted (red for horror), upcoming words dim. Bold, highly readable Devanagari, at most two lines.
- **Safe zone:** keep all text and key action between about **12 % and 75 % of the height**. Keep it away from the **right ~12 %**, where the like, comment and share buttons sit, and from the bottom caption area.
- **Cover (`title` + `cover`):** 3–7 words, a contradiction or warning, plus the red image. A consistent template so the grid reads as a series. Example: “होटल के इस बाथरूम का दरवाज़ा कभी मत खोलना!”
- **The first frame equals the cover image** (`noFadeIn: true`).

## 10. Instagram packaging and reach
- **Caption:** line 1 restates the hook as text, line 2 is a curiosity line, line 3 is the question. Include **search keywords** in Hindi and Hinglish (“horror story hindi”, “डरावनी कहानी”, “real ghost story”, the setting name).
- **Hashtags:** 3–5 relevant ones, not 30.
- **Pinned comment:** the choice question, or “भाग 2 यहाँ” for series.
- **A share trigger inside the story,** not a beg: a relatable setting (“हॉस्टल वालों को भेजो” is the *viewer’s* thought, not our line).
- **Trial Reels:** post 2–3 hook variants of the same story to non-followers and keep the winner.
- **Reply to comments in the first hour.**
- **Cross-post to YouTube Shorts and Facebook Reels** (the same file, no watermark).
- **Stay recommendable:** imply horror, don’t show gore. No self-harm, no real recent tragedies, no real private people. Fiction must not be labelled “सच्ची घटना”.

## 11. Continuous improvement and content intelligence
The goal isn’t more reels. It’s better storytelling, retention, shares and follows, reel after reel, until viewers recognise the brand and look for it.

### How the data gets here
Claude can’t read Instagram Insights. After each reel (wait 48–72 h), the user pastes the numbers or a screenshot, and they go in the reel log below. No data, no conclusions: say so instead of guessing.

### Metrics, in priority order
| Metric (Insights) | Target | If it’s low, look at… |
|---|---|---|
| 3-second hold | 65 % or more | The hook: first-frame image, on-screen text, first line |
| Average watch time (seconds) | Rising; compare reels of the same length | Pacing, filler, missing re-hooks |
| Average watch % | 50 % or more at 60 s; 40 % or more at 120 s | Same as above; also whether the story earned its length |
| Retention drop-off points | No cliff | The exact line and image at that timestamp |
| Shares (sends) per reach | Rising | The setting’s relatability, the twist strength |
| Saves per reach | Rising | Real-mystery facts, series, “watch again” endings |
| Follows generated | Rising | Brand signature, series, a reason to want the next one |

### Diagnose before changing anything
Low views don’t automatically mean a bad script. Work out which of these is the cause, in this order, using the evidence:
1. **Recommendation eligibility:** was anything sensitive (gore, self-harm, a real tragedy, a watermark, reused content)? Was reach to non-followers near zero?
2. **Topic selection:** a low 3-second hold *and* low shares across several hooks means the topic itself didn’t pull.
3. **Opening hook:** a low 3-second hold with a normal retention curve after it.
4. **Story pacing:** a steady slide or a cliff mid-video. Find the line.
5. **Voiceover delivery:** drops right after robotic or mispronounced lines (check `lexicon.mjs`, pace, pauses).
6. **Visual animation:** drops during static holds or unclear images.
7. **Editing and sound:** drops where the music masks the voice, or where reveals lack silence and a hit.

### Rules for learning from data
- **One reel isn’t evidence.** Views swing a lot on a small account. Judge a hook pattern, topic type or length only after **3–5 reels**.
- **Change one variable at a time** (hook pattern, *or* length, *or* topic type), so the result means something.
- **Length test:** make one story in a 60–75 s and a 120 s version and post both as Trial Reels. If the long version wins on **average seconds watched and shares** in 3 tests, 120 s becomes the default for stories that earn it.
- **No repeats:** before writing, check the log for recently used plots, reveals, opening sentences and twists. Don’t reuse them.
- **Repeat the winners:** the top hook patterns and categories get more slots next week.

### Reel log
| Date | Reel | Category | Hook pattern | Length | 3-second hold | Average watch (s / %) | Views | Shares/reach | Saves/reach | Follows | Biggest drop (s) | Diagnosis |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | | | | | |

## 12. Output format: when the user gives a topic
**0. Data check:** a short summary of what the reel log (§11) says: winning patterns, recent drop-off causes, what not to repeat. If there’s no data yet, say so.

**A. Topic shortlist and concept:** 10 topics scored (§2), the top 3, and why the winner deserves production. Then the concept in 2–3 sentences, plus the one-sentence impossible premise. **Length decision:** 60–75 s, or 120 s with the §4 test passed.

**B. Five hooks** from different patterns (§3), each with opening voiceover, first-frame visual, on-screen text and estimated duration. Pick one and say why in one line; name the Trial Reel runner-up.

**C. Script as a `LINES` table:**

| id | voice | text (Hindi) | gap | visual (what is drawn, camera) | sfx |
|---|---|---|---|---|---|

Word count and estimated duration below the table. The plant, twist and loop must be marked.

**D. Shots and scenes:** map line ids to scene functions (`SCENES`), the setting (§6), the motif object and the reveal choreography moments.

**E. Voices and lexicon:** the `voices` map (speaker, pace, fx) and any new `LEXICON` entries.

**F. Packaging:** cover title (3 options), caption with keywords, 3–5 hashtags, pinned-comment question.

**G. QC scorecard:** §13, every item ticked. If any item fails, fix it before writing code.

(For external AI video tools only: add per-scene image prompts with a fixed character sheet. Not needed for our pipeline.)

## 13. Quality checklist
**Script**
- [ ] The hook is 14 words or fewer, has a contradiction, broken rule or stakes, and opens a question
- [ ] Hook image, on-screen text and voice all land in the first 2 s
- [ ] The word count is within budget for the chosen length (§4); a 120 s reel passed the “earns it” test
- [ ] Every line climbs the escalation ladder. No filler.
- [ ] Re-hooks: one at about 40–50 % (60–75 s), or one every 25–30 s (120 s)
- [ ] The clue is planted before the twist. The twist is surprising and logical, or there is deliberately no twist because the story is stronger without one.
- [ ] Characters have motives. It feels like one short film, not separate scary moments.
- [ ] No plot, reveal, opening sentence or twist repeated from recent reels (§11 log)
- [ ] The ending is 6 s or less and loops or stings. The question is specific.
- [ ] Would I send this to a friend? Would I stop scrolling for frame 1?

**Production**
- [ ] One house style. The motif object appears at the start, middle and end.
- [ ] Brand signature present: cover template, first-second sound, closing line, `@unfiltered.80s` handle visible and not colliding with any overlay (§1)
- [ ] Something visual changes every 2–3 s. Snap zoom used twice at most.
- [ ] Silence before every reveal. The voice is clear on phone speakers.
- [ ] Numbers and English words are in `lexicon.mjs`.
- [ ] Text is inside the safe zone. Cover equals the first frame.

**Truth and safety**
- [ ] Real cases: sources listed in the story file’s header comment, with verified facts, disputed claims and dramatization separated
- [ ] No gore, self-harm or real-victim exploitation

## 14. Worked example: Room 217, before and after
- **Before:** about 400 words, 2–3 min, opens with “क्या हो अगर, किसी होटल में चेक-इन करते समय…”, the scariest image arrives at about 90 s, filler lines in the room description.
- **After:**
  - **Hook:** pattern 1, “कमरा 217 में बाथरूम है ही नहीं… तो रात 12 बजे उसका दरवाज़ा किसने खटखटाया?”, on a frame with the shadow under the door and red text.
  - **Plant:** the water under the door, and the old man’s line “एक बात याद रखना”.
  - **Cut:** big room, bed and almirah list, laugh and joke, morning recap.
  - **Re-hook:** your own voice behind the door, at about 45 %.
  - **Twist:** “217 में बाथरूम है ही नहीं” over the phone, then the door opens onto reception and the other you.
  - **Loop:** “रात 12 बजे के बाद, बाथरूम का दरवाज़ा मत खोलना।”
  - **Question:** “आप दरवाज़ा खोलते? 1 = हाँ, 2 = ना.” About 150 words, about 65 s.
