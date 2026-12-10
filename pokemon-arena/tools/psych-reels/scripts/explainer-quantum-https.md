# Info reel #2: "क्वांटम कंप्यूटर vs HTTPS" (script, not built yet)

> For the @unfiltered.80s page, as a follow-up to `stories/shttps.mjs` (same neon internet-city look; चिट्ठी and the spy
> drone return, so it reads as a series). **Fast pace**: one take at pace 1.3, short lines, a new visual every 1.5–2 s.
> More information plus a concrete example for every idea. It ends on ONE poll question with no answer given.
> Target length: about 85–95 s.

## Facts the script uses (researched 4 Dec 2026)
| Fact | Status | Source |
|---|---|---|
| "Harvest now, decrypt later": attackers store encrypted traffic today and decrypt it once a big quantum computer exists | well-established (the reason for every PQC deadline) | NIST / NSA guidance, Wikipedia PQC |
| Today's HTTPS keys use RSA / ECC; Shor's algorithm on a large quantum computer breaks them. 15 = 3 × 5 was the famous first quantum factoring demo | well-established | Wikipedia (Shor's algorithm) |
| RSA-2048 = a 617-digit number; classical computers would need billions of years or more ("अरबों साल" is the safe lower bound) | well-established | common estimates |
| A future large quantum computer could do it in days (recent estimates: under a week with < 1M noisy qubits). No such machine exists today | estimate | Gidney 2025 (Google Quantum AI) |
| Chrome (131+), Firefox (132+), Safari (iOS/macOS 26) use hybrid **X25519MLKEM768** (ML-KEM) by default | verified | encryptionconsulting.com, appleinsider.com |
| More than half of HTTPS traffic (Cloudflare's view) uses post-quantum key agreement (about 60–70 % in Oct 2026) | secondary sources, figures differ, so the script says "आधे से ज़्यादा" | Cloudflare Radar via technologychecker.io / postquantum.wiki |
| Post-quantum signatures are much bigger: an ML-DSA-44 signature is 2,420 bytes vs about 64 for ECDSA P-256 (≈ 38×) | verified (FIPS 204 sizes) | FIPS 204 |
| Merkle Tree Certificates: the CA signs ONE tree head for many certificates; each site sends only a small proof. Chrome + Cloudflare are testing; Chrome plans public bootstrapping in Q1 2027 and a quantum-resistant root store in Q3 2027; Cloudflare's CA targets early 2027; Let's Encrypt targets 2027 | plan, not shipped | security.googleblog.com (Feb 2026), letsencrypt.org/2026/06/03/pq-certs, infoq.com |
| NIST IR 8547 (final, 27 Oct 2026): RSA/ECC deprecated after 2030, disallowed after 2035 | secondary coverage, consistent | helpnetsecurity.com, CSA |
| Governments and big tech move first (US federal deadlines 2030/2031; Apple, Google, Cloudflare already shipping) | verified | as above |

---

## Hooks (pick one)
| # | Pattern | Voice | First frame | On-screen |
|---|---|---|---|---|
| 1 ✅ | Stakes for आप | "आपका आज का बैंक डेटा, दस साल बाद खुल सकता है!" | A glowing locked box on a shelf, a calendar flipping 2026 → 2036, the box clicks open | "2036 में खुलेगा?" |
| 2 | Impossible fact | "जो ताला आज अरबों साल में नहीं टूटता, वो कुछ दिनों में टूट सकता है!" | The padlock with a countdown | "ARBON SAAL → KUCH DIN?" |
| 3 | Evidence | "हैकर आपका डेटा अभी चुरा रहे हैं, पर खोलेंगे बाद में!" | A drone stuffing locked boxes into a godown | "CHORI AB, KHOLENGE BAAD MEIN" |

**Pick #1:** it's personal ("आपका बैंक डेटा") and has a time twist. Runner-up: #3.

---

## Script (`LINES`): one take, fast
Voice: aditya, pace 1.3. Inside a line only commas; every line ends with । ! ?

| id | text (Hindi) | visual | sfx |
|---|---|---|---|
| hook | आपका आज का बैंक डेटा, दस साल बाद खुल सकता है! | Locked box (₹ BANK DATA) on a shelf, calendar flips 2026 → 2036 fast, the box lid pops. **HOOK** | flip ticks + lock pop |
| steal | हैकर आज ताला नहीं तोड़ रहे, बस आपका लॉक्ड डेटा, जमा कर रहे हैं। | The spy drone (from the last reel) sucks locked boxes into a huge "DATA GODOWN" warehouse; a counter rises: 1 TB… 50 TB… | vacuum whoosh, coin-like clinks |
| eg1 | जैसे कोई तिजोरी उठा ले जाए, और चाबी बनने का इंतज़ार करे। | A thief carries a whole tijori on his back and sits down, a "WAITING…" loading bar over it | thud, clock tick |
| name | इसे कहते हैं, हार्वेस्ट नाउ, डिक्रिप्ट लेटर। | Big title card: "HARVEST NOW, DECRYPT LATER" with "चोरी अभी, खोलेंगे बाद में" under it | stamp |
| qc | और वो चाबी बनाएगा, क्वांटम कंप्यूटर! | Reveal: the golden "chandelier" quantum computer (how real ones look), glowing purple | riser + shimmer |
| math | आज का एच टी टी पी एस ताला, एक गणित की पहेली है। | The padlock opens like a box: inside, a big number with "= ? × ?" | click |
| eg2 | पंद्रह के फ़ैक्टर बताओ, तीन और पाँच, आसान! | "15 = 3 × 5" writes itself on a chalk-green strip, a green tick | chalk scribble, ding |
| eg3 | पर छह सौ अंकों वाली संख्या के फ़ैक्टर, आज के सुपरकंप्यूटर को भी, अरबों साल लगेंगे। | A 617-digit number scrolls past the screen; a supercomputer sweats; the timer says "1,000,000,000+ SAAL" | fast typing, fan hum |
| shor | पर एक बड़ा क्वांटम कंप्यूटर, शोर एल्गोरिदम से, यही पहेली, कुछ दिनों में सुलझा सकता है। | The chandelier glows, the same timer snaps from "ARBON SAAL" to "KUCH DIN" | impact, glitch |
| qday | आज ऐसा कंप्यूटर नहीं है, पर जिस दिन बनेगा, उसे कहते हैं, क्यू-डे। | A calendar with a red-circled "Q-DAY ?" page; a chip "ABHI NAHI · PAR TAIYARI ABHI SE" | heartbeat thump |
| rehook | तो क्या एच टी टी पी एस ख़त्म? नहीं! | The rumour cards ("HTTPS KHATAM?") get a big red NO stamp. **RE-HOOK (~35 s)** | stamp |
| new | घर वही रहेगा, बस ताला नया लगेगा, जिसे कहते हैं, पोस्ट-क्वांटम क्रिप्टोग्राफी। | A house with "https://" on the door: the old lock unscrews, a new glowing hex lock clicks in. Title "POST-QUANTUM CRYPTOGRAPHY (PQC)" | unscrew, lock click |
| two | इसके दो हिस्से हैं। | Split screen: "1 CHAABI 🔑" / "2 ID CARD 🪪" | pop pop |
| key1 | पहला, चाबी, ये बदलाव हो चुका है! | "1 CHAABI" zooms in, a green "HO CHUKA ✓" stamp | stamp |
| key2 | क्रोम, फ़ायरफ़ॉक्स और आईफ़ोन का सफ़ारी, अब एम एल केम नाम का, क्वांटम-सेफ़ ताला, पहले से लगाते हैं। | Three browser badges (text only: CHROME / FIREFOX / SAFARI) each snap on a teal "ML-KEM" lock; चिट्ठी runs through with a new glowing lock | three clicks |
| key3 | आज इंटरनेट का, आधे से ज़्यादा एच टी टी पी एस ट्रैफ़िक, इसी से चलता है। | A big pie / progress ring fills past 50 %, "AADHE SE ZYADA" | rising tick |
| cert1 | दूसरा, वेबसाइट का आईडी कार्ड, यानी सर्टिफ़िकेट। | "2 ID CARD" zooms in; the ID card from the last reel | swish |
| cert2 | क्वांटम-सेफ़ सिग्नेचर, पुराने से तीस गुना से भी बड़ा है, वेबसाइट स्लो हो जाएगी। | The card's signature grows into a huge scroll that falls on चिट्ठी; a loading spinner "SLOW…" | heavy thud, slow-down sound |
| mtc1 | इसलिए गूगल ला रहा है, मर्कल ट्री सर्टिफ़िकेट। | Title "MERKLE TREE CERTIFICATES" with a glowing tree diagram drawing itself | sparkle |
| eg4 | जैसे हर मेहमान का अलग पास बनाने की जगह, एक लिस्ट पर, एक ही मुहर लगा दो। | Wedding-gate example: a guard stamping 100 separate passes (tired) → ONE stamp on a guest list, everyone walks in | stamp ×5 → one big stamp, cheer |
| mtc2 | क्रोम, क्लाउडफ़्लेयर और लेट्स एनक्रिप्ट, दो हज़ार सत्ताईस से, इन्हें लाने की तैयारी में हैं। | A timeline bar: "2026 TEST → 2027 LAUNCH PLAN", three name chips | ticks |
| nist | और अमेरिका की निस्ट ने डेडलाइन दे दी, पुराने ताले, दो हज़ार तीस से हटने शुरू, और पैंतीस के बाद बंद! | A countdown board: "2030: HATNA SHURU" → "2035: BAND ✗" with the old lock crossed out | alarm blip, gavel |
| who1 | असर किस पर? सबसे पहले बदल रही हैं, सरकारें और बड़ी टेक कंपनियाँ। | Buildings light up teal one by one: GOVT, TECH… | power-up |
| who2 | जिन वेबसाइट्स के सर्वर पुराने हैं, उन्हें अपडेट करना ही होगा। | A dusty old server with cobwebs gets an "UPDATE REQUIRED" banner | error beep |
| who3 | और बिना अपडेट वाले पुराने फ़ोन, पुराने ताले पर ही अटके रहेंगे। | An old cracked phone stuck behind with the old grey lock; new phones move ahead | sad trombone (short) |
| tip1 | आपको क्या करना है? फ़ोन और ब्राउज़र अपडेट रखो, बस! | Tip card 1: an update bar fills, the lock turns teal | ding |
| tip2 | और बैंकिंग के लिए, ऐसा फ़ोन मत चलाओ, जिसे अपडेट नहीं मिलते। | Tip card 2: the old phone + bank app crossed out | buzzer |
| q | अब बताओ, हैकर ने आज चार चीज़ें चुराकर रख लीं, क्यू-डे पर, सबसे बड़ा ख़तरा किसका? | The godown shelf with 4 locked boxes, a "Q-DAY" calendar above. Topline: "SABSE BADA KHATRA?" | impact |
| opts | ए— आज का ओटीपी, बी— आपकी मेडिकल रिपोर्ट, सी— कल की मूवी टिकट, डी— पुरानी इंस्टा स्टोरी। | 4 option tags pop in sync with the letters (measured word times) | 4 pops |
| poll | पोल में वोट करो, कमेंट में बताओ, सही जवाब, अगली वीडियो में! | "POLL MEIN VOTE KARO · A/B/C/D", "SAHI JAWAB: AGLI VIDEO MEIN" | chime |
| outro | ऐसी ही काम की बातों के लिए, फ़ॉलो करो! | "FOLLOW @unfiltered.80s" + heart; then the question card holds 3 s for the poll sticker | notif |

**Words:** about 285 spoken words in 31 lines. At pace 1.3 that's roughly **85–95 s**. If it runs long, cut `two` and `eg1` first.

**Poll answer (NOT in the video, for the next one):** **B) the medical report.** It stays valuable for years, so "harvest now, decrypt later" hurts it most. The OTP expires in minutes, the movie ticket after the show, and the old story is already public.

## Voice notes
- Spelled out for Sarvam: एच टी टी पी एस, एम एल केम (ML-KEM), निस्ट (NIST), क्यू-डे (Q-Day), शोर (Shor), मर्कल (Merkle), लेट्स एनक्रिप्ट.
- Run the STT check on every cut; measure the `opts` word times (vid/onsets.mjs).

## Packaging
- **Cover:** "2036 में खुलेगा?" over the locked box (frame 1).
- **Caption:** क्वांटम कंप्यूटर आज का एच टी टी पी एस ताला तोड़ सकता है 🔐 हैकर अभी डेटा जमा कर रहे हैं, खोलेंगे बाद में। पर आपके क्रोम में नया ताला पहले से लगा है! पूरी बात वीडियो में 👇
- **Hashtags:** #QuantumComputing #CyberSecurity #HTTPS #TechHindi #OnlineSafety
- **Pinned comment:** "4 में से सबसे बड़ा ख़तरा किसका? A/B/C/D 👇 सही जवाब अगली वीडियो में!"
