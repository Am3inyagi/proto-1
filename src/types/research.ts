export interface QuranResult {
  surah: string;
  surahNumber: number;
  ayah: number;
  arabicText: string;
  translation: string;
  tafsirNote?: string;
}

export interface HadithResult {
  collection: string;
  bookNumber?: number;
  hadithNumber: string | number;
  narrator: string;
  arabicText?: string;
  translation: string;
  grade: "Sahih" | "Hasan" | "Da'if" | "Mawdu'" | string;
}

export interface FatawaResult {
  scholar: "Ibn Baz" | "Ibn Uthaymeen";
  scholarArabic: string;
  volume?: string | number;
  pageOrNumber?: string | number;
  question: string;
  answer: string;
  topic: string;
}

export interface ResearchResult {
  query: string;
  summary: string;
  quranResults: QuranResult[];
  hadithResults: HadithResult[];
  fatawaResults: FatawaResult[];
  compiledWriteUp: string;
  sources: string[];
  timestamp: string;
}
