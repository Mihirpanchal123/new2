# Psychology text reels, batch 2: Reels 4, 3, 7, 8 (detailed rewrites, ~2 min each)

Same format as Reel 1 (`stories/spsych1.mjs`):
- **Landscape 16:9, no voiceover.** Words are text cards (centred narration) and speech or thought bubbles (dialogue).
- Light piano music that drops out at the twist and comes back warm. Purposeful SFX.
- **Ends on a simple MORAL card ("MORAL OF THE STORY"). No question, no "comment below".**
- @unfiltered.80s handle top-left on every frame. Shared kit: `tools/psych-reels/textkit.mjs`.
- Hold time for any card or bubble: **0.9 s + 0.3 s per word** (minimum 1.6 s). Something moves every 2–3 s.
- Colours: **coral** = hurtful words, **teal** = kind or healing words, **amber** = time jumps and key words.
  The past or a memory is drawn in a cold, slightly desaturated grade; the healed present is warm.

| Reel | File | Length | Twist / payoff |
|---|---|---|---|
| 4 | `stories/spsych4.mjs` | ~112 s | 25 years later, Aarav says his father's exact words while his own son watches |
| 3 | `stories/spsych3.mjs` | ~116 s | Five little Aaravs (one from each memory) stand behind the adult; he tells them they're safe |
| 7 | `stories/spsych7.mjs` | ~114 s | Her "late" reply is harmless; his fear belonged to an 8-year-old at a window |
| 8 | `stories/spsych8.mjs` | ~114 s | 20 years later, Aarav says the same 4 words to his own daughter |

---

## Reel 4: HIS SON WAS WATCHING (~112 s)

**Cast:**
- **Papa** (40s, kind, calm; light moustache, olive kurta-shirt) and **Little Aarav** (7–8, `KID` style).
- **Raju** the waiter (young, thin, white uniform shirt with a name badge) and the **manager** (heavy-set, red tie).
- An **auto driver** (khaki uniform) and **Bahadur** the watchman (grey uniform, cap) with his daughter **Pinky** (8, pigtails).
- Later: **adult Aarav** (default style), his son **Vihaan** (`SON` style), **Grandpa** (the same Papa, grey hair and glasses)
  and a new young waiter **Sunny**.

**Recurring device:** a small **eye icon counter** top-right ("👁 1", "👁 2"…). It ticks up and pops each time
Little Aarav watches his father do something. It shows 5 by the end of Act 1. In Act 2 it reappears over **Vihaan** and starts again at 1.

| Time | On-screen text | Visual | SFX / music |
|---|---|---|---|
| 0.0 | HIS SON WAS **WATCHING.** | Extreme close-up: Little Aarav's big eyes reflecting restaurant lights. Slow pull-back to a family restaurant (warm lamps, wooden tables, menu card stand). | signature piano note; soft restaurant murmur |
| 2.6 | EVERY. SINGLE. **THING.** | Pull back further: Papa and Little Aarav at a table by the window. | |
| 5.0 | — | Raju the waiter carries a tray with 2 steel glasses of water, trips on a chair leg. | whoosh |
| 5.8 | — | Water splashes all over Papa's shirt. Glasses clatter. Every customer turns. Murmur cuts. | splash, metal clatter, silence |
| 7.0 | Manager: "**RAJU!** WHAT IS THIS?!" | The manager storms over, finger raised. Raju shrinks, hands folded, trembling. | hit |
| 9.6 | Raju: "SORRY SAHAB… SORRY…" | Close on Raju's shaking hands. | |
| 11.6 | Papa: "ARRE, KOI BAAT **NAHI**." | Papa raises a calm palm to the manager, laughs, dabs his shirt. | soft chime |
| 13.8 | Papa: "IT'S JUST WATER. ARE **YOU** OKAY?" | He hands Raju a napkin. Raju blinks, surprised. | |
| 16.2 | 👁 1 | Cut to Little Aarav's eyes, watching. Counter pops in top-right. | pop |
| 17.4 | — | Later. The bill arrives on a small steel plate. Papa leans to read Raju's name badge. | paper |
| 19.0 | Papa: "THANK YOU, **RAJU** BHAIYA." | Papa leaves a tip and looks Raju in the eye. Raju breaks into a real smile. | coins |
| 21.4 | 👁 2 | Little Aarav watches. | pop |
| 22.6 | — | **Parking lot, evening.** They walk to their small hatchback. An auto-rickshaw reverses and scrapes the car door. | scrape, thud |
| 24.4 | Driver: "SORRY SAHAB! **MY FAULT!** PLEASE…" | The driver jumps out, terrified, hands folded. Little Aarav hides behind Papa's leg. | |
| 27.0 | Papa: "ARE YOU **HURT**?" | Papa checks the driver first (a hand on his shoulder), only then glances at the car. | |
| 29.0 | Papa: "IT'S A SCRATCH. **YOU'RE** OKAY. THAT'S WHAT MATTERS." | The driver exhales. Papa waves him off kindly. | chime |
| 32.2 | 👁 3 | Little Aarav watches from behind Papa's leg. | pop |
| 33.4 | — | **Night.** Papa sits alone in the parked car outside home. Phone screen: "Client: **DEAL CANCELLED.**" | phone buzz |
| 35.0 | — | He drops his head on the steering wheel. Then one slow, deep breath. A small "breathe" circle grows and shrinks. | low pad |
| 37.6 | — | He walks in. Little Aarav runs to him holding a paper rocket. | run |
| 38.6 | Papa: "BAD DAY AT WORK. **NOT YOUR FAULT.**" | Papa kneels to Aarav's height. | |
| 41.0 | Papa: "NOW TELL ME ABOUT **YOURS.**" | He takes the paper rocket and flies it with a whoosh. Aarav giggles. | whoosh, giggle |
| 43.4 | 👁 4 | Little Aarav watches, smiling. | pop |
| 44.6 | — | **Building gate, next evening.** Pinky sits on the steps by the watchman's cabin, crying over a maths notebook. "7 × 8 = ?" circled in red. | |
| 46.2 | Bahadur: "SAHAB, SORRY, SHE'S **SLOW**…" | Bahadur, embarrassed, tries to hurry her away. | |
| 48.4 | Papa: "SHE'S NOT SLOW. SHE NEEDS **TIME.**" | Papa sits down on the steps beside Pinky in his office clothes. | |
| 50.8 | Papa: "7 × 8… LET'S COUNT **TOGETHER.**" | Fingers counting. Pinky writes "56". A big tick. She beams. Bahadur takes off his cap, moved. | scribble, sparkle |
| 53.6 | 👁 5 | Little Aarav watches from the gate. | pop |
| 54.8 | HE NEVER GAVE A SINGLE **LECTURE.** | The 5 moments fly in as polaroids around Little Aarav: napkin, badge, auto, rocket, notebook. | paper flutter |
| 57.6 | BUT HIS SON SAW **EVERYTHING.** | The polaroids settle. Push into the boy's eyes. | swell |
| 60.2 | **25 YEARS LATER** | Illustrated amber wipe. The same restaurant, older paint, a new menu board. | whoosh, clock ticks |
| 62.8 | — | **Adult Aarav** at the SAME window table with his son **Vihaan** (6). Grandpa (grey hair, glasses) sits beside them. | murmur |
| 64.8 | — | A young waiter, **Sunny**, trips. Water all over Aarav's shirt. | splash |
| 65.8 | Manager: "**OYE!** WHAT IS—" | A new manager rushes in, finger up. | hit |
| 67.6 | (silence 0.8 s) | Vihaan's big eyes look up at his father. Grandpa looks at Aarav too. Slow push-in on Aarav's face. | music drops out |
| 68.6 | Aarav: "ARRE, KOI BAAT **NAHI**." | Aarav raises a calm palm, laughs, takes a napkin, exactly like his father did. | chime |
| 71.0 | Aarav: "IT'S JUST WATER. ARE **YOU** OKAY?" | Sunny exhales and smiles. | |
| 73.4 | — | At the bill, Aarav leans in to read the badge. | |
| 74.4 | Aarav: "THANK YOU, **SUNNY** BHAIYA." | Grandpa watches, eyes wet, a small proud smile. He pats Aarav's hand once. | piano returns, warm |
| 77.0 | — | Close-up: Vihaan's eyes, watching. **Match cut** to Little Aarav's eyes from frame 1, then back to Vihaan. | |
| 79.0 | 👁 1 | The counter reappears top-right, over Vihaan this time. | pop |
| 80.2 | AND NOW… HIS SON IS **WATCHING.** | Slow pull-out through the restaurant window: three generations at one table. | swell |
| 83.6 | — | Outside: Vihaan helps a street kid pick up spilled marbles. Aarav and Grandpa watch from the door. | sparkle |
| 86.0 | THE LESSON KEPT **GOING.** | Hold on the three of them. | |
| 88.6 | **MORAL OF THE STORY** card: | | moral piano |
| | KIDS DON'T DO WHAT YOU **SAY.** / THEY DO WHAT YOU **DO.** | Navy-to-warm card. A small art of Vihaan and Little Aarav standing side by side (same pose). | |
| ~95 | (fade to black) | | |

> Extend the restaurant and gate beats slightly to land near 105–112 s (hold the 5-polaroid collage and the
> three-generation pull-out longer; add the auto driver waving thanks as he leaves).

---

## Reel 3: IF YOU SAY SORRY FOR EVERYTHING (~116 s)

**Cast:**
- **Adult Aarav** (default style) and his friend **Kabir** (curly hair, grey tee).
- **Little Aarav** (`KID`), **Papa** (strict, `PAPA` style) and **Mummy** (`MUMMY`).
- The **boss** (`BOSS`) and a **barista** (apron, cap).

**Device:** each habit gets a chapter tag top-right, "HABIT 1/5", and then:
- **Adult scene** (warm-ish present).
- **Match cut** to the childhood memory, with the same pose and angle. The memory is drawn inside a cold, desaturated film frame with a slight flicker.
- **"WHAT HE LEARNED:" card** in coral.

| Time | On-screen text | Visual | SFX / music |
|---|---|---|---|
| 0.0 | — | Adult Aarav walks through his flat, bumps his knee on a dining chair. | thud |
| 0.8 | Aarav: "**SORRY!**" | …to the chair. He even pats it. | |
| 2.4 | IF YOU SAY **SORRY** FOR EVERYTHING… | Push-in on his face, realizing. | piano starts |
| 4.8 | …THIS IS FOR **YOU.** | | |
| 7.0 | **HABIT 1/5**: YOU APOLOGISE FOR **EXISTING.** | Tag in. A café: Aarav and Kabir at the counter. | café murmur |
| 9.6 | — | The barista hands Aarav a milky latte. His receipt says "BLACK COFFEE". | |
| 11.0 | Aarav: "OH! SORRY, SORRY. IT'S FINE. **MY** MISTAKE." | He takes the wrong drink, smiling too hard. | |
| 13.8 | Kabir: "BRO… IT WAS **HER** MISTAKE." | Kabir stares at him. Aarav freezes mid-sip. | |
| 16.2 | — (match cut) | The memory frame: Little Aarav at the dining table, homework. His pencil box slips and crashes to the floor. | clatter |
| 17.4 | Papa (off-screen TV chair): "CAN'T YOU DO ANYTHING **QUIETLY?!**" | Little Aarav shrinks: "sorry…" (tiny bubble). | hit |
| 20.2 | WHAT HE LEARNED: BEING NOTICED MEANS **TROUBLE.** | The memory frame fades. | |
| 23.4 | **HABIT 2/5**: YOU FEEL GUILTY FOR **RESTING.** | Sunday. Aarav on the sofa, TV on, feet up. | TV murmur |
| 26.0 | — | A wall clock ticks LOUD. He fidgets, glances at the sink full of dishes, then the dusty fan. | loud ticks |
| 28.0 | — | He jumps up and starts scrubbing dishes. The TV still plays to an empty sofa. | water |
| 29.6 | — (match cut) | Memory: Little Aarav lying on the sofa reading a comic, giggling. | |
| 31.0 | Mummy: "SITTING **IDLE** AGAIN? GO AND STUDY!" | She snatches the comic. He sits up straight. | hit |
| 33.6 | WHAT HE LEARNED: REST MUST BE **EARNED.** | | |
| 36.8 | **HABIT 3/5**: YOU SAY "I'M FINE" WHEN YOU'RE **NOT.** | Office. A colleague leans over the cubicle. | office hum |
| 39.6 | Colleague: "HEY, YOU **OKAY**?" | | |
| 41.2 | Aarav: "I'M **FINE!** 🙂" | Big thumbs up, big smile. | |
| 43.2 | — | Office washroom mirror: alone, he wipes his eyes, takes a breath, fixes the smile. | tap drip |
| 45.4 | — (match cut) | Memory: Little Aarav crying after losing a race (a medal-less ribbon in hand). | |
| 46.6 | Papa: "GO TO YOUR ROOM UNTIL YOU **STOP.**" | The door closes on him. He cries silently into his pillow. | door |
| 49.6 | WHAT HE LEARNED: FEELINGS SHOULD BE **HIDDEN.** | | |
| 52.8 | **RE-HOOK**: (no tag) "WAIT. IT GETS WORSE." | Quick zoom on adult Aarav's tired face. | impact |
| 55.0 | **HABIT 4/5**: YOU NEVER ASK FOR **HELP.** | Moving day. Aarav carries 4 stacked boxes up the stairs, wobbling. | steps, grunt |
| 57.8 | Kabir: "BRO, LET ME **HELP!**" | | |
| 59.4 | Aarav: "NO NO, I'VE **GOT** IT!" | The top box slips and crashes. Books everywhere. | crash |
| 61.6 | — (match cut) | Memory: 11 PM, Little Aarav alone with a half-built school volcano project, glue everywhere. | |
| 62.8 | Papa (not looking up from the laptop): "DON'T **BOTHER** ME. DO IT YOURSELF." | | hit |
| 65.6 | WHAT HE LEARNED: NEEDING HELP MEANS BEING A **BURDEN.** | | |
| 69.2 | **HABIT 5/5**: YOU READ EVERY FACE FOR **DANGER.** | Office. The boss, at his own desk, sighs loudly at his screen. | sigh |
| 71.8 | — | Aarav's thought clouds stack up fast: "IS HE ANGRY?" / "DID I MESS UP?" / "AM I GETTING **FIRED?**" | heartbeat |
| 75.0 | Boss: "UGH. THIS **WI-FI** IS SO SLOW." | Aarav deflates. | comic pop |
| 77.2 | — (match cut) | Memory: Little Aarav at homework. The sound of a key in the front door. He goes stiff, listening: heavy footsteps or light? | key jingle, steps |
| 80.0 | WHAT HE LEARNED: WATCH EVERY MOOD. **STAY SAFE.** | | |
| 83.2 | (silence 0.8 s) | Night. Adult Aarav sits on the edge of his bed in the dark. | music out |
| 84.0 | — | One by one, **five Little Aaravs** fade in behind him in a row, each holding the prop from his memory (pencil box, comic, pillow, volcano, homework). | soft bell ×5 |
| 87.6 | THESE AREN'T YOUR **PERSONALITY.** | Aarav turns and sees them. | |
| 90.4 | THEY'RE HOW A LITTLE BOY **SURVIVED.** | The little Aaravs look up at him. | |
| 93.2 | — | Adult Aarav kneels in front of the first one and puts a hand on his shoulder. | |
| 94.4 | Aarav: "YOU'RE **SAFE** NOW." | | warm chime |
| 96.6 | — | Warm light spreads. The five boys smile and dissolve into amber sparkles one by one. | sparkles, music returns |
| 99.6 | **SUNDAY.** | The sofa again. The TV is on and the clock ticks. He starts to get up… | ticks |
| 101.6 | — | …stops, leans back, puts his feet up, closes his eyes and smiles. | |
| 103.0 | HE **STAYED.** | | swell |
| 105.6 | **MORAL OF THE STORY**: THOSE HABITS ONCE **PROTECTED** YOU. / YOU'RE ALLOWED TO **UNLEARN** THEM. | Art: adult Aarav relaxed on the sofa. | moral piano |
| ~112–116 | (fade to black) | | |

Soft-language note: "how a little boy survived" is not a diagnosis. Show **no hitting**: only voices, closed doors and silence.

---

## Reel 7: SHE TOOK 2 HOURS TO REPLY (~114 s)

**Cast:**
- **Aarav** (default) and **Riya** (his girlfriend; long hair, coral jacket, cream top).
- **Little Aarav** (8, `KID`), his **Papa** (suitcase, raincoat) and **Mummy**.

**Devices:**
- **A clock HUD** top-right: "6:02 PM" in the present, ticking forward and pulsing coral as the hours pass.
- **A phone UI** for chats (`phone()` + `chat()` from adult.mjs, landscape-friendly size).
- The memory is a cold, rainy, desaturated window scene.

| Time | On-screen text | Visual | SFX / music |
|---|---|---|---|
| 0.0 | — | Phone close-up in Aarav's hand. Chat "Riya ❤️". His message: "free tonight? 🙂". Under it: **Seen 6:02 PM**. | phone tap |
| 1.8 | SHE TOOK 2 HOURS TO **REPLY.** | Clock HUD: 6:02 PM. | |
| 4.2 | HE HAD ALREADY PLANNED THE **BREAKUP.** | Pull back: Aarav on his bed, staring. | piano starts, low |
| 7.0 | — | HUD 6:15. He puts the phone face-down. Picks it up again 1 s later. | tick |
| 9.0 | — | He types "is everything ok?" …and deletes it letter by letter. | typing, backspace |
| 11.8 | — | HUD 6:40. Instagram: Riya's profile, "Active 2m ago". His eyes narrow. | notif |
| 13.6 | Thought: "SHE'S **BORED** OF ME." | Thought clouds start to stack. | heartbeat |
| 15.6 | Thought: "SHE FOUND SOMEONE **BETTER.**" | | |
| 17.6 | Thought: "I **KNEW** THIS WOULD HAPPEN." | He paces the room. HUD 7:15 pulses coral. | |
| 20.0 | — | He types a long draft: "it's fine. i get it. you don't have to explain. bye." His thumb hovers over SEND. | typing |
| 23.4 | (beat) | HUD 7:30. Freeze on the thumb. | music thins |
| 24.6 | BUT THIS FEAR IS **OLD.** | Rain drops slide down the screen; the phone glass becomes a window pane. **Match cut** into the memory. | rain |
| 27.0 | **20 YEARS EARLIER** | Memory (cold, rainy): Little Aarav at the window. Papa at the door with a suitcase and raincoat. Mummy in the background, arms crossed. | rain, low drone |
| 29.6 | Papa: "I'LL BE BACK **SOON**, BETA." | Papa ruffles his hair and leaves. The door closes. | door |
| 32.2 | — | Every evening, the same window: Little Aarav waits as calendar pages fly off the wall (JAN, FEB, MAR…). | paper flips, clock ticks |
| 35.0 | — | His birthday: a cake with candles burned all the way down, one empty chair. | |
| 37.0 | "SOON" TOOK **3 YEARS.** | | |
| 39.6 | HE WAS 8 WHEN HE LEARNED: PEOPLE YOU LOVE **LEAVE.** | Hold on the boy at the fogged window. He draws a sad face in the fog. | single piano note |
| 43.6 | **AND NOW, AT 28…** | Back to the present, a few weeks earlier. Cosy café, warm. | whoosh |
| 46.0 | Riya: "AARAV… WE NEED TO **TALK.**" | Aarav's heart-pound shake, sweat drop. | heartbeat |
| 48.6 | Riya: "…ABOUT WHICH **MOVIE** TONIGHT 😂" | She holds up two movie tickets. He laughs, but his hand is shaking. | comic pop |
| 51.4 | — | Car at night. Riya is quiet, looking out of the window. | car hum |
| 52.6 | Aarav: "DID I DO SOMETHING **WRONG?**" | | |
| 54.6 | Riya: "NOTHING! JUST A **HEADACHE.**" | She squeezes his hand. He still looks worried. | |
| 57.0 | — | Riya's doorstep. She smiles at him. | |
| 58.0 | Riya: "I **LOVE** YOU." | | |
| 59.6 | Aarav: "HAHA… OK! **PIZZA** TOMORROW?" | He jokes it off, waves and walks away fast. Her smile fades a little. | |
| 62.4 | HE PUSHES PEOPLE AWAY… | His footsteps speed up. **Match cut:** the door closing on Little Aarav. | door |
| 64.8 | …**BEFORE** THEY CAN LEAVE. | | |
| 67.4 | **8:02 PM** | Back to tonight. The draft is still on screen. His thumb lowers onto SEND… | music out |
| 69.6 | (silence 0.8 s) | BUZZ. The phone lights up. | buzz |
| 70.4 | Riya: "SORRY!! PHONE DIED IN THE **METRO** 😅" | Message 1 slides in. | notif |
| 72.6 | Riya: "DINNER AT 8:30? I'M BRINGING YOUR FAV **MOMOS** 🥟" | Message 2. | notif |
| 75.4 | — | Aarav stares, then laughs at himself and covers his face. | soft laugh |
| 77.0 | — | He deletes the breakup draft letter by letter. | backspace |
| 79.0 | — | The phone screen goes dark for a second. In the black glass: **the reflection of Little Aarav at the window.** | single bell |
| 81.4 | IT WAS NEVER ABOUT **HER.** | Aarav looks at the reflection. | piano returns |
| 84.0 | IT WAS ABOUT A BOY AT A **WINDOW.** | The reflection boy wipes the fog away and smiles. | |
| 87.0 | — | Aarav types: "dinner. 8:30. ❤️" (send). Then a second message: "can i tell you something about me tonight?" (send). | sent ×2 |
| 91.0 | Riya: "ALWAYS. 🫶" | | notif, warm swell |
| 93.4 | HEALING STARTS WHEN YOU SEE THE **PATTERN.** | Wide: Aarav at the window of his flat, city lights. The rain has stopped. | |
| 96.6 | **MORAL OF THE STORY**: NOT EVERY SILENCE IS A **GOODBYE.** / SOME FEARS ARE JUST **OLD WOUNDS.** | Art: Aarav and Riya sharing momos on a bench. | moral piano |
| ~104–114 | (fade to black) | | |

> Stretch to ~110 s by holding the calendar montage and the café/car/doorstep beats a little longer.

---

## Reel 8: THE 4 WORDS (~114 s)

**Cast:**
- **Papa** (`PAPA` style, office shirt) and **Teen Aarav** (14: `KID` look with `headScale` ~1.2 and height ~240, headphones round his neck).
- **Pihu** (6, his little sister: pigtails, pink frock) and **Mummy**.
- **Dada-ji** (Papa's own father, in a memory: white kurta, stern).
- **Sharma uncle** (relative, loud) and **Kamla aunty**.
- Later: **adult Aarav** and his daughter **Anya** (5).

**Device:** **four empty word boxes** [ _ ] [ _ ] [ _ ] [ _ ] float above scenes. They stay empty until the apology;
then they fill: I · WAS · WRONG · SORRY. In the last act they light up again.

| Time | On-screen text | Visual | SFX / music |
|---|---|---|---|
| 0.0 | — | Four empty word boxes float above a dinner table in a quiet flat. | signature piano |
| 0.6 | MOST KIDS NEVER HEARD THESE **4 WORDS…** | The boxes flicker, empty. | |
| 3.4 | …FROM THEIR **PARENTS.** | | |
| 6.0 | — | **Evening.** Papa walks in, tired, laptop bag. On the table: his phone with a **cracked screen**. | door |
| 8.0 | Papa: "WHO BROKE MY **PHONE**?!" | He holds it up. Pihu, behind the sofa, hides a rubber ball behind her back. | hit |
| 10.6 | — | Teen Aarav walks in, headphones on. | |
| 11.4 | Papa: "AARAV! **AGAIN?!**" | | |
| 13.4 | Aarav: "PAPA, IT WASN'T **ME—**" | | |
| 15.4 | Papa: "DON'T **LIE** TO ME!" | Papa's finger points. | impact |
| 17.4 | Papa: "NO PHONE FOR A **MONTH.**" | Papa holds out his hand. Aarav slaps his own phone into it. | |
| 19.6 | — | Aarav storms into his room. SLAM. A photo frame on the wall tilts. | door slam |
| 21.4 | — | His room: Aarav writes in a diary, jaw tight: "HE NEVER **LISTENS.**" | scribble |
| 24.6 | — | **Dinner.** Papa eats. Aarav's chair is empty. The clock ticks. | ticks |
| 27.0 | — | Pihu tiptoes up, holding the ball, eyes wet. | |
| 28.4 | Pihu: "PAPA… THE BALL HIT IT. IT WAS **ME.** SORRY." | Papa freezes, spoon mid-air. | music drops |
| 31.4 | — | He stares at the empty chair. | |
| 32.6 | — (flicker) | Memory, sepia: Young Papa (14) being scolded by **Dada-ji**: "DON'T ANSWER BACK!" Young Papa says nothing. | old-record crackle |
| 35.4 | HIS OWN FATHER NEVER SAID IT **EITHER.** | | |
| 38.2 | — | Night corridor. Papa stands outside Aarav's door. His hand rises to knock… lowers. | |
| 40.2 | THE HARDEST 3 STEPS OF HIS **LIFE.** | His hand rises again: pride against love. | heartbeat soft |
| 42.8 | — | Knock knock. | knock ×2 |
| 43.6 | Aarav (muffled): "**WHAT?**" | | |
| 45.0 | — | Papa enters and sits on the edge of the bed. Aarav faces the wall. | creak |
| 46.4 | (silence 1.0 s) | Close on Papa's face. | silence |
| 47.4 | Papa: "I WAS **WRONG.**" | Word boxes 1–3 light up: I · WAS · WRONG. | bell ×3 |
| 49.6 | Papa: "**SORRY.**" | Box 4 lights: SORRY. Aarav slowly turns around. | bell |
| 51.6 | Papa: "I SHOULD HAVE **LISTENED.**" | He places Aarav's phone back on the bed. | |
| 54.0 | — | Aarav leans his head on Papa's shoulder. Papa's hand on his back. | music returns, warm |
| 56.0 | 4 WORDS. 30 SECONDS. A CHILDHOOD **CHANGED.** | | swell |
| 59.4 | EMOTIONALLY MATURE PARENTS ALSO… | Chapter strip. Each lesson gets a 2-beat scene: | |
| 62.0 | 1. LISTEN BEFORE THEY **JUDGE.** | 11:40 PM, Aarav sneaks in late. Papa stands up, about to shout… stops. Papa: "WHAT HAPPENED?" Aarav: "KABIR'S BIKE BROKE DOWN. I STAYED WITH HIM." Papa: "GOOD. YOU **HELPED** HIM." | clock, door |
| 71.0 | 2. NEVER SAY "**SHARMA JI KA BETA**." | Family gathering. Sharma uncle: "MY SON GOT **98%!**" Papa, an arm round Aarav: "MINE GOT 81. AND HE BUILT A **ROBOT.**" A tiny robot rolls across the table. | crowd murmur, beep |
| 80.0 | 3. RESPECT A CHILD'S "**NO**." | Kamla aunty: "COME, HUG AUNTY!" Pihu hides behind Mummy. Mummy: "IT'S OKAY. SHE DOESN'T **HAVE** TO." | |
| 87.0 | 4. LOVE WITHOUT **CONDITIONS.** | A bad report card on the table (54%). Aarav braces. Papa hugs him: "MARKS ARE A NUMBER. YOU'RE MY **SON.**" | chime |
| 94.6 | **20 YEARS LATER** | Amber wipe. Adult Aarav's kitchen. His daughter Anya spills a whole glass of juice on his laptop. | splash |
| 96.6 | Aarav: "ANYA! HOW MANY **TIMES—**" | He snaps. Anya flinches, lip trembling. | hit |
| 98.6 | (silence 0.8 s) | Aarav stops. The four word boxes faintly appear above him. | music out |
| 99.4 | Aarav: "I WAS **WRONG.** SORRY." | He kneels to her height. The four boxes light up gold. Anya hugs him. | bells ×4, warm |
| 102.0 | HE LEARNED THOSE 4 WORDS FROM HIS **FATHER.** | Wide: Grandpa (old Papa) at the kitchen door, smiling. | swell |
| 105.6 | **MORAL OF THE STORY**: SAYING SORRY TO A CHILD ISN'T **WEAKNESS.** / IT TEACHES THEM **RESPECT.** | Art: the four lit word boxes. | moral piano |
| ~112–114 | (fade to black) | | |
