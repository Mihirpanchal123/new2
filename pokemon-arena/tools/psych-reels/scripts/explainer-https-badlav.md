# Explainer: "HTTPS बदल रहा है?" (internet ka taala)

> Animated explainer script. Easy Hindi, one idea per line. Style: `adult.mjs` cel-shaded (Aarav look:
> navy/cream, teal/coral/amber). Narrator = `aditya_hi_conversational`, Aarav = `vaibhav_hi_social`, one take.
> Lane note (PLAYBOOK §1): this is a tech explainer, not horror. Put it on the explainer account, or post it as a one-off test.

## Facts the script relies on (checked 4 Dec 2026)
| Fact | Status | Source |
|---|---|---|
| Chrome turned on "Always Use Secure Connections" by default: Chrome 147 (Apr 2026) for Enhanced Safe Browsing users, Chrome 154 (Oct 2026) for everyone. Before a **public** HTTP site, Chrome asks you to confirm. Local/internal addresses are excluded. The warning can be skipped. | verified | blog.google/security/https-by-defau, infosecurity-magazine.com/news/chrome-https-mandatory-2026 |
| Chrome is building quantum-safe certificates ("Merkle Tree Certificates"): testing with Cloudflare now, public bootstrapping planned for Q1 2027, a quantum-only root store planned for Q3 2027. During testing every connection is still backed by a normal certificate. | verified (this is the plan, not shipped yet) | security.googleblog.com/2026/02/cultivating-robust-and-efficient.html |
| Certificate lifetime limit gets shorter: 398 → 200 days (Mar 2026) → 100 days (Mar 2027) → 47 days (Mar 2029). | verified 4 Dec 2026 (CA/B Forum ballot SC-081v3, approved Apr 2025; dates are 15 March of each year) | knowledge.digicert.com/alerts/public-tls-certificates-199-day-validity, sectigo.com/blog/200-day-ssl-certificate-expiration-risk |
| A padlock (HTTPS) doesn't mean the site is honest: scam sites get certificates too. | well-established | — |

**Framing rule:** HTTPS is NOT being replaced. Plain **HTTP** is being pushed out, and HTTPS itself is getting **stronger**. The hook uses the rumour ("HTTPS बदल रहा है"), and the twist corrects it, so the video never tells a lie.

---

## A. Concept
- **Premise:** everyone says "HTTPS badal raha hai". The truth: the lock isn't going away. The *unlocked* sites are going away, and the lock itself is being upgraded.
- **Structure:** hook → what HTTPS is (postcard vs sealed envelope) → twist (HTTP is leaving, HTTPS isn't) → 3 changes → who is affected → 3 things to remember → loop.
- **Motif:** the 🔒 padlock in the address bar. Start (Chrome stops you), middle (lock gets new inner gears), end (lock on a scam site).
- **Length:** about 105–115 s. It earns the long format: two phases (what's changing / what you should do), 12+ beats, a re-hook every 20–25 s. **Short cut (60 s):** L01–L12 + L27–L34, skipping the three changes and who's affected.

## B. Five hooks
| # | Pattern | Opening voiceover | First frame | On-screen text | Est. |
|---|---|---|---|---|---|
| 1 | Interrupted normal | "आप बस एक वेबसाइट खोल रहे थे… और क्रोम ने बीच में रोक दिया।" | Aarav's phone, a red full-screen Chrome warning, his thumb frozen | "क्रोम ने रोक दिया?" | ~2.8 s |
| 2 | Stakes for आप | "आपके फ़ोन में ऊपर जो छोटा सा ताला है… वो बदल रहा है।" | Extreme close-up of the 🔒 in the address bar, cracks of light | "आपका ताला बदल रहा है" | ~2.6 s |
| 3 | Impossible fact | "जो ताला आज कोई नहीं तोड़ सकता… कल एक कंप्यूटर तोड़ देगा।" | Glowing quantum chip next to the padlock | "ताला टूटेगा?" | ~2.7 s |
| 4 | Countdown | "अगले एक मिनट में समझिए, इंटरनेट का ताला क्यों बदल रहा है।" | Padlock + timer | "इंटरनेट का ताला" | ~2.8 s |
| 5 | Numbered secret | "इंटरनेट पर तीन बदलाव हो चुके हैं… तीसरा अभी किसी को नहीं दिखता।" | Three padlocks, the third one in shadow | "3 बदलाव" | ~2.9 s |

**Pick: #1.** It's real and already happening to viewers (Oct 2026), and the red warning screen stops the scroll on its own.
**Trial Reel runner-up: #3**, which has more curiosity but leans on the future.

---

## C. Script (`LINES`)
Voices: **N** = narrator (aditya), **A** = Aarav (vaibhav). ⟵ PLANT / ⟵ TWIST / ⟵ RE-HOOK / ⟵ LOOP marked.

| id | voice | text (Hindi) | gap | visual (what is drawn, camera) | sfx |
|---|---|---|---|---|---|
| L01 | N | आप बस एक वेबसाइट खोल रहे थे… और क्रोम ने बीच में रोक दिया। | 0.3 | Aarav on his bed, scrolling. Snap zoom to the phone: red Chrome warning fills the screen. **HOOK** | signature drone + one "thunk" |
| L02 | N | लोग कह रहे हैं, HTTPS बदलने वाला है। | 0.2 | Split screen of chat bubbles / news cards flying in: "HTTPS ख़त्म?", "HTTPS बदल रहा है!" ⟵ PLANT (the rumour) | notification pings ×3 |
| L03 | N | सच थोड़ा अलग है… और ये आपके फ़ोन से जुड़ा है। | 0.3 | Bubbles freeze and fall away. Push-in on the 🔒 icon in the address bar (motif #1). | whoosh |
| L04 | N | पहले समझिए, HTTP क्या होता है। | 0.2 | Clean navy board. Big "HTTP" letters stamp in. | stamp |
| L05 | N | HTTP मतलब, एक पोस्टकार्ड। | 0.2 | The letters fold into a postcard; it flies from Aarav's phone toward a website building. | paper flutter |
| L06 | N | रास्ते में जो चाहे, उसे पढ़ ले। | 0.2 | The postcard passes a café Wi-Fi router, a shady guy with a hoodie and binoculars reading it. | — |
| L07 | N | आपका पासवर्ड, आपका OTP, सब खुला। | 0.3 | Close on the postcard: "Password: aarav123", "OTP: 4821" in coral, the hoodie guy grins. | record scratch |
| L08 | N | HTTPS मतलब, बंद लिफ़ाफ़ा… ऊपर से ताला। | 0.2 | Match cut: postcard → sealed envelope with a teal padlock. The hoodie guy sees only scrambled symbols. | lock click |
| L09 | N | साथ में एक ID कार्ड… यानी सर्टिफ़िकेट। | 0.2 | An ID card pops out of the website building: photo, name "bank.com", seal + expiry date (planted for L17). | card slide |
| L10 | N | ये साबित करता है, कि वेबसाइट असली है। | 0.5 | The card gets a green tick; Aarav nods. | ding |
| L11 | N | तो बदल क्या रहा है?… HTTPS नहीं जा रहा। | 0.4 | Back to the rumour cards from L02; a big cross stamps over "HTTPS ख़त्म?" ⟵ TWIST / RE-HOOK (~25 s) | silence 0.6 s, then impact |
| L12 | N | जा रहा है… पुराना HTTP। | 0.3 | The postcard from L05 gets swept off screen by a broom-wipe. | broom whoosh |
| L13 | N | पहला बदलाव, अक्टूबर 2026 से। | 0.2 | Chapter card "1" (amber circle) + calendar flips to Oct 2026. | page flip |
| L14 | N | अब क्रोम, बिना ताले वाली साइट खोलने से पहले, आपको रोकता है। | 0.2 | Aarav's thumb taps an old link; Chrome's warning slides up like a toll-gate barrier. | barrier clunk |
| L15 | A | अरे… ये चेतावनी क्यों आई? | 0.2 | Aarav's face, eyebrows up. | — |
| L16 | N | क्योंकि उस साइट पर ताला ही नहीं है। | 0.4 | Pull back: the website is a little shop with an open door and no lock. | — |
| L17 | N | दूसरा बदलाव… ID कार्ड की एक्सपायरी। | 0.2 | Chapter card "2". The ID card from L09 returns; its expiry date glows. ⟵ RE-HOOK (~45 s) | tick-tock |
| L18 | N | पहले ये एक साल चलता था… अब 200 दिन, और 2029 तक, सिर्फ़ 47 दिन। | 0.2 | A long calendar strip (398 days) shrinks in two snaps: 200 → 47. Numbers in amber. | two shrink zips |
| L19 | N | ताकि चोरी हुआ कार्ड, ज़्यादा दिन काम न आए। | 0.4 | The hoodie guy holds a stolen card; it crumbles to dust on the date. | dust hiss |
| L20 | N | और तीसरा बदलाव… सबसे बड़ा। | 0.5 | Chapter card "3", darker. Camera slowly pushes in. ⟵ RE-HOOK (~60 s) | low drone swell |
| L21 | N | आने वाले सालों में, क्वांटम कंप्यूटर, आज का ताला तोड़ सकते हैं। | 0.2 | A glowing quantum chip floats toward the teal padlock; hairline cracks appear. | electric hum |
| L22 | N | इसलिए क्रोम, नए क्वांटम-सेफ़ सर्टिफ़िकेट टेस्ट कर रहा है। | 0.2 | Engineers' hands swap the padlock's inner gears for new glowing ones (motif #2). | gear clicks |
| L23 | N | ताला बाहर से वही दिखेगा… अंदर से और मज़बूत। | 0.5 | The padlock closes; the cracks heal; a soft teal glow. | lock click (deeper) |
| L24 | N | असर किस पर? आम यूज़र पर, लगभग कुछ नहीं। | 0.2 | Back to Aarav, relaxed, sipping chai. | chai sip |
| L25 | N | असर उन पर है, जिनकी वेबसाइट अब भी HTTP पर है। | 0.2 | Pan across a street of little shops: tailor, coaching class, sweet shop. Their signs say "http://". | street ambience |
| L26 | N | ग्राहक को चेतावनी दिखती है… और वो लौट जाता है। | 0.2 | A customer walks up to the sweet shop, sees the red barrier, turns around. | sad door bell |
| L27 | N | अब आपको क्या ध्यान रखना है? तीन बातें। | 0.2 | Bold title "3 बातें" with three empty checkboxes. ⟵ RE-HOOK (~85 s) | three soft hits |
| L28 | N | एक, नॉट सिक्योर दिखे, तो OTP या पासवर्ड मत डालिए। | 0.2 | Checkbox 1: a "Not secure" label; Aarav's thumb pulls back from an OTP box. | tick |
| L29 | N | दो, फ़ोन और ब्राउज़र, हमेशा अपडेट रखिए। | 0.2 | Checkbox 2: an update bar fills up; the padlock gears glow. | tick |
| L30 | N | तीन… और ये सबसे ज़रूरी है। | 0.6 | Checkbox 3 stays empty. Slow push-in. | silence 0.6 s |
| L31 | N | ताला सिर्फ़ रास्ता सुरक्षित करता है… दुकानदार ईमानदार है, ये नहीं बताता। | 0.3 | A scam site "amaz0n-sale.in" WITH a padlock (motif #3); the hoodie guy is behind the counter. ⟵ TWIST 2 | low sting |
| L32 | N | इसलिए वेबसाइट के नाम की स्पेलिंग, ज़रूर देखिए। | 0.2 | Magnifier on the URL: the "0" in "amaz0n" turns coral. Checkbox 3 ticks. | tick + ding |
| L33 | A | और अगर आपकी वेबसाइट है… तो HTTPS चालू, और रिन्यू ऑटोमैटिक। | 0.3 | Aarav to camera, holding a phone with a green padlock and an "Auto-renew ✓" toggle. | toggle click |
| L34 | N | तो अगली बार क्रोम रोके… डरिए मत। ताला देखिए, नाम देखिए। | 0.2 | Back to the L01 frame: Aarav's phone, red warning; he calmly taps "वापस जाएँ". ⟵ LOOP to L01 | signature drone |

**On-screen question (last 2–3 s, not spoken):**
"नॉट सिक्योर दिखे तो आप क्या करते हैं? 🔙 वापस या ➡️ आगे?"

**Word count:** ~289 words in 34 lines → **about 110–115 s** at 125–140 wpm with the gaps.
(Budget for 120 s is 260–290 words, so this fits. Don't speed the voice up; cut lines if it runs long. The first lines to cut are L19 (stolen card) and L33 (Aarav's site-owner line).)

---

## D. Shots and scenes (`SCENES`)
| Scene fn | Lines | Setting | Notes |
|---|---|---|---|
| `bedroomPhone` | L01–L03, L34 | Aarav's room at night, phone glow | Same framing at L01 and L34 for the loop |
| `postcardRoute` | L04–L10 | Navy "internet road" board: phone → café router → website building | Postcard → envelope match cut at L08 |
| `rumourBoard` | L02, L11–L12 | Floating news/chat cards | Big cross stamp at L11 |
| `chapter1Gate` | L13–L16 | Chrome warning as a toll-gate barrier | |
| `chapter2Card` | L17–L19 | ID card + shrinking calendar strip | Numbers 398 / 200 / 47 in amber |
| `chapter3Quantum` | L20–L23 | Dark grade, quantum chip + padlock gears | The only dark scene; contrast for the "biggest" change |
| `shopStreet` | L24–L26 | An Indian market lane, little shops with "http://" boards | |
| `checklist` | L27–L33 | Cream background, 3 checkboxes, the scam shop | Silence before L31 |

**Motif (🔒 padlock):** L03 (address bar) → L23 (new inner gears) → L31 (lock on a scam site) → L34.
**Reveal moments:** L11 (HTTPS isn't leaving), L18 (47 days), L31 (a lock ≠ an honest site).

## E. Voices and lexicon
```js
voices: {
  N: { speaker: 'aditya_hi_conversational', pace: 0.9 },   // warm friend explaining, one take
  A: { speaker: 'vaibhav_hi_social',        pace: 0.95 },  // Aarav: 2 short lines only
}
```
New `LEXICON` entries (subtitles keep HTTPS/OTP; the voice says the Hindi spelling):
```js
// HTTPS explainer (scripts/explainer-https-badlav.md)
'HTTPS': 'एच टी टी पी एस', 'HTTP': 'एच टी टी पी', 'OTP': 'ओ टी पी', 'ID': 'आई डी',
'2026': 'दो हज़ार छब्बीस', '2029': 'दो हज़ार उनतीस', '200': 'दो सौ', '47': 'सैंतालीस',
```

## F. Packaging
- **Cover title options:** "HTTPS बदल गया?" · "क्रोम ने रोक दिया?" · "आपका ताला बदल रहा है"
- **Caption:** क्रोम अब बिना ताले वाली साइट पर रोकता है 🔒 HTTPS बंद नहीं हो रहा… पुराना HTTP जा रहा है। सर्टिफ़िकेट 47 दिन के होंगे, और क्वांटम-सेफ़ ताला भी आ रहा है। आपको बस 3 बातें याद रखनी हैं 👇
- **Hashtags:** #HTTPS #CyberSecurity #TechHindi #OnlineSafety #GoogleChrome
- **Pinned comment:** "आपने आख़िरी बार कब किसी लिंक की स्पेलिंग चेक की थी? सच बताइए 👇"

## G. QC scorecard
**Script**
- [x] Hook is 12 words and has stakes plus an interrupted normal; it opens "why did Chrome stop me?"
- [x] Hook image (red warning), text and voice land in the first 2 s
- [x] ~289 words fits the 120 s budget; the long format is earned (2 phases, 12+ beats, re-hooks at ~25/45/60/85 s)
- [x] Every line moves forward: basics → twist → 3 changes → who → what to do
- [x] The plant (rumour, L02) pays off in the twist (L11); the ID-card expiry (L09) pays off in L17
- [x] Second twist (L31: a lock ≠ an honest site) is surprising and useful
- [x] The ending loops back to L01; the question is a specific choice
- [x] Would I send this to a friend? Yes: it's practical, and L31 is news to most people

**Production**
- [x] One house style (adult.mjs); the padlock motif is at the start, middle and end
- [x] Brand: cover = first frame, signature drone, `@unfiltered.80s` handle top-left (no overlay collides)
- [x] Something changes every 2–3 s; snap zoom only at L01 and L18
- [x] Silence before L11 and L31
- [x] Numbers and English words are in the lexicon list above
- [x] Certificate dates (200/100/47 days) verified against DigiCert and Sectigo

**Truth and safety**
- [x] Sources listed at the top; the plan (quantum) is clearly separated from what has shipped (Chrome warning)
- [x] No fear-mongering: L24 says normal users are barely affected
