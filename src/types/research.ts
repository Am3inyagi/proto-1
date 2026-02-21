export interface QuranResult {
  surah: string;
  surahNumber: number;
  ayah: number;
  arabicText: string;
  translation: string;
  /** Direct citation reference only — no editorial commentary */
  citation: string; // e.g. "Quran 2:183"
}

export interface HadithResult {
  collection: string;
  bookNumber?: number;
  hadithNumber: string | number;
  narrator: string;
  arabicText?: string;
  translation: string;
  grade: "Sahih" | "Hasan" | "Da'if" | "Mawdu'" | string;
  citation: string; // e.g. "Sahih al-Bukhari #8"
}

/** Classical fiqh text entry — Maliki, Shafi'i, Hanafi, or Hambali madhhab */
export interface FiqhTextResult {
  /** The classical text this entry is from */
  source: "Al-Muwatta" | "Al-Mudawwana" | "Al-Umm" | "Al-Hidayah" | "Al-Mughni" | "Al-Kafi";
  /** The madhhab this source belongs to */
  madhhab: "Maliki" | "Shafi'i" | "Hanafi" | "Hambali";
  /** Author of the text */
  author: string;
  /** Author name in Arabic */
  authorArabic: string;
  /** Book/chapter reference */
  bookRef: string;
  /** The topic or chapter heading */
  topic: string;
  /** Arabic text of the passage */
  arabicText?: string;
  /** Verbatim translation of the passage */
  directQuote: string;
  /** Full citation string */
  citation: string; // e.g. "Al-Muwatta, Kitab al-Tahara, #1"
}

export interface FatawaResult {
  scholar: "Ibn Baz" | "Ibn Uthaymeen";
  scholarArabic: string;
  volume?: string | number;
  pageOrNumber?: string | number;
  question: string;
  /** Direct quote from the fatwa — verbatim ruling only */
  directQuote: string;
  topic: string;
  citation: string; // e.g. "Majmu' Fatawa Ibn Baz, Vol. 15, p. 312"
}

/** A single dalil (evidence) entry in the index */
export interface DalilEntry {
  type: "quran" | "hadith" | "fatwa" | "fiqh";
  citation: string;
  arabicText?: string;
  directQuote: string;
  narrator?: string;  // for hadith
  grade?: string;     // for hadith
  scholar?: string;   // for fatwa
  madhhab?: string;   // for fiqh texts
  source?: string;    // for fiqh texts (Al-Muwatta, Al-Umm, etc.)
  author?: string;    // for fiqh texts
}

export interface ResearchResult {
  query: string;
  /** Ordered list of dalil references found — no synthesis, no commentary */
  dalilIndex: DalilEntry[];
  quranResults: QuranResult[];
  hadithResults: HadithResult[];
  fatawaResults: FatawaResult[];
  fiqhTextResults: FiqhTextResult[];
  compiledWriteUp: string;
  sources: string[];
  timestamp: string;
}
