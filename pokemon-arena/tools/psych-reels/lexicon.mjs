// How the voice should SAY a word, when its normal spelling comes out wrong. Only the voiceover uses this; the
// subtitles keep the proper spelling. Key = the word as written in the stories (without punctuation), value = a
// spelling that makes the voice pronounce it right. Re-run make.mjs afterwards: only the lines with that word are redone.
export const LEXICON = {
  '217': 'दो सौ सत्रह', '12': 'बारह', '12:07': 'बारह बजकर सात मिनट', 'ROOM': 'रूम', 'CHECK-IN:': 'चेक-इन,', 'TOMORROW': 'टुमॉरो', '—': ',',
  '12:15': 'बारह बजकर पंद्रह मिनट', '2:13': 'दो बजकर तेरह मिनट', '2:17': 'दो बजकर सत्रह मिनट', '2:30': 'ढाई', '1': 'एक',
  'FROM': 'फ़्रॉम', 'YOUR': 'योर', 'PHONE': 'फ़ोन', 'PREVIOUS': 'प्रीवियस', 'PASSENGER': 'पैसेंजर',
  '1995':'उन्नीस सौ पचानवे', '1938': 'उन्नीस सौ अड़तीस', '1929': 'उन्नीस सौ उनतीस', '1650': 'सोलह सौ पचास', '50': 'पचास',
  // रात 3 बजे वाले दादाजी (stories/sdadaji1.mjs)
  'CCTV': 'सीसीटीवी', '3': 'तीन', '2:59': 'दो बजकर उनसठ', '3:05': 'तीन बजकर पाँच',
  // एक मौका riddle series (stories/sriddle1.mjs …): the subtitles show the digits, the voice says the words
  '2': 'दो', '5': 'पाँच', '10': 'दस', '13': 'तेरह', '15': 'पंद्रह', '17': 'सत्रह', '19': 'उन्नीस', '30': 'तीस', '45': 'पैंतालीस', '11': 'ग्यारह', '16': 'सोलह',
  // एक मौका Season 2 (scripts/riddles-ek-mauka-s2.md), #06
  '6': 'छह', '7': 'सात', '35': 'पैंतीस', '37': 'सैंतीस', '40': 'चालीस', '67': 'सड़सठ', '70': 'सत्तर',
  // unique riddles #07 #08 #12 (scripts/riddles-ek-mauka-unique.md)
  '1%': 'एक प्रतिशत', '2%': 'दो प्रतिशत', '98%': 'अट्ठानवे प्रतिशत', '99%': 'निन्यानवे प्रतिशत', '99': 'निन्यानवे', '100': 'सौ', '9': 'नौ', '1982': 'उन्नीस सौ बयासी',
  // एक मौका Season 3 #15 (scripts/riddles-ek-mauka-s3.md)
  '90': 'नब्बे',
  // 'परफ़ेक्ट': 'परफेक्ट',
};
