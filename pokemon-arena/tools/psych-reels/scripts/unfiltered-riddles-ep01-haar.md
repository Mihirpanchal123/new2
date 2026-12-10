# Unfiltered Riddles — चाचा जासूस, केस #1: "बत्ती गुल, हार ग़ायब"

**Status: BUILT 2026-12-03.**
- Story file: `stories/sfbcase1.mjs`, with the cast and cards in `castkit.mjs`.
- Command: `node make.mjs --reel=fbcase1 --fps=30 --bitrate=6000000 --watchdog=900`.
- Output: `videos/psych-reels/reelfbcase1-chacha-jasoos-1-haar.mp4`, 333.8 s, 9:16.
- The story file holds the **final line text**. It differs from §3 below in these ways:
  - every line has only commas inside, because each take is one Sarvam request;
  - some lines were split, e.g. s1 became s1a and s1b;
  - s19 is now "अब कोई भी बाहर नहीं निकलेगा" (STT heard "नहीं जाएगा" as "भी जाएगा");
  - s50b and s50c were reworded so neighbouring lines don't repeat a phrase;
  - s61b is now "चिपचिपाहट".
- Voices (bulbul v4-flash):

  | Character | Speaker | Pace |
  |---|---|---|
  | Host | aditya | 1.2 |
  | Chacha | mani | 1.0 |
  | Lalloo | ashutosh | 1.05 |
  | Bunty | sunny | 1.1 |
  | Pappu | ratan | 1.0 |
  | Dinky | vaibhav | 1.1 |
  | Bhabhi | simran | 1.05 |

- STT check: one cut slipped (the tail of s2 went into s3a). I fixed it by moving the audio back in the vo files. `--revoice` would undo that fix.
**Platform:** Facebook page **Unfiltered Riddles**. Long video, target **about 5 minutes**.
**Format:** a whodunit you can solve. Viewers get 3 small riddles along the way (one every 40–60 s), then a final A–D question, then the reveal.
**Why Chacha:** he is the recurring hero of #17 (the 240k-view reel). Bunty (#22), Pappu (#18) and Lalloo (#20) come back from earlier reels, so returning viewers recognise the cast.

---

## 1. Cast (keep these looks fixed across every episode)

| Character | Role | Look (adult.mjs cel-shaded) | Voice | Signature |
|---|---|---|---|---|
| **चाचा** | the detective | about 55, white kurta, round glasses, thick moustache, stubborn raised finger | older male, calm, slow | **"झोल है!"** when he spots a lie. Closing line: "हर कहानी में एक झोल होता है।" |
| **Host** | narrator, talks to the viewer | (voice only) | aditya, the channel host | "ध्यान से देखिए", "वीडियो रोकिए" |
| **बंटी** | suspect A, Pinky's cousin | chubby teen, bulging kurta pockets, laddu crumbs on his chin | young male | the famous laddu chor (#22) |
| **पप्पू** | suspect B, the baraat taxi driver | cap, mud-caked shoes, keys on his finger | rough male | his taxi (#18) |
| **डिंकी** | suspect C, the photographer | skinny, big camera round his neck, flash unit | quick male | the camera flash |
| **लल्लू हलवाई** | suspect D, the jalebi maker | big belly, vest, cloth on his shoulder, sticky fingers | warm male | "चाचा, गरम जलेबी लो!" (#20) |
| **भाभी** | Pinky's mother | silk saree, worried | female | one scream |
| **पिंकी** | the bride | red lehenga | (silent) | — |

**Motif object:** the **brass कलछी (ladle)**. It is in the cold open, in Lalloo's hand in chapter 1, and it pulls the necklace out at the end.
**Clock motif:** a wall clock in the courtyard showing 9:00, then 9:04 (in the photo), then 9:10.

---

## 2. Clue map (every plant is shown on screen before the reveal)

| Clue | Planted (line) | What a sharp viewer can notice | Paid off (line) |
|---|---|---|---|
| Drizzle, no stars | s1 (cloudy sky, drops on the tent), s24 (Pappu: "बारिश से बचने") | Bunty's "तारे देख रहा था" can't be true | s31 |
| Mud | s6 (Pappu's taxi in the mud) | the white stairs are spotless | s44 |
| Lalloo sits right under the meter box | s8 (the meter box is drawn behind him) | he is the only one who can reach the fuse in the dark | s62–s63 |
| Flashes from the stage the whole 10 minutes | s12 | Dinky really was on the stage | (clears Dinky in s60) |
| A burning smell in the dark | s12, explained away in s13 | nobody is minding the kadhai | s59 |
| Fuse "blown", then pushed straight back in | s15 (the kit-kat fuse with its wire intact) | a blown fuse needs a new wire | s62–s63 |
| Key hung back on its nail | s18 | a calm thief who knew the house | (colour; no payoff needed) |
| Ants on the latch | s38–s39 | something sweet and *sticky* | s43, s61 |
| Photo #4 at 9:04 | s49–s50 | smoke from the kadhai, Lalloo's stool empty | s60 |
| The chashni drum | s8 and s9 (Lalloo stirring it) | the only place nobody would search | s65–s66 |

**Trap answer:** A) बंटी. Viewers know him as the laddu chor, he lies, and the ants point at sweets.
**Answer:** **D) लल्लू हलवाई.** Bonus answer: **the necklace is in the chashni drum.**

---

## 3. Script

Voices: H = host, C = चाचा, B = बंटी, P = पप्पू, D = डिंकी, L = लल्लू, BH = भाभी.
Character lines stay at 1–8 words where possible (PLAYBOOK §5).

### Cold open (0:00–0:20): the end state first

| id | v | text | visual | sfx |
|---|---|---|---|---|
| c1 | H | शादी की रात, दस मिनट बत्ती गई, और दुल्हन का हार ग़ायब। | Wedding courtyard full of fairy lights; they all die at once. One beat of black. | signature drone swell + power-off thunk |
| c2 | H | चोर इसी घर में है, और हार भी। | **End-state hook:** a dripping ladle rises out of the dark with a gold necklace hanging from it, and Chacha's face is half lit. Freeze. | single sticky drip |
| c3 | H | हर सुराग़ आपकी स्क्रीन पर दिखेगा। चाचा से पहले चोर पकड़ पाएँगे? | REWIND effect (as in example2.mp4) back to the bright wedding. | tape rewind |
| c4 | H | ये है अनफ़िल्टर्ड रिडल्स, और आज का केस, बत्ती गुल, हार ग़ायब। | Title card: **चाचा जासूस · केस #1 · बत्ती गुल, हार ग़ायब** | shehnai sting |

### Chapter 1, शादी वाला घर (0:20–1:10)

| id | v | text | visual | sfx |
|---|---|---|---|---|
| s1 | H | चाचा की भतीजी पिंकी की शादी है। आँगन में रौनक, और ऊपर से हल्की बूँदाबाँदी। | Wide shot of the courtyard. **PLANT:** grey cloudy sky, no stars, drops tapping the tent. Wall clock reads 8:50. | dhol in the distance, light rain |
| s2 | H | पिंकी का खानदानी रानी हार, ऊपर वाले कमरे में, लोहे के संदूक में रखा है। | Push in upstairs: a steel trunk; the lid opens to show the necklace glowing. | soft sparkle |
| s3 | H | संदूक की चाबी हमेशा की तरह, बगल में कील पर टँगी है। ये बात घर में सब जानते हैं। | Close-up: the key on a nail. | key jingle |
| s4 | H | अब मिलिए उन चार लोगों से, जो आज रात सबसे ज़रूरी हैं। | Four empty suspect cards slide in, A–D. | card whoosh |
| s5 | H | बंटी, पिंकी का कज़िन। मोहल्ले का मशहूर लड्डू चोर, जेबें हमेशा भरी हुई। | Card A: Bunty sneaks a laddu into a bulging pocket. | comic boing |
| s6 | H | पप्पू, बारात का टैक्सी ड्राइवर। गेट के पास, कीचड़ में खड़ी उसकी गाड़ी। | Card B: Pappu leaning on his yellow taxi. **PLANT:** his shoes deep in mud. | squelch |
| s7 | H | डिंकी, फ़ोटोग्राफ़र। स्टेज पर, गले में बड़ा सा कैमरा। | Card C: Dinky on the stage; a flash pops. | camera flash |
| s8 | H | और लल्लू हलवाई। कोने में गरम जलेबियाँ, ठीक बिजली के मीटर के नीचे। | Card D: Lalloo at a kadhai with the chashni drum beside him. **PLANT:** the meter box and the fuse board on the wall right behind his head. Don't zoom on it. | sizzling oil |
| s9 | L | चाचा, गरम जलेबी लो! आज तो पैसे भी नहीं लूँगा। | Lalloo dips a jalebi in chashni with the **ladle** and holds it out, smiling a bit too wide. | — |
| s10 | H | घड़ी में ठीक नौ बजते हैं, और… | Wall clock ticks to 9:00. | clock tick, tick |
| s11 | H | पूरा घर अंधेरे में। | Hard cut to black. | power-off thunk, crowd "ओहो!" |
| s12 | H | स्टेज से लगातार फ़्लैश चमक रहे हैं। कहीं से कुछ जलने की हल्की बू आती है। | Black screen lit only by flashes from the stage. **PLANT:** each flash shows a thin grey smoke trail in the far corner (easy to miss). | flash pops, faint crackle |
| s13 | H | सब सोचते हैं, शायद किसी ने मोमबत्ती जलाई है। | A guest lights a candle (it explains the smell away). | match strike |
| s14 | H | नौ बजकर दस मिनट। बत्ती वापस आती है। | Clock 9:10; the lights snap back on. | power-on hum |
| s15 | L | फ़्यूज़ उड़ गया था, मैंने लगा दिया! | Lalloo at the meter box pushing the white **kit-kat fuse** back in. **PLANT:** its wire is shiny and unbroken (a short close-up). | click |
| s16 | H | सब लल्लू के लिए तालियाँ बजाते हैं। तभी, ऊपर से एक चीख़। | Guests clap; Lalloo bows. Camera whips up to the first floor. | claps, then a scream cuts them off |
| s17 | BH | हार! मेरी पिंकी का हार! | Bhabhi in the doorway with her hands on her face. | — |
| s18 | H | संदूक खुला है। चाबी कील पर वापस टँगी है। और हार… ग़ायब। | The trunk is open and empty. Slow pan to the key, neatly back on its nail. | low sting |

### Chapter 2, चाचा का सवाल (1:10–1:50)

| id | v | text | visual | sfx |
|---|---|---|---|---|
| s19 | C | गेट बंद करो। कोई बाहर नहीं जाएगा। | **Chacha's entry:** stubborn finger raised, glasses glinting. | dramatic hit |
| s20 | H | बारिश की वजह से गेट पर पहले से ताला था। मतलब हार अभी भी इसी घर में है। | Padlock on the gate in the rain. | rain swells |
| s21 | H | चाचा चारों को बुलाते हैं, और बस एक सवाल पूछते हैं। | The four suspects in a row under a bulb. | — |
| s22 | C | उन दस मिनट में, तुम कहाँ थे? | Chacha paces in front of them. | footsteps |
| s23 | B | मैं छत पे था चाचा, तारे देख रहा था। | Bunty points up. (The sky above is clearly cloudy.) | — |
| s24 | P | मैं टैक्सी में बैठा था, बारिश से बचने। | Pappu jerks a thumb at the taxi. | — |
| s25 | D | मैं स्टेज पर था, फ़्लैश से फ़ोटो खींच रहा था। | Dinky lifts the camera. | flash pop |
| s26 | L | मैं कढ़ाई से एक सेकंड नहीं हटा, चाचा। | Lalloo, hand on heart, wiping sticky fingers on his cloth. | — |
| s27 | H | चार लोग, चार बहाने। कम से कम एक झूठा है। पर कौन? | **RE-HOOK:** the four cards each get a red "?" stamp. | stamp ×4 |

### Chapter 3, पहला झोल (1:50–2:30), riddle 1

| id | v | text | visual | sfx |
|---|---|---|---|---|
| s28 | H | पहला झोल आपके सामने है। किसी एक की बात, आज की रात से मेल नहीं खाती। | The four alibi lines appear as text bubbles. | — |
| s29 | H | पाँच सेकंड, ढूँढिए। | **RIDDLE 1** badge + 5-4-3-2-1 timer. The cloudy-sky shot replays behind it. | ticking |
| s30 | C | झोल है! | Chacha's finger snaps toward Bunty. | hit |
| s31 | H | आज बादल थे, बूँदाबाँदी हो रही थी। आसमान में एक भी तारा नहीं था। | Split screen: Bunty's dreamy "starry sky" vs the real grey sky. A WRONG stamp on Bunty's card. | buzzer |
| s32 | H | बंटी पकड़ा गया, और उसने सच उगल दिया। | Bunty shrinks under the crowd's stare. | — |
| s33 | B | मैं रसोई में था… लड्डू खा रहा था। | Flashback: Bunty in the dark kitchen with his cheeks full. | munch |
| s34 | H | उसकी जेबों से निकलते हैं, छह लड्डू। सब चिल्लाते हैं, चोर मिल गया! | Laddus bounce out of his pockets; the crowd points. | crowd roar |
| s35 | H | पर चाचा मुस्कुराते हैं। लड्डू चुराना और हार चुराना, दो अलग बातें हैं। | Chacha calmly picks up one laddu. | the crowd goes quiet |

### Chapter 4, चींटियों का सुराग़ (2:30–3:15), riddle 2

| id | v | text | visual | sfx |
|---|---|---|---|---|
| s36 | H | चाचा टॉर्च लेकर ऊपर जाते हैं। सीढ़ियाँ सफ़ेद संगमरमर की हैं, बिल्कुल साफ़। | Torch beam climbing spotless white marble stairs. | footsteps on stone |
| s37 | H | संदूक के कुंडे पर टॉर्च पड़ती है, और चाचा रुक जाते हैं। | The torch circle lands on the trunk latch. | sting |
| s38 | H | चींटियों की एक लंबी लाइन। सीधे कुंडे तक। | Macro shot: a line of ants marching up the trunk to the latch. | tiny crawling foley |
| s39 | C | चींटियाँ सोना नहीं खातीं। तो यहाँ क्या ढूँढ रही हैं? | Chacha crouches, glasses lit by the torch. | — |
| s40 | H | मीठा। चोर की उँगलियों पर कुछ मीठा था। और मीठे से भरी जेबें तो, बंटी की हैं। | Cut to Bunty downstairs, a laddu frozen halfway to his mouth. | comic sting |
| s41 | H | तो क्या बंटी ही चोर है? सोचिए, फिर आगे देखिए। | **RIDDLE 2** badge: "बंटी चोर है? हाँ / ना" | ticking ×3 |
| s42 | H | चाचा एक लड्डू उठाते हैं, और मसल देते हैं। सूखा, भुरभुरा। | Close-up: the laddu crumbles into dry powder in Chacha's palm. | crumble |
| s43 | C | लड्डू हाथ पे चिपकता नहीं। चिपकती है… चाशनी। | Chacha rubs his clean fingers together. Hard cut to the chashni drum in the corner. | hit |
| s44 | H | और एक बात। पप्पू के जूते कीचड़ से सने हैं, पर ऊपर की सफ़ेद सीढ़ियों पर कीचड़ का एक निशान नहीं। | Pappu's muddy shoes, then the spotless stairs. | squelch, then silence |
| s45 | H | बंटी और पप्पू बाहर। बचे दो, डिंकी, और लल्लू। | Cards A and B get a grey "CLEARED"; C and D slide to centre. | card flip ×2 |

### Chapter 5, फ़ोटो नंबर चार (3:15–3:55), riddle 3

| id | v | text | visual | sfx |
|---|---|---|---|---|
| s46 | C | डिंकी, अंधेरे में कितनी फ़ोटो खींचीं? | Chacha holds out his hand for the camera. | — |
| s47 | D | छह, चाचा। सब स्टेज की। | Dinky hands it over. | — |
| s48 | H | डिंकी फ़ोटो दिखाता है। स्टेज, दुल्हन, मेहमान… और फिर, फ़ोटो नंबर चार। | Camera screen UI with a "1/6 … 4/6" counter; flash-lit photos flick past. | shutter clicks |
| s49 | H | नौ बजकर चार मिनट। फ़्लैश ग़लती से आँगन के कोने की तरफ़ चल गया था। | **The honest clue, shown full screen:** a flash-lit photo of Lalloo's corner. Smoke rises from the kadhai, the ladle lies in the oil, **the stool is empty**. Timestamp 21:04. | flash pop |
| s50 | H | इस फ़ोटो को ध्यान से देखिए। इसमें एक चीज़ है जो नहीं होनी चाहिए, और एक चीज़ जो होनी चाहिए थी, पर नहीं है। | Slow push-in on the photo. No arrows; the viewer has to find it. | heartbeat |
| s51 | H | वीडियो रोकिए, और ढूँढिए। | **RIDDLE 3** badge + a 5 s timer over the photo. | ticking |

### Chapter 6, आपकी बारी (3:55–4:20): the final question

| id | v | text | visual | sfx |
|---|---|---|---|---|
| s52 | H | अब आपके पास वो सब है, जो चाचा के पास था। | Chacha turns to camera and looks at the viewer. | — |
| s53 | H | अंधेरे में जलने की बू, फ़ोटो नंबर चार, कुंडे पर चींटियाँ, और वो फ़्यूज़। | Four clue tiles (smoke, photo, ants, fuse) pop in one by one. | pop ×4 |
| s54 | H | तो चोर कौन? ए, बंटी। बी, पप्पू। सी, डिंकी। डी, लल्लू। | **MCQ A–D** with the four suspect faces. | option dings |
| s55 | H | और बोनस सवाल, हार अभी कहाँ है? कमेंट में लिखिए, फिर जवाब देखिए। | Comment-gate graphic: "चोर + हार कहाँ है?" | comment pop |
| s56 | H | तीन, दो, एक। | 3·2·1 countdown. | ticks, then a whoosh |

### Chapter 7, झोल खुलता है (4:20–5:00): the reveal

| id | v | text | visual | sfx |
|---|---|---|---|---|
| s57 | H | चाचा सीधे लल्लू की कढ़ाई के पास जाते हैं। | Chacha walks past everyone to Lalloo's corner. | slow footsteps |
| s58 | C | लल्लू, तुम एक सेकंड नहीं हटे थे? | Lalloo's smile freezes. | — |
| s59 | H | तो ये देखिए। कढ़ाई के नीचे, काली जली हुई जलेबियाँ। वही जलने की बू। | Chacha lifts a cloth: a heap of burnt black jalebis. **PAYOFF** of s12. | crackle |
| s60 | H | फ़ोटो नंबर चार में कढ़ाई से धुआँ उठ रहा है, और लल्लू का स्टूल ख़ाली है। | Photo #4 again, now with red circles on the smoke and the empty stool. **PAYOFF** of s49. | marker squeak ×2 |
| s61 | H | पूरी रात चाशनी लल्लू की उँगलियों पर थी। वही चाशनी, संदूक के कुंडे पर। | Lalloo's sticky fingers matched to the ants on the latch. **PAYOFF** of s38. | — |
| s62 | H | और फ़्यूज़? उड़ा हुआ फ़्यूज़ नया तार माँगता है। लल्लू ने बस उसे वापस खोंस दिया। | Replay of s15: the fuse wire is unbroken. **PAYOFF** of s8 + s15. | click |
| s63 | C | फ़्यूज़ उड़ा नहीं था, लल्लू। निकाला गया था। | Chacha's finger, close-up. | big hit |
| s64 | H | और हार? जो घर से बाहर गया ही नहीं… | Everyone looks around. | music drops out |
| s65 | H | चाचा कलछी चाशनी के ड्रम में डालते हैं, और बाहर निकालते हैं… | The **ladle** goes into the chashni drum. 0.8 s of silence. | slow stir |
| s66 | H | रानी हार। | **LOOP to the cold open:** the same shot as c2, now fully lit. The necklace drips syrup. | sticky drip, crowd gasp |
| s67 | L | चाचा, मैं चोर नहीं हूँ। मजबूर हूँ। | Lalloo sits down hard on his stool. | — |
| s68 | L | अगले महीने मेरी बेटी की शादी है। तीन शादियों का पैसा आज तक नहीं मिला। | Lalloo holds a crumpled stack of unpaid bills. Bade Bhaiya looks away. | soft sad strings |

### Chapter 8, हिसाब (5:00–5:20): the ending and the next-episode hook

| id | v | text | visual | sfx |
|---|---|---|---|---|
| s69 | H | चाचा ने पुलिस नहीं बुलाई। उसी रात, बड़े भैया से लल्लू का पूरा हिसाब करवाया। | Bade Bhaiya counts notes into Lalloo's hands; Chacha watches with his arms folded. | — |
| s70 | H | उस रात हार भी मिला, और हिसाब भी। | Pinky wears the necklace and smiles; Lalloo hands Chacha a jalebi, sincerely this time. | shehnai |
| s71 | H | अगर आपने फ़ोटो में ख़ाली स्टूल पकड़ा था, तो आप चाचा से एक कदम आगे थे। कमेंट में बताइए, आपने किस सुराग़ पर चोर पकड़ा? | Answer card: **D) लल्लू · हार: चाशनी का ड्रम**. A comment-prompt graphic. | — |
| s72 | H | अगले केस में चाचा की अपनी खटारा चोरी होगी, और चोर, चाबी छोड़ जाएगा। पेज फ़ॉलो कर लीजिए। | Teaser: Chacha's khatara gone from its spot; a single key lies in the dust. Follow button. | engine-cough sting |
| s73 | C | याद रखना, हर कहानी में एक झोल होता है। | Chacha winks. End card with the **Unfiltered Riddles** logo. | signature drone |

---

## 4. Length

- **851 spoken words** (counted).
- At the riddle-reel one-take pace (aditya 1.25, about 2.8 words/s with pauses), that is about 5:05 of speech. Add the riddle timers, the 3·2·1 countdown and the reveal silences (about 20 s), and the total is **about 5:25**.
  At the slower story pace (2.4 words/s) it would be about 6:15.
- **To hit exactly 5:00, cut these first** (about 70 words, none of them carry a clue):
  - s4;
  - s13;
  - s21;
  - s32;
  - the second sentence of s36;
  - "स्टेज, दुल्हन, मेहमान…" in s48;
  - the "पेज फ़ॉलो" sentence in s72 (show it on screen only).
- **Re-hooks** land roughly every 40 s:
  - c2 (the necklace on the ladle);
  - s11 (blackout);
  - s17 (scream);
  - s27 ("कौन?");
  - riddle 1 (s29);
  - s34 (Bunty "caught");
  - s38 (ants);
  - riddle 2 (s41);
  - photo #4 (s49);
  - the final question (s54);
  - the necklace in the drum (s66).

---

## 5. Packaging (Facebook)

**Title options**
1. शादी में बत्ती गई… और दुल्हन का हार ग़ायब! क्या आप चोर पकड़ पाएँगे? 🕵️
2. 4 लोग, 4 बहाने, 1 चोर — चाचा जासूस केस #1
3. सिर्फ़ 1% लोग फ़ोटो नंबर 4 में चोर पकड़ पाते हैं

**Thumbnail:** Chacha with his raised finger on the left. The dripping ladle with the necklace in the centre. The four suspect faces with "?" on the right. Text: **"चोर कौन?"** in big red and white.

**Description:**
> चाचा जासूस, केस #1। शादी की रात 10 मिनट बत्ती गई, और खानदानी हार ग़ायब। 4 लोग, 4 बहाने। हर सुराग़ वीडियो में है। क्या आप चाचा से पहले चोर पकड़ पाएँगे? जवाब कमेंट में, पर स्पॉइलर मत देना! 😄
> #UnfilteredRiddles #पहेली #मिस्ट्री #जासूस #HindiRiddles

**Pinned comment:** "आपने किस सुराग़ से चोर पकड़ा? 🔥 जलने की बू / 📷 फ़ोटो नंबर 4 / 🐜 चींटियाँ / 🔌 फ़्यूज़"

---

## 6. Production notes (for when we build it)

- **Frame format: decide before building.**
  - 16:9 is the normal shape for a 5-minute Facebook video.
  - Our pipeline makes 9:16 reels, so 16:9 would need new layouts.
- **Voice:** the host should be one natural take *per chapter* (about 1,100 characters per Sarvam request), not stitched lines ([[riddle-voice-one-take]]). Character lines are separate short takes in their own voices.
- **Check the lexicon:**
  - the times ("नौ बजकर चार मिनट") are already spelled out;
  - check that Sarvam reads "कज़िन", "फ़्यूज़", "संगमरमर" and "अनफ़िल्टर्ड रिडल्स" clearly (STT check).
- **Watch these lines in a one-take voice:** "चाशनी" appears in s43, s61, s65 and s66. These lines aren't neighbours, but run the STT check anyway ([[riddle-performance]]: Sarvam skipped repeated phrases in neighbouring lines).
- **Handle:** show "Unfiltered Riddles" in the corner instead of @unfiltered.80s if this is a separate page.

## 7. QC

- [x] Hook ≤ 14 words with stakes (c1: 11 words). End-state image in the first 3 s.
- [x] One central mystery. Every suspect has a reason to be suspected; the culprit has a human motive.
- [x] Every clue is on screen before the reveal (clue map in §2). The trap answer (Bunty) is cleared logically, not by luck.
- [x] A visual change every 2–3 s; a re-hook about every 40 s.
- [x] The ending loops to the cold-open shot (c2 ↔ s66), with a next-episode hook and a signature closing line.
- [x] No riddle or twist repeated from reels #01–#32.
- [x] Family-safe: no violence, no police drama, and the ending is kind.
