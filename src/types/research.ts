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
  type: "quran" | "hadith" | "fatwa";
  citation: string;
  arabicText?: string;
  directQuote: string;
  narrator?: string; // for hadith
  grade?: string;    // for hadith
  scholar?: string;  // for fatwa
}

export interface ResearchResult {
  query: string;
  /** Ordered list of dalil references found — no synthesis, no commentary */
  dalilIndex: DalilEntry[];
  quranResults: QuranResult[];
  hadithResults: HadithResult[];
  fatawaResults: FatawaResult[];
  compiledWriteUp: string;
  sources: string[];
  timestamp: string;
}
