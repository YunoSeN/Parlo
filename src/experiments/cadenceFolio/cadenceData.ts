export interface SyllableUnit {
  text: string;
  reading?: string;
  gloss: string;
  /** Normalized fundamental pitch 0.0 (low) .. 1.0 (high) */
  pitch: number;
  /** Normalized syllabic weight/stress 0.0 (unstressed) .. 1.0 (primary accent) */
  stress: number;
  /** Relative duration in milliseconds */
  durationMs: number;
  pauseAfter?: boolean;
  liaisonNext?: boolean;
  toneLabel?: string;
}

export interface CadencePhrase {
  id: string;
  languageCode: string;
  folioNumber: string;
  rhythmArchetype: string;
  situation: string;
  fullText: string;
  reading?: string;
  englishTranslation: string;
  cadenceEssay: string;
  syllables: SyllableUnit[];
}

export interface VocalImprintSample {
  id: string;
  phraseId: string;
  languageCode: string;
  timestamp: number;
  source: "microphone" | "rehearsal";
  /** Pitch value (0..1) per syllable index */
  learnerPitches: number[];
  /** Stress/amplitude value (0..1) per syllable index */
  learnerStresses: number[];
  alignmentScore: number;
  pitchMeanDiff: number;
  dynamicRangeRatio: number;
}

export interface StampSpec {
  spokes: { angleDeg: number; pitch: number; stress: number; pauseAfter: boolean }[];
  averagePitch: number;
  averageStress: number;
  pauseCount: number;
  liaisonCount: number;
  alignmentScore: number;
}

export const CADENCE_PHRASES: CadencePhrase[] = [
  // SPANISH (es) — Syllable-Timed Compás
  {
    id: "es-cortado",
    languageCode: "es",
    folioNumber: "I · ES-01",
    rhythmArchetype: "Syllable-Timed Compás",
    situation: "Madrid Morning Espresso Bar",
    fullText: "Cuando puedas, ¿me pones un cortado?",
    englishTranslation: "Whenever you have a moment, could you make me a cortado?",
    cadenceEssay:
      "Spanish gives every syllable near-equal rhythmic width—no swallowed schwas—while warm café requests rise gently across the question body and settle crisp on 'cortado'.",
    syllables: [
      { text: "Cuan-", gloss: "when", pitch: 0.42, stress: 0.68, durationMs: 240, liaisonNext: true },
      { text: "do", gloss: "(when)", pitch: 0.48, stress: 0.35, durationMs: 210 },
      { text: "pue-", gloss: "you can", pitch: 0.66, stress: 0.85, durationMs: 270 },
      { text: "das,", gloss: "(subj.)", pitch: 0.54, stress: 0.32, durationMs: 260, pauseAfter: true },
      { text: "¿me", gloss: "to me", pitch: 0.44, stress: 0.3, durationMs: 190, liaisonNext: true },
      { text: "po-", gloss: "you pour", pitch: 0.62, stress: 0.8, durationMs: 240 },
      { text: "nes", gloss: "(2sg)", pitch: 0.56, stress: 0.36, durationMs: 210, liaisonNext: true },
      { text: "un", gloss: "a", pitch: 0.52, stress: 0.28, durationMs: 185 },
      { text: "cor-", gloss: "cortado", pitch: 0.58, stress: 0.42, durationMs: 210 },
      { text: "ta-", gloss: "(coffee)", pitch: 0.78, stress: 0.94, durationMs: 290 },
      { text: "do?", gloss: "espresso", pitch: 0.48, stress: 0.35, durationMs: 260 },
    ],
  },
  {
    id: "es-horno",
    languageCode: "es",
    folioNumber: "I · ES-02",
    rhythmArchetype: "Syllable-Timed Compás",
    situation: "Lavapiés Bakery Counter",
    fullText: "¿Qué tenéis recién hecho hoy?",
    englishTranslation: "What do you have freshly baked today?",
    cadenceEssay:
      "Open-question melodies in Peninsular Spanish peak sharply on the interrogative 'Qué' before gliding downward across a clean, even drumbeat of syllables.",
    syllables: [
      { text: "¿Qué", gloss: "what", pitch: 0.86, stress: 0.95, durationMs: 260 },
      { text: "te-", gloss: "you have", pitch: 0.68, stress: 0.42, durationMs: 210 },
      { text: "néis", gloss: "(pl.)", pitch: 0.72, stress: 0.82, durationMs: 270 },
      { text: "re-", gloss: "just", pitch: 0.56, stress: 0.35, durationMs: 200 },
      { text: "cién", gloss: "freshly", pitch: 0.64, stress: 0.76, durationMs: 260, liaisonNext: true },
      { text: "he-", gloss: "made", pitch: 0.52, stress: 0.7, durationMs: 240 },
      { text: "cho", gloss: "(baked)", pitch: 0.44, stress: 0.35, durationMs: 210, liaisonNext: true },
      { text: "hoy?", gloss: "today", pitch: 0.36, stress: 0.66, durationMs: 290 },
    ],
  },

  // FRENCH (fr) — Final-Stress Liaison Legato
  {
    id: "fr-creme",
    languageCode: "fr",
    folioNumber: "II · FR-01",
    rhythmArchetype: "Final-Stress Liaison Legato",
    situation: "Paris Left Bank Café",
    fullText: "Bonjour, je prendrais un café crème.",
    englishTranslation: "Hello, I would like a coffee with cream.",
    cadenceEssay:
      "French removes individual word stress in favor of smooth rhythmic groups: syllables glide evenly at nearly flat tension until lifting gracefully on the final syllable of each phrase group.",
    syllables: [
      { text: "Bon-", gloss: "good", pitch: 0.44, stress: 0.42, durationMs: 230 },
      { text: "jour,", gloss: "day", pitch: 0.74, stress: 0.86, durationMs: 320, pauseAfter: true },
      { text: "je", gloss: "I", pitch: 0.4, stress: 0.28, durationMs: 185 },
      { text: "pren-", gloss: "would", pitch: 0.45, stress: 0.38, durationMs: 210 },
      { text: "drais", gloss: "take", pitch: 0.56, stress: 0.62, durationMs: 240, liaisonNext: true },
      { text: "un", gloss: "a", pitch: 0.52, stress: 0.34, durationMs: 200 },
      { text: "ca-", gloss: "coffee", pitch: 0.54, stress: 0.38, durationMs: 210 },
      { text: "fé", gloss: "(bean)", pitch: 0.64, stress: 0.55, durationMs: 230, liaisonNext: true },
      { text: "crème.", gloss: "cream", pitch: 0.4, stress: 0.92, durationMs: 360 },
    ],
  },
  {
    id: "fr-roman",
    languageCode: "fr",
    folioNumber: "II · FR-02",
    rhythmArchetype: "Final-Stress Liaison Legato",
    situation: "Saint-Germain Bookshop",
    fullText: "Je cherche un roman assez immersif.",
    englishTranslation: "I'm looking for a fairly immersive novel.",
    cadenceEssay:
      "Notice how 'cherche un' links across the word boundary without a glottal stop, carrying momentum forward until the long open vowel of 'immersif'.",
    syllables: [
      { text: "Je", gloss: "I", pitch: 0.42, stress: 0.3, durationMs: 185 },
      { text: "cherche", gloss: "seek", pitch: 0.55, stress: 0.6, durationMs: 250, liaisonNext: true },
      { text: "un", gloss: "a", pitch: 0.5, stress: 0.32, durationMs: 190 },
      { text: "ro-", gloss: "novel", pitch: 0.54, stress: 0.38, durationMs: 210 },
      { text: "man", gloss: "(book)", pitch: 0.68, stress: 0.78, durationMs: 290, pauseAfter: true },
      { text: "as-", gloss: "fairly", pitch: 0.48, stress: 0.35, durationMs: 200 },
      { text: "sez", gloss: "(enough)", pitch: 0.58, stress: 0.52, durationMs: 230, liaisonNext: true },
      { text: "im-", gloss: "im-", pitch: 0.52, stress: 0.36, durationMs: 200 },
      { text: "mer-", gloss: "-mers-", pitch: 0.58, stress: 0.44, durationMs: 220 },
      { text: "sif.", gloss: "-ive", pitch: 0.38, stress: 0.94, durationMs: 360 },
    ],
  },

  // JAPANESE (ja) — Moraic Pitch-Accent
  {
    id: "ja-osusume",
    languageCode: "ja",
    folioNumber: "III · JA-01",
    rhythmArchetype: "Moraic Pitch-Accent",
    situation: "Shimokitazawa Wooden Counter",
    fullText: "今日のおすすめは何ですか？",
    reading: "Kyou no osusume wa nan desu ka?",
    englishTranslation: "What is today's recommendation?",
    cadenceEssay:
      "Japanese does not use heavy volume stress—it uses crisp equal-length morae with high/low pitch plateaus. 'Kyou' drops sharply (H-L), while 'o-su-su-me' steps up cleanly (L-H-H-H).",
    syllables: [
      { text: "きょ", reading: "kyo", gloss: "to-", pitch: 0.8, stress: 0.6, durationMs: 210, toneLabel: "H" },
      { text: "う", reading: "u", gloss: "-day", pitch: 0.38, stress: 0.42, durationMs: 200, toneLabel: "L", liaisonNext: true },
      { text: "の", reading: "no", gloss: "'s", pitch: 0.36, stress: 0.38, durationMs: 195, toneLabel: "L" },
      { text: "お", reading: "o", gloss: "(hon.)", pitch: 0.34, stress: 0.38, durationMs: 195, toneLabel: "L" },
      { text: "す", reading: "su", gloss: "re-", pitch: 0.72, stress: 0.55, durationMs: 200, toneLabel: "H" },
      { text: "す", reading: "su", gloss: "-com-", pitch: 0.74, stress: 0.55, durationMs: 200, toneLabel: "H" },
      { text: "め", reading: "me", gloss: "-mend", pitch: 0.76, stress: 0.58, durationMs: 210, toneLabel: "H", liaisonNext: true },
      { text: "は", reading: "wa", gloss: "(topic)", pitch: 0.7, stress: 0.46, durationMs: 220, toneLabel: "H", pauseAfter: true },
      { text: "な", reading: "na", gloss: "what", pitch: 0.84, stress: 0.76, durationMs: 220, toneLabel: "H" },
      { text: "ん", reading: "n", gloss: "(n)", pitch: 0.42, stress: 0.42, durationMs: 190, toneLabel: "L" },
      { text: "で", reading: "de", gloss: "is", pitch: 0.4, stress: 0.4, durationMs: 190, toneLabel: "L" },
      { text: "す", reading: "su", gloss: "(pol.)", pitch: 0.46, stress: 0.34, durationMs: 185, toneLabel: "L" },
      { text: "か？", reading: "ka", gloss: "(?)", pitch: 0.78, stress: 0.62, durationMs: 250, toneLabel: "H↑" },
    ],
  },
  {
    id: "ja-oishii",
    languageCode: "ja",
    folioNumber: "III · JA-02",
    rhythmArchetype: "Moraic Pitch-Accent",
    situation: "Complimenting the Chef",
    fullText: "とても美味しいですね。",
    reading: "Totemo oishii desu ne.",
    englishTranslation: "It really is delicious, isn't it?",
    cadenceEssay:
      "The warm conversational tag 'desu ne' settles gently downward at the end, giving sincere appreciation without theatrical exaggeration.",
    syllables: [
      { text: "と", reading: "to", gloss: "very", pitch: 0.36, stress: 0.44, durationMs: 195, toneLabel: "L" },
      { text: "て", reading: "te", gloss: "(very)", pitch: 0.76, stress: 0.62, durationMs: 205, toneLabel: "H" },
      { text: "も", reading: "mo", gloss: "(ly)", pitch: 0.74, stress: 0.54, durationMs: 210, toneLabel: "H", pauseAfter: true },
      { text: "お", reading: "o", gloss: "de-", pitch: 0.38, stress: 0.42, durationMs: 195, toneLabel: "L" },
      { text: "い", reading: "i", gloss: "-li-", pitch: 0.76, stress: 0.6, durationMs: 205, toneLabel: "H" },
      { text: "し", reading: "shi", gloss: "-cious", pitch: 0.82, stress: 0.72, durationMs: 220, toneLabel: "H" },
      { text: "い", reading: "i", gloss: "(long)", pitch: 0.46, stress: 0.44, durationMs: 210, toneLabel: "L" },
      { text: "で", reading: "de", gloss: "is", pitch: 0.4, stress: 0.38, durationMs: 190, toneLabel: "L" },
      { text: "す", reading: "su", gloss: "(pol.)", pitch: 0.36, stress: 0.32, durationMs: 180, toneLabel: "L" },
      { text: "ね。", reading: "ne", gloss: "(warm)", pitch: 0.3, stress: 0.48, durationMs: 260, toneLabel: "L↓" },
    ],
  },

  // GERMAN (de) — Root-Stress Trochee
  {
    id: "de-abstimmen",
    languageCode: "de",
    folioNumber: "IV · DE-01",
    rhythmArchetype: "Stress-Timed Trochee",
    situation: "Berlin Design Studio Sync",
    fullText: "Könnten wir das kurz abstimmen?",
    englishTranslation: "Could we briefly align on that?",
    cadenceEssay:
      "German is strongly stress-timed: root syllables punch decisively forward ('Könn-', 'kurz', 'ab-') while unstressed endings compress lightly between beats.",
    syllables: [
      { text: "Könn-", gloss: "could", pitch: 0.72, stress: 0.88, durationMs: 260 },
      { text: "ten", gloss: "(subj.)", pitch: 0.48, stress: 0.28, durationMs: 170 },
      { text: "wir", gloss: "we", pitch: 0.5, stress: 0.34, durationMs: 185 },
      { text: "das", gloss: "that", pitch: 0.46, stress: 0.38, durationMs: 195 },
      { text: "kurz", gloss: "briefly", pitch: 0.68, stress: 0.78, durationMs: 250, pauseAfter: true },
      { text: "ab-", gloss: "align", pitch: 0.84, stress: 0.96, durationMs: 280 },
      { text: "stim-", gloss: "(tune)", pitch: 0.62, stress: 0.56, durationMs: 230 },
      { text: "men?", gloss: "(inf.)", pitch: 0.74, stress: 0.32, durationMs: 240 },
    ],
  },
  {
    id: "de-hafermilch",
    languageCode: "de",
    folioNumber: "IV · DE-02",
    rhythmArchetype: "Stress-Timed Trochee",
    situation: "Mitte Specialty Roastery",
    fullText: "Ich hätte gern einen Hafer-Latte.",
    englishTranslation: "I would love an oat-milk latte.",
    cadenceEssay:
      "Compound nouns like 'Hafer-Latte' carry strong primary stress on the first element ('Ha-') and clear secondary stress on the second ('Lat-').",
    syllables: [
      { text: "Ich", gloss: "I", pitch: 0.44, stress: 0.36, durationMs: 180 },
      { text: "hät-", gloss: "would", pitch: 0.66, stress: 0.78, durationMs: 240 },
      { text: "te", gloss: "have", pitch: 0.46, stress: 0.28, durationMs: 165 },
      { text: "gern", gloss: "gladly", pitch: 0.6, stress: 0.68, durationMs: 240, pauseAfter: true },
      { text: "ei-", gloss: "an", pitch: 0.48, stress: 0.38, durationMs: 185 },
      { text: "nen", gloss: "(acc.)", pitch: 0.42, stress: 0.25, durationMs: 165 },
      { text: "Ha-", gloss: "oat", pitch: 0.82, stress: 0.94, durationMs: 280 },
      { text: "fer-", gloss: "(oat)", pitch: 0.58, stress: 0.34, durationMs: 185 },
      { text: "Lat-", gloss: "latte", pitch: 0.64, stress: 0.72, durationMs: 260 },
      { text: "te.", gloss: "(milk)", pitch: 0.36, stress: 0.3, durationMs: 230 },
    ],
  },

  // ITALIAN (it) — Bel Canto Penultimate Swell
  {
    id: "it-zona",
    languageCode: "it",
    folioNumber: "V · IT-01",
    rhythmArchetype: "Bel Canto Penultimate Swell",
    situation: "Brera Apartment Viewing",
    fullText: "Com’è la zona la sera?",
    englishTranslation: "What is the neighborhood like in the evening?",
    cadenceEssay:
      "Italian sings on pure open vowels held generously on the stressed penultimate syllable ('zo-', 'se-'), with dramatic melodic arcs that fall or soar cleanly.",
    syllables: [
      { text: "Co-", gloss: "how", pitch: 0.52, stress: 0.42, durationMs: 210 },
      { text: "m’è", gloss: "is", pitch: 0.74, stress: 0.78, durationMs: 250 },
      { text: "la", gloss: "the", pitch: 0.56, stress: 0.32, durationMs: 185 },
      { text: "zo-", gloss: "area", pitch: 0.86, stress: 0.94, durationMs: 330 },
      { text: "na", gloss: "(zone)", pitch: 0.5, stress: 0.35, durationMs: 205, pauseAfter: true },
      { text: "la", gloss: "in the", pitch: 0.48, stress: 0.32, durationMs: 185 },
      { text: "se-", gloss: "eve-", pitch: 0.78, stress: 0.88, durationMs: 320 },
      { text: "ra?", gloss: "-ning", pitch: 0.64, stress: 0.38, durationMs: 250 },
    ],
  },
  {
    id: "it-banco",
    languageCode: "it",
    folioNumber: "V · IT-02",
    rhythmArchetype: "Bel Canto Penultimate Swell",
    situation: "Milanese Morning Bar",
    fullText: "Mi fa un macchiato al banco?",
    englishTranslation: "Could you make me a macchiato at the bar?",
    cadenceEssay:
      "Double consonants ('-cchia-') briefly suspend time right before releasing onto a rich, resonant vowel.",
    syllables: [
      { text: "Mi", gloss: "for me", pitch: 0.46, stress: 0.34, durationMs: 190 },
      { text: "fa", gloss: "you make", pitch: 0.64, stress: 0.72, durationMs: 240, liaisonNext: true },
      { text: "un", gloss: "a", pitch: 0.54, stress: 0.32, durationMs: 185 },
      { text: "mac-", gloss: "stained", pitch: 0.58, stress: 0.48, durationMs: 220 },
      { text: "chia-", gloss: "(milk)", pitch: 0.84, stress: 0.92, durationMs: 320 },
      { text: "to", gloss: "(coffee)", pitch: 0.54, stress: 0.35, durationMs: 200, liaisonNext: true },
      { text: "al", gloss: "at the", pitch: 0.5, stress: 0.34, durationMs: 195 },
      { text: "ban-", gloss: "bar", pitch: 0.76, stress: 0.86, durationMs: 290 },
      { text: "co?", gloss: "counter", pitch: 0.6, stress: 0.36, durationMs: 250 },
    ],
  },

  // MANDARIN (zh) — Four-Tone Contour
  {
    id: "zh-wulong",
    languageCode: "zh",
    folioNumber: "VI · ZH-01",
    rhythmArchetype: "Lexical Four-Tone Contour",
    situation: "Dadaocheng Teahouse",
    fullText: "请问，推荐一款热茶吗？",
    reading: "Qǐngwèn, tuījiàn yì kuǎn rè chá ma?",
    englishTranslation: "Excuse me, could you recommend a warm tea?",
    cadenceEssay:
      "In Mandarin, pitch contour IS meaning: 1st tone holds high level ('tuī'), 2nd tone climbs swiftly ('chá'), 3rd dips low ('qǐng', 'kuǎn'), and 4th drops sharply ('wèn', 'jiàn', 'rè').",
    syllables: [
      { text: "请", reading: "qǐng", gloss: "please", pitch: 0.28, stress: 0.65, durationMs: 280, toneLabel: "T3 ↘↗" },
      { text: "问，", reading: "wèn", gloss: "ask", pitch: 0.42, stress: 0.82, durationMs: 240, toneLabel: "T4 ↘", pauseAfter: true },
      { text: "推", reading: "tuī", gloss: "push", pitch: 0.88, stress: 0.76, durationMs: 270, toneLabel: "T1 →" },
      { text: "荐", reading: "jiàn", gloss: "recom.", pitch: 0.44, stress: 0.8, durationMs: 240, toneLabel: "T4 ↘" },
      { text: "一", reading: "yì", gloss: "one", pitch: 0.52, stress: 0.45, durationMs: 200, toneLabel: "T4" },
      { text: "款", reading: "kuǎn", gloss: "(kind)", pitch: 0.24, stress: 0.7, durationMs: 290, toneLabel: "T3 ↘↗" },
      { text: "热", reading: "rè", gloss: "hot", pitch: 0.48, stress: 0.86, durationMs: 230, toneLabel: "T4 ↘" },
      { text: "茶", reading: "chá", gloss: "tea", pitch: 0.76, stress: 0.82, durationMs: 280, toneLabel: "T2 ↗" },
      { text: "吗？", reading: "ma", gloss: "(?)", pitch: 0.54, stress: 0.3, durationMs: 195, toneLabel: "Neutral" },
    ],
  },
  {
    id: "zh-huaxiang",
    languageCode: "zh",
    folioNumber: "VI · ZH-02",
    rhythmArchetype: "Lexical Four-Tone Contour",
    situation: "Choosing Oolong Aroma",
    fullText: "我喜欢带一点花香的茶。",
    reading: "Wǒ xǐhuan dài yìdiǎn huāxiāng de chá.",
    englishTranslation: "I like tea with a hint of floral aroma.",
    cadenceEssay:
      "Notice the third-tone sandhi at the start: two dipping tones together ('wǒ xǐ-') glide into a rising 2nd tone on 'wǒ' so your voice flows effortlessly.",
    syllables: [
      { text: "我", reading: "wó", gloss: "I", pitch: 0.68, stress: 0.62, durationMs: 240, toneLabel: "T2↗ (sandhi)" },
      { text: "喜", reading: "xǐ", gloss: "like", pitch: 0.25, stress: 0.72, durationMs: 260, toneLabel: "T3 ↘" },
      { text: "欢", reading: "huan", gloss: "(enjoy)", pitch: 0.48, stress: 0.34, durationMs: 190, toneLabel: "Neutral" },
      { text: "带", reading: "dài", gloss: "carry", pitch: 0.44, stress: 0.74, durationMs: 230, toneLabel: "T4 ↘" },
      { text: "一", reading: "yì", gloss: "a", pitch: 0.56, stress: 0.42, durationMs: 190, toneLabel: "T4" },
      { text: "点", reading: "diǎn", gloss: "little", pitch: 0.26, stress: 0.68, durationMs: 260, toneLabel: "T3 ↘↗", pauseAfter: true },
      { text: "花", reading: "huā", gloss: "flower", pitch: 0.9, stress: 0.88, durationMs: 270, toneLabel: "T1 →" },
      { text: "香", reading: "xiāng", gloss: "scent", pitch: 0.88, stress: 0.84, durationMs: 270, toneLabel: "T1 →" },
      { text: "的", reading: "de", gloss: "'s", pitch: 0.5, stress: 0.28, durationMs: 170, toneLabel: "Neutral" },
      { text: "茶。", reading: "chá", gloss: "tea", pitch: 0.78, stress: 0.86, durationMs: 300, toneLabel: "T2 ↗" },
    ],
  },

  // KOREAN (ko) — Intonational Taegeuk Phase
  {
    id: "ko-norae",
    languageCode: "ko",
    folioNumber: "VII · KO-01",
    rhythmArchetype: "Intonational Phrase-Wave",
    situation: "Seongsu Vinyl Listening Café",
    fullText: "지금 나오는 노래 정말 좋네요.",
    reading: "Jigeum naoneun norae jeongmal jonneyo.",
    englishTranslation: "The song playing right now is really lovely.",
    cadenceEssay:
      "Seoul Korean unfolds in calm accentual phrases that bow softly upward on polite endings like '-네요', adding warmth and conversational openness.",
    syllables: [
      { text: "지", reading: "ji", gloss: "now", pitch: 0.42, stress: 0.45, durationMs: 200 },
      { text: "금", reading: "geum", gloss: "(right)", pitch: 0.6, stress: 0.58, durationMs: 220, pauseAfter: true },
      { text: "나", reading: "na", gloss: "com-", pitch: 0.48, stress: 0.48, durationMs: 210 },
      { text: "오", reading: "o", gloss: "-ing", pitch: 0.64, stress: 0.6, durationMs: 220 },
      { text: "는", reading: "neun", gloss: "out", pitch: 0.56, stress: 0.4, durationMs: 200 },
      { text: "노", reading: "no", gloss: "song", pitch: 0.52, stress: 0.5, durationMs: 210 },
      { text: "래", reading: "rae", gloss: "(melody)", pitch: 0.7, stress: 0.68, durationMs: 240, pauseAfter: true },
      { text: "정", reading: "jeong", gloss: "really", pitch: 0.62, stress: 0.76, durationMs: 240 },
      { text: "말", reading: "mal", gloss: "(truly)", pitch: 0.78, stress: 0.85, durationMs: 260 },
      { text: "좋", reading: "jon", gloss: "good", pitch: 0.64, stress: 0.82, durationMs: 250 },
      { text: "네", reading: "ne", gloss: "(warm)", pitch: 0.56, stress: 0.54, durationMs: 220 },
      { text: "요.", reading: "yo", gloss: "(pol.)", pitch: 0.72, stress: 0.62, durationMs: 270 },
    ],
  },
  {
    id: "ko-americano",
    languageCode: "ko",
    folioNumber: "VII · KO-02",
    rhythmArchetype: "Intonational Phrase-Wave",
    situation: "Ordering Iced Coffee",
    fullText: "아이스 라떼 한 잔 주세요.",
    reading: "Aiseu ratte han jan juseyo.",
    englishTranslation: "One iced latte, please.",
    cadenceEssay:
      "Count phrases smoothly ('han jan') as one compact rhythmic unit before easing cleanly into the polite request 'juseyo'.",
    syllables: [
      { text: "아", reading: "a", gloss: "iced", pitch: 0.48, stress: 0.5, durationMs: 205 },
      { text: "이", reading: "i", gloss: "(i-)", pitch: 0.62, stress: 0.58, durationMs: 210 },
      { text: "스", reading: "seu", gloss: "(-ced)", pitch: 0.54, stress: 0.42, durationMs: 195 },
      { text: "라", reading: "ra", gloss: "latte", pitch: 0.66, stress: 0.68, durationMs: 225 },
      { text: "떼", reading: "tte", gloss: "(milk)", pitch: 0.74, stress: 0.74, durationMs: 235, pauseAfter: true },
      { text: "한", reading: "han", gloss: "one", pitch: 0.56, stress: 0.72, durationMs: 220 },
      { text: "잔", reading: "jan", gloss: "cup", pitch: 0.7, stress: 0.78, durationMs: 235 },
      { text: "주", reading: "ju", gloss: "give", pitch: 0.52, stress: 0.6, durationMs: 210 },
      { text: "세", reading: "se", gloss: "(pol.)", pitch: 0.64, stress: 0.56, durationMs: 220 },
      { text: "요.", reading: "yo", gloss: "please", pitch: 0.76, stress: 0.64, durationMs: 270 },
    ],
  },

  // PORTUGUESE (pt) — Atlantic Nasal Swell
  {
    id: "pt-cafezinho",
    languageCode: "pt",
    folioNumber: "VIII · PT-01",
    rhythmArchetype: "Atlantic Nasal Swell",
    situation: "Sunny Corner Padaria",
    fullText: "Olá, queria um cafezinho, por favor.",
    englishTranslation: "Hello, I'd love a small coffee, please.",
    cadenceEssay:
      "Portuguese blends open, resonant nasal vowels with lyrical diminutive endings like '-zinho' that cradle the stressed syllable gently before tapering softly.",
    syllables: [
      { text: "O-", gloss: "he-", pitch: 0.48, stress: 0.42, durationMs: 205 },
      { text: "lá,", gloss: "-llo", pitch: 0.78, stress: 0.86, durationMs: 280, pauseAfter: true },
      { text: "que-", gloss: "I'd", pitch: 0.46, stress: 0.34, durationMs: 190 },
      { text: "ri-", gloss: "like", pitch: 0.68, stress: 0.76, durationMs: 250 },
      { text: "a", gloss: "(want)", pitch: 0.56, stress: 0.32, durationMs: 185, liaisonNext: true },
      { text: "um", gloss: "a", pitch: 0.52, stress: 0.4, durationMs: 210 },
      { text: "ca-", gloss: "cof-", pitch: 0.5, stress: 0.36, durationMs: 195 },
      { text: "fe-", gloss: "-fee", pitch: 0.58, stress: 0.42, durationMs: 205 },
      { text: "zi-", gloss: "(small)", pitch: 0.82, stress: 0.94, durationMs: 310 },
      { text: "nho,", gloss: "(warm)", pitch: 0.46, stress: 0.34, durationMs: 210, pauseAfter: true },
      { text: "por", gloss: "for", pitch: 0.44, stress: 0.34, durationMs: 190 },
      { text: "fa-", gloss: "fa-", pitch: 0.52, stress: 0.42, durationMs: 210 },
      { text: "vor.", gloss: "-vor", pitch: 0.64, stress: 0.8, durationMs: 300 },
    ],
  },
  {
    id: "pt-forno",
    languageCode: "pt",
    folioNumber: "VIII · PT-02",
    rhythmArchetype: "Atlantic Nasal Swell",
    situation: "Fresh Pastries at the Counter",
    fullText: "O pão de queijo saiu agora?",
    englishTranslation: "Did the cheese bread just come out?",
    cadenceEssay:
      "Nasal diphthongs ('pão') carry lingering vocal color; questions lift buoyantly on the penultimate syllable of 'agora'.",
    syllables: [
      { text: "O", gloss: "the", pitch: 0.42, stress: 0.28, durationMs: 180 },
      { text: "pão", gloss: "bread", pitch: 0.72, stress: 0.86, durationMs: 290, liaisonNext: true },
      { text: "de", gloss: "of", pitch: 0.52, stress: 0.3, durationMs: 175 },
      { text: "quei-", gloss: "cheese", pitch: 0.78, stress: 0.9, durationMs: 280 },
      { text: "jo", gloss: "(cheese)", pitch: 0.5, stress: 0.34, durationMs: 200, pauseAfter: true },
      { text: "sa-", gloss: "came", pitch: 0.48, stress: 0.36, durationMs: 195 },
      { text: "iu", gloss: "out", pitch: 0.66, stress: 0.78, durationMs: 255, liaisonNext: true },
      { text: "a-", gloss: "right", pitch: 0.56, stress: 0.38, durationMs: 195 },
      { text: "go-", gloss: "now", pitch: 0.84, stress: 0.92, durationMs: 300 },
      { text: "ra?", gloss: "(?)", pitch: 0.54, stress: 0.34, durationMs: 240 },
    ],
  },
];

export function getCadencePhrasesForLanguage(languageCode: string): CadencePhrase[] {
  const matched = CADENCE_PHRASES.filter((p) => p.languageCode === languageCode);
  return matched.length > 0 ? matched : CADENCE_PHRASES.slice(0, 2);
}

/**
 * Computes alignment score (0..100) comparing learner pitch contour & dynamic range
 * against the target phrase's prosodic trajectory.
 */
export function computeAlignmentScore(
  phrase: CadencePhrase,
  learnerPitches: number[],
  learnerStresses: number[]
): { alignmentScore: number; pitchMeanDiff: number; dynamicRangeRatio: number } {
  const n = phrase.syllables.length;
  if (n === 0) {
    return { alignmentScore: 0, pitchMeanDiff: 1, dynamicRangeRatio: 0 };
  }

  let pitchErrSum = 0;
  let stressErrSum = 0;
  let minTarget = 1;
  let maxTarget = 0;
  let minLearner = 1;
  let maxLearner = 0;

  for (let i = 0; i < n; i++) {
    const targetP = phrase.syllables[i].pitch;
    const targetS = phrase.syllables[i].stress;
    const lp = clamp01(learnerPitches[i] ?? targetP);
    const ls = clamp01(learnerStresses[i] ?? targetS);

    pitchErrSum += Math.abs(targetP - lp);
    stressErrSum += Math.abs(targetS - ls);

    minTarget = Math.min(minTarget, targetP);
    maxTarget = Math.max(maxTarget, targetP);
    minLearner = Math.min(minLearner, lp);
    maxLearner = Math.max(maxLearner, lp);
  }

  const pitchMeanDiff = pitchErrSum / n;
  const stressMeanDiff = stressErrSum / n;
  const targetRange = Math.max(0.08, maxTarget - minTarget);
  const learnerRange = Math.max(0, maxLearner - minLearner);
  const dynamicRangeRatio = Math.min(1.4, learnerRange / targetRange);

  const rangePenalty = Math.abs(1 - Math.min(1.15, dynamicRangeRatio)) * 0.22;
  const rawScore = 1 - (pitchMeanDiff * 1.35 + stressMeanDiff * 0.65 + rangePenalty);
  const alignmentScore = Math.round(Math.max(12, Math.min(100, rawScore * 100)));

  return {
    alignmentScore,
    pitchMeanDiff: Number(pitchMeanDiff.toFixed(3)),
    dynamicRangeRatio: Number(dynamicRangeRatio.toFixed(2)),
  };
}

/**
 * Generates deterministic simulated rehearsal traces so learners without mic access
 * can immediately see and compare contour flattening vs natural expressive cadence.
 */
export function generateDemoImprint(
  phrase: CadencePhrase,
  attemptIndex: number
): VocalImprintSample {
  const flattenFactor = attemptIndex % 2 === 0 ? 0.42 : 0.78;
  const bias = attemptIndex % 2 === 0 ? -0.05 : 0.02;

  const learnerPitches = phrase.syllables.map((s, idx) => {
    const wave = Math.sin(idx * 1.7 + attemptIndex * 1.1) * 0.045;
    const meanCentered = 0.54 + (s.pitch - 0.54) * flattenFactor + wave + bias;
    return Number(clamp01(meanCentered).toFixed(3));
  });

  const learnerStresses = phrase.syllables.map((s, idx) => {
    const wave = Math.cos(idx * 1.3 + attemptIndex) * 0.04;
    const val = 0.5 + (s.stress - 0.5) * (flattenFactor + 0.1) + wave;
    return Number(clamp01(val).toFixed(3));
  });

  const metrics = computeAlignmentScore(phrase, learnerPitches, learnerStresses);

  return {
    id: `rehearsal-${phrase.id}-${attemptIndex}`,
    phraseId: phrase.id,
    languageCode: phrase.languageCode,
    timestamp: Date.now(),
    source: "rehearsal",
    learnerPitches,
    learnerStresses,
    ...metrics,
  };
}

/**
 * Derives Data-Humanist radial specimen stamp geometry from a phrase and optional vocal imprint.
 */
export function deriveStampSpec(
  phrase: CadencePhrase,
  imprint?: VocalImprintSample | null
): StampSpec {
  const count = Math.max(1, phrase.syllables.length);
  let pitchSum = 0;
  let stressSum = 0;
  let pauseCount = 0;
  let liaisonCount = 0;

  const spokes = phrase.syllables.map((s, i) => {
    const pitch = imprint ? clamp01(imprint.learnerPitches[i] ?? s.pitch) : s.pitch;
    const stress = imprint ? clamp01(imprint.learnerStresses[i] ?? s.stress) : s.stress;
    pitchSum += pitch;
    stressSum += stress;
    if (s.pauseAfter) pauseCount += 1;
    if (s.liaisonNext) liaisonCount += 1;

    return {
      angleDeg: Number(((i / count) * 360 - 90).toFixed(2)),
      pitch,
      stress,
      pauseAfter: Boolean(s.pauseAfter),
    };
  });

  return {
    spokes,
    averagePitch: Number((pitchSum / count).toFixed(3)),
    averageStress: Number((stressSum / count).toFixed(3)),
    pauseCount,
    liaisonCount,
    alignmentScore: imprint ? imprint.alignmentScore : 100,
  };
}

function clamp01(v: number): number {
  if (!Number.isFinite(v)) return 0.5;
  return Math.max(0.05, Math.min(0.98, v));
}
