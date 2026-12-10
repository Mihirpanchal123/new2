# THE 48 LAWS OF POWER: series bible

48 episodes, one law each. Landscape 16:9, **no voiceover** (text cards + speech scrolls), music + SFX,
**ends on a moral card** (never a question), up to ~2 min, @unfiltered.80s handle top-left.
Source: Robert Greene, *The 48 Laws of Power* (1998). Each law's history story comes from the book's own
"Transgression" or "Observance" examples, retold. Brand framing: **"Learn the game so nobody plays you."**
The series shows how power works and how to spot it being used on you. It never cheers on cruelty.

Script files:
- `law01-12.md`, `law13-24.md`, `law25-36.md`, `law37-48.md` (this folder).
- Law 1 below is the worked example every other script follows.

---

## 1. Animation research: which style fits this series

**What competitors do** (search, Dec 2026):
- The best-known animated Greene channel is **illacertus** (~560K subs, May 2025 snapshot). It makes long animated
  versions of Greene's books about "power & history".
- Faceless philosophy and stoicism channels mostly use **public-domain classical paintings / dark academia imagery** with
  slow zooms (Einzelgänger is the best-known stoicism channel).
- Explainer vendors claim **whiteboard** has the strongest retention evidence, but it lacks visual variety over long
  runtimes and is vendor-sourced. Motion graphics help retention only when they show what the viewer needs *at that moment*.
- Simple, readable characters let viewers follow the story. Heavy detail pulls attention away from the narrative.
- **Silhouette animation** (backlit cut-outs; Lotte Reiniger is the classic) gives shadows extra narrative weight.
  In wayang shadow theatre, the puppeteer controlling the figures is itself read as *power over people*.

**What's wrong with our current animation** (honest audit of reels 1–8):
1. **Characters too small.** In wide shots faces are unreadable, and emotion is lost.
2. **Faces carry everything.** Our rig's faces are small and stiff, so when the face can't be read the scene dies.
3. **Flat, generic rooms** (wall + window + floor in every scene) with little depth or atmosphere.
4. **Modern office look.** It can't do Versailles, Rome, the Ming court or Renaissance Italy, where most of the book's stories happen.

**Options compared**

| Style | Fit for 48 Laws | Works in our code pipeline? | Verdict |
|---|---|---|---|
| Current cel-shaded (adult.mjs) | Modern stories only, weak for history | Yes | ✗ problems above |
| Whiteboard / stick figure | Cheap feel; user dropped chalk | Yes | ✗ |
| Classical paintings + slow zoom | Very on-theme, but every faceless channel does it | Needs image generation / licensing | ✗ copycat, not animation |
| Chibi / comedy cartoon (Oversimplified-like) | Fun, but undercuts "power and danger" | Yes | ✗ wrong tone |
| **Shadow-theatre silhouettes** | **Perfect:** power = puppetry, manipulation = shadows; any era via costume outline | **Yes.** Silhouettes are fills and outlines, our strength; no face problem | ✓ **winner** |

### ✓ Recommended: "SHADOW COURT" style

Shadow-theatre silhouettes on a glowing paper screen, framed like a stage, with a chessboard as the series motif.

- **The screen:** a backlit parchment screen (amber → deep crimson radial glow, paper-fibre texture), inside an **ornate
  cut-paper frame** (filigree corners, a curtain edge). It's the "stage" of every historical story.
- **Characters:** solid **near-black silhouettes** (#0d0a0f) with a thin warm rim-light. They are identified instantly by
  outline:
  - crown, powdered wig, plume hat, turban, toga, crown of laurel, armour, gown, cape, sword, cane, fan;
  - **big:** a figure fills **55–80 % of the frame height** in story beats;
  - emotion through **posture** (bow, puff-up chest, recoil, slump) and **one detail**: a small glowing eye-slit
    (white = innocent, **gold = scheming**, red = threat) used only at key moments.
- **One accent colour per object, nothing else coloured:**
  - **gold** (#d4a24c) = power objects (crown, coins, ring, seal, the law title);
  - **crimson** (#b3262e) = danger, betrayal, the fall;
  - **teal** (#2a9d8f) = the modern lesson and the "how to protect yourself" beat.
- **Modern segment:** the *same* silhouette technique on a **cold steel-blue screen**. The only colour is phone, laptop and
  window glow. Our recurring modern character is **Aarav** (wavy-hair silhouette; the channel's face). This keeps the
  series consistent: history and today use one language.
- **Depth:** 3–4 parallax layers on every shot:
  - **foreground** silhouette (pillar, curtain, chandelier, balustrade) moving fastest, slightly blurred;
  - mid characters;
  - background architecture cut-outs (Versailles windows, domes, palace columns, a skyline);
  - the glowing screen.
- **Motion:** puppet-like articulated limbs (reuse the adult.mjs `joints()` rig geometry, drawn as silhouettes) with
  anticipation and overshoot. Paper edges "boil" at 12 fps, dust drifts in light beams, candles flicker.
- **Camera:** slow dolly-ins, side-trucks with parallax, an **impact zoom only on the reveal**, rack-focus (blur the
  foreground layer).
- **Transitions:** curtain sweep, ink-blot spread, a **chess piece sliding** across the board (chapter change),
  a burn-through of the paper (the fall).
- **Typography:**
  - Law titles in a **serif** (Palatino Linotype / Georgia bold), gold, engraved with a roman numeral: "LAW I".
  - Dialogue sits on **parchment scrolls / cut-paper cartouches**, not modern bubbles.
  - Narration sits on dark engraved plaques.
  - Modern segment: clean sans (Segoe UI) bubbles, as in reels 1–8.
- **Sound: dark baroque.**
  - harpsichord-like plucks, a low string pad and a slow pulse in **harmonic minor** (audio.mjs: `scale: 'harmonic'`, `pulse: true`);
  - SFX: quill scratch, wax-seal stamp, coin clink, crowd murmur, heavy door, sword ring, fire crackle;
  - **signature:** a chess-piece **clack + low gong** on every law title.
- **Series motif / brand:**
  - Every episode **opens on the chessboard** (characters appear as pieces, then become silhouettes).
  - It **closes with the law engraved on a gold plaque**, then the moral.
  - A corner counter "LAW 1 / 48".
- **Why it will look better than reels 1–8:**
  - big readable shapes;
  - no reliance on tiny faces;
  - real depth;
  - era flexibility;
  - a look no competitor in this niche uses.
- **Build note:** a new art kit `shadowkit.mjs` with:
  - `silhouette(c, P)`: the rig drawn as filled shapes + costume parts;
  - `stage()`;
  - `parallax layers`;
  - `scroll()` / `plaque()` text;
  - `chessboard()`;
  - transitions.
  Make 3 style-test frames first for approval.

---

## 2. Episode template (every law follows this beat map, ~100–118 s)

| # | Beat | Time | Job |
|---|---|---|---|
| 1 | **Cold open / hook** | 0–6 s | The most shocking moment of the story, shown first (end-state). One card, ≤ 12 words: "HE THREW THE GREATEST PARTY IN FRANCE. 19 DAYS LATER, HE WAS IN PRISON." |
| 2 | **Law title** | 6–10 s | Chessboard; a piece slides; clack + gong. "LAW I" + the law in gold serif. Counter "1 / 48". |
| 3 | **History story** | 10–55 s | The book's Transgression (or Observance) story as a shadow play, 6–9 beats: who, setting, the move, the turn, the consequence. Real names, places, dates. A re-hook card at ~30 s. |
| 4 | **Modern example** | 55–82 s | The same law today with Aarav (office, friends, family, social media, startup, college), 4–6 beats. It must feel like "this happened to me". |
| 5 | **Why it works** | 82–94 s | The psychology in 2–3 short cards (the "Keys to Power"). |
| 6 | **Reversal / protect yourself** | 94–106 s | When the law does NOT apply (the book's "Reversal"), or how to spot someone using it on you. Teal. |
| 7 | **Plaque + moral** | 106–118 s | The law engraved on a gold plaque → **MORAL OF THE STORY** card (one or two lines) → fade to black. No question. |

**Writing rules:**
- Text-only, no narration. Hold time = **0.9 s + 0.3 s per word**; a card is at most **12 words**; dialogue is at most 9 words.
- Something visible changes every 2–3 s. Each beat names its visual, camera move and SFX.
- **Accuracy:** keep real names, dates and outcomes from history. Mark invented dialogue or details "(dramatized)". If a
  claim is disputed, soften it ("legend says…").
- **Safety:** no gore. Executions, poison and violence are implied (a shadow falls, a candle goes out, a door shuts).
  The modern segment never teaches cruelty. It shows the law, and the reversal teaches protection or ethics.
- **Morals** are wise, not cynical: "Shine, but never at the expense of the one holding the ladder."
- **Variety:** rotate modern settings (office, college, family business, friendship, relationship, startup, influencer,
  politics-lite, sports team). Don't use the office twice in a row.

---

## 3. Worked example: LAW 1 · NEVER OUTSHINE THE MASTER (~112 s)

**History (book's Transgression):**
- Nicolas Fouquet, Louis XIV's finance minister, opened his new château **Vaux-le-Vicomte** with a fête for the king on
  **17 August 1661**: a new Molière play, fireworks, and a feast by the chef Vatel.
- The king was humiliated by a subject's splendour. **Fouquet was arrested by d'Artagnan on 5 September 1661** (19 days
  later) and imprisoned for life (Pignerol; he died there in 1680).
- Louis hired Fouquet's architect, painter and gardener (Le Vau, Le Brun, Le Nôtre) to build **Versailles**.

**Observance (book):** Galileo named Jupiter's moons the "Medicean Stars" after the Medici and won a court post.

**Cast:**
- Louis XIV: long curled wig, high heels, cane, sun emblem.
- Fouquet: shorter wig, broad lace collar, hand on hip.
- D'Artagnan: plumed musketeer hat, cape, sword.
- Modern: Aarav, his manager Mehta sir (neat hair, tie), and the CEO.

| Time | On-screen text | Visual (shadow-court style) | Camera / transition | SFX / music |
|---|---|---|---|---|
| 0.0 | HE THREW THE GREATEST PARTY IN **FRANCE.** | Fireworks burst in gold over a huge château silhouette. Crowd silhouettes cheer. | slow dolly-in | firework thumps, crowd |
| 2.8 | 19 DAYS LATER, HE WAS IN **PRISON.** | Hard cut: a single barred window, crimson light, one figure sitting with head bowed. | snap zoom | prison door slam |
| 5.8 | — | Chessboard from above. A gold **king** piece; a **bishop** piece slides in front of it… too close. | top-down | clack |
| 7.0 | **LAW I** · NEVER OUTSHINE THE **MASTER** | Engraved gold title. Counter "1 / 48". | hold | gong |
| 10.4 | **FRANCE, 1661.** | Paper screen glows amber. Silhouette of Louis XIV, 22, on a throne: sun emblem in gold behind him. | truck right | harpsichord theme starts |
| 13.0 | THE YOUNG KING **LOUIS XIV.** | Louis taps his cane. Courtiers bow in a row (parallax pillars in front). | | |
| 15.6 | HIS FINANCE MINISTER: **NICOLAS FOUQUET.** | Fouquet enters, bows a little too briefly, a sly gold eye-glint. | | |
| 18.6 | FOUQUET WANTED TO BE THE KING'S **FAVOURITE.** | Fouquet whispers to a courtier, gestures at plans for a château. | | quill scratch |
| 21.4 | SO HE BUILT THE MOST BEAUTIFUL CHÂTEAU IN **FRANCE.** | Time-lapse: the Vaux-le-Vicomte silhouette rises (dome, gardens, fountains), gold windows lighting up. | wide, pull-out | building rumble, chime |
| 24.8 | **17 AUGUST 1661.** HE INVITED THE KING. | Carriages arrive; Louis steps out, looks up at the dome. | low angle | hooves, crowd |
| 27.6 | Scroll: "A NEW PLAY BY **MOLIÈRE.**" | Stage within the stage: tiny actors bow. | quick cuts | applause |
| 29.4 | Scroll: "A FEAST BY **VATEL.**" | Long table, gold plates, a parade of dishes. | | clinks |
| 31.2 | Scroll: "**FIREWORKS** OVER THE GARDENS." | Gold bursts. Fouquet beams beside the king. | | fireworks |
| 33.6 | (re-hook) EVERYONE WAS **AMAZED.** | Crowd silhouettes applaud Fouquet, not the king. | push in | applause swells |
| 36.0 | EXCEPT **ONE MAN.** | Close on Louis: the only figure not clapping. His eye-slit turns **red**. | impact zoom | music drops out, silence 0.8 s |
| 39.4 | Louis (thought): "A SERVANT LIVES BETTER THAN **ME?**" | Louis's grip tightens on his cane. | | low drone |
| 42.4 | **19 DAYS LATER…** | Ink-blot transition. Night street in Nantes. | ink spread | clock ticks |
| 44.6 | — | D'Artagnan (plumed hat, cape) steps out of the shadows and blocks Fouquet's path. | | sword ring |
| 46.4 | D'Artagnan: "IN THE NAME OF THE **KING.**" | Fouquet's hand drops. Guards surround him. | | crowd gasp |
| 49.0 | ARRESTED. PRISON FOR **LIFE.** | Barred window again; years flicker on the wall: 1661… 1670… 1680. | burn-through | slow toll |
| 52.6 | AND THE KING HIRED HIS ARCHITECTS… TO BUILD **VERSAILLES.** | Fouquet's château dissolves; Versailles rises bigger, gold. Louis stands before it, triumphant. | pull-out | swell |
| 56.4 | **TODAY.** | Chess piece slide transition; the screen turns cold steel-blue: an office. | chess wipe | modern pulse |
| 58.6 | — | Aarav (silhouette, wavy hair) in a glass meeting room. His manager Mehta sir presents to the CEO. | truck | office hum |
| 60.6 | — | Mehta sir fumbles a number on the slide. | | |
| 61.8 | Aarav: "ACTUALLY SIR, IT'S 18%, NOT 12. AND I'VE **FIXED** THE PLAN." | Aarav stands and takes over the slide. The CEO nods, impressed. | push in | |
| 65.4 | — | Mehta sir's silhouette goes still; a **red** eye-slit. | impact zoom | heartbeat |
| 67.4 | **3 MONTHS LATER.** | Aarav's desk: no new projects, meetings without him. His calendar is empty. | slow push | clock ticks |
| 70.6 | HE WAS RIGHT. AND HE **LOST.** | Aarav alone at his desk. Through the glass, Mehta sir laughs with the team. | | |
| 73.4 | — | **The other way:** rewind effect. Same meeting. Aarav slips Mehta sir a note: "18%?" | rewind smear | tape rewind |
| 75.4 | Mehta sir: "…**18%**, AND AARAV HELPED ME BUILD THIS." | Mehta sir corrects himself and credits him. CEO nods at both. | | chime |
| 78.4 | — | Mehta sir pats Aarav's shoulder; next shot: Aarav leading a project. | | warm pulse |
| 81.4 | WHY IT WORKS: | Plaque appears. | | |
| 82.8 | PEOPLE ABOVE YOU NEED TO FEEL **SUPERIOR.** | The master piece on the chessboard grows; the pawn shrinks. | | |
| 85.6 | OUTSHINE THEM AND YOU TRIGGER **FEAR,** NOT GRATITUDE. | Fouquet's château burns gold → crimson. | | |
| 89.2 | MAKE THEM LOOK BRILLIANT, AND THEY'LL **LIFT** YOU. | Galileo silhouette with a telescope; four tiny gold stars: "the MEDICEAN STARS". He bows to the Medici. | | sparkle |
| 93.6 | **REVERSAL:** IF YOUR MASTER IS WEAK AND FALLING… DON'T PROP HIM UP. | Teal. A crumbling throne. | | |
| 97.6 | AND IF SOMEONE KEEPS MAKING YOU FEEL SMALL… **NOTICE** IT. | Aarav sees his own long shadow shrink under a bigger one. | | |
| 101.4 | — | The law engraved on a gold plaque: LAW I · NEVER OUTSHINE THE MASTER. | slow push | gong |
| 104.0 | **MORAL OF THE STORY:** SHINE, BUT NEVER AT THE EXPENSE OF THE ONE **HOLDING THE LADDER.** | Moral card; Aarav climbing a ladder, his manager steadying it. | | moral chord |
| ~112 | (fade to black) | | | |

(Dramatized: Louis's thought line, the modern scene, the exact arrest dialogue.)
