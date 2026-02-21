import { NextRequest, NextResponse } from "next/server";
import type { ResearchResult, QuranResult, HadithResult, FatawaResult } from "@/types/research";

// ─── Quran Data (representative sample — in production, use a full Quran API) ───
const QURAN_VERSES: QuranResult[] = [
  {
    surah: "Al-Baqarah",
    surahNumber: 2,
    ayah: 183,
    arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
    translation: "O you who have believed, decreed upon you is fasting as it was decreed upon those before you that you may become righteous.",
    tafsirNote: "This verse establishes the obligation of fasting in Ramadan. The wisdom behind fasting is the attainment of taqwa (God-consciousness).",
  },
  {
    surah: "Al-Baqarah",
    surahNumber: 2,
    ayah: 177,
    arabicText: "لَّيْسَ الْبِرَّ أَن تُوَلُّوا وُجُوهَكُمْ قِبَلَ الْمَشْرِقِ وَالْمَغْرِبِ وَلَٰكِنَّ الْبِرَّ مَنْ آمَنَ بِاللَّهِ",
    translation: "Righteousness is not that you turn your faces toward the east or the west, but righteousness is in one who believes in Allah.",
    tafsirNote: "This verse defines true righteousness (birr) comprehensively, encompassing belief, charity, prayer, and moral conduct.",
  },
  {
    surah: "Al-Isra",
    surahNumber: 17,
    ayah: 23,
    arabicText: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا",
    translation: "And your Lord has decreed that you not worship except Him, and to parents, good treatment.",
    tafsirNote: "Allah commands worship of Him alone and immediately follows with the command of good treatment to parents, showing the high status of parents in Islam.",
  },
  {
    surah: "Al-Mujadila",
    surahNumber: 58,
    ayah: 11,
    arabicText: "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ",
    translation: "Allah will raise those who have believed among you and those who were given knowledge, by degrees.",
    tafsirNote: "This verse highlights the elevated status of scholars in Islam. Knowledge combined with faith leads to the highest ranks.",
  },
  {
    surah: "Ta-Ha",
    surahNumber: 20,
    ayah: 114,
    arabicText: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    translation: "And say: My Lord, increase me in knowledge.",
    tafsirNote: "This is the only supplication in the Quran where Allah commands the Prophet ﷺ to ask for increase — and it is for knowledge, showing its supreme importance.",
  },
  {
    surah: "Al-Hujurat",
    surahNumber: 49,
    ayah: 13,
    arabicText: "يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا",
    translation: "O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another.",
    tafsirNote: "This verse establishes the principle of human equality and the purpose of diversity — mutual acquaintance, not superiority.",
  },
  {
    surah: "Al-Jumu'ah",
    surahNumber: 62,
    ayah: 9,
    arabicText: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ",
    translation: "O you who have believed, when the call to prayer is made on the day of Jumu'ah, then proceed to the remembrance of Allah.",
    tafsirNote: "The obligation of Friday prayer is established here. Scholars agree it is fard 'ayn (individual obligation) for free, adult, resident Muslim men.",
  },
  {
    surah: "Al-Baqarah",
    surahNumber: 2,
    ayah: 43,
    arabicText: "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ",
    translation: "And establish prayer and give zakah and bow with those who bow [in worship and obedience].",
    tafsirNote: "Prayer and zakah are frequently mentioned together in the Quran, indicating their equal importance as pillars of Islam.",
  },
];

// ─── Hadith Data ───
const HADITH_DATA: HadithResult[] = [
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 8,
    narrator: "Ibn Umar (رضي الله عنه)",
    arabicText: "بُنِيَ الْإِسْلَامُ عَلَى خَمْسٍ",
    translation: "Islam has been built on five pillars: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, paying the zakah, making the pilgrimage to the House, and fasting in Ramadan.",
    grade: "Sahih",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 2699,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "Whoever follows a path in pursuit of knowledge, Allah will make easy for him a path to Paradise.",
    grade: "Sahih",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 1,
    narrator: "Umar ibn al-Khattab (رضي الله عنه)",
    arabicText: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
    translation: "Actions are judged by intentions, and every person will get the reward according to what he has intended.",
    grade: "Sahih",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 6018,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "Whoever believes in Allah and the Last Day should speak good or keep silent; and whoever believes in Allah and the Last Day should show hospitality to his neighbor.",
    grade: "Sahih",
  },
  {
    collection: "Sunan Abu Dawud",
    hadithNumber: 1046,
    narrator: "Abu Hurairah (رضي الله عنه)",
    translation: "The best day on which the sun rises is Friday. On it Adam was created, on it he was made to enter Paradise, on it he was expelled from it, and the Last Hour will not come except on a Friday.",
    grade: "Sahih",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 223,
    narrator: "Abu Malik al-Ash'ari (رضي الله عنه)",
    arabicText: "الطُّهُورُ شَطْرُ الْإِيمَانِ",
    translation: "Purity is half of faith. Alhamdulillah fills the scale. SubhanAllah and Alhamdulillah fill what is between the heavens and the earth.",
    grade: "Sahih",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 5027,
    narrator: "Uthman ibn Affan (رضي الله عنه)",
    translation: "The best of you are those who learn the Quran and teach it.",
    grade: "Sahih",
  },
  {
    collection: "Sunan Ibn Majah",
    hadithNumber: 224,
    narrator: "Anas ibn Malik (رضي الله عنه)",
    translation: "Seeking knowledge is an obligation upon every Muslim.",
    grade: "Sahih",
  },
  {
    collection: "Sahih al-Bukhari",
    hadithNumber: 521,
    narrator: "Jabir ibn Abdullah (رضي الله عنه)",
    translation: "Between a man and shirk and kufr there stands his neglect of the prayer.",
    grade: "Sahih",
  },
  {
    collection: "Sahih Muslim",
    hadithNumber: 1599,
    narrator: "Nu'man ibn Bashir (رضي الله عنه)",
    translation: "The halal is clear and the haram is clear, and between them are matters that are doubtful which many people do not know. Whoever avoids the doubtful matters has protected his religion and his honor.",
    grade: "Sahih",
  },
];

// ─── Fatawa Data ───
const FATAWA_DATA: FatawaResult[] = [
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 15,
    pageOrNumber: 312,
    question: "What is the ruling on fasting six days of Shawwal?",
    answer: "Fasting six days of Shawwal after Ramadan is Sunnah mustahabbah (recommended). The Prophet ﷺ said: 'Whoever fasts Ramadan and follows it with six days of Shawwal, it will be as if he fasted the entire year.' This is a great virtue and Muslims should strive to observe it.",
    topic: "Fasting",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 19,
    pageOrNumber: 87,
    question: "What are the conditions for the validity of prayer?",
    answer: "The conditions for the validity of prayer are: Islam, sanity, reaching the age of discernment, removal of impurity (taharah), covering the awrah, facing the qiblah, entering the time of prayer, and intention. These must all be present for the prayer to be valid.",
    topic: "Prayer",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 14,
    pageOrNumber: 127,
    question: "Is it permissible to seek knowledge from non-Muslim sources?",
    answer: "It is permissible to benefit from worldly sciences such as medicine, engineering, and mathematics from non-Muslim sources, as these are universal sciences. However, in matters of religion, one must rely on authentic Islamic sources — the Quran, Sunnah, and the understanding of the Salaf.",
    topic: "Knowledge",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 11,
    pageOrNumber: 45,
    question: "What is the ruling on zakah on gold and silver jewelry?",
    answer: "The correct opinion is that zakah is obligatory on gold and silver jewelry if it reaches the nisab and a full lunar year passes over it. This is based on the general evidences regarding zakah on gold and silver, and the hadith of Umm Salamah regarding her jewelry.",
    topic: "Zakah",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 10,
    pageOrNumber: 200,
    question: "What is the importance of Friday prayer and its rulings?",
    answer: "Friday prayer is obligatory (fard 'ayn) upon every free, adult, sane, resident Muslim male. It consists of two rak'ahs preceded by two khutbahs. Whoever abandons it out of negligence, Allah will seal his heart. The Prophet ﷺ warned severely against missing Friday prayers without a valid excuse.",
    topic: "Prayer",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 6,
    pageOrNumber: 156,
    question: "What are the virtues of seeking Islamic knowledge?",
    answer: "Seeking Islamic knowledge is one of the greatest acts of worship. Allah raises the people of knowledge in degrees. The scholars are the inheritors of the Prophets. Whoever treads a path seeking knowledge, Allah makes easy for him a path to Paradise. Knowledge is the foundation of all righteous deeds.",
    topic: "Knowledge",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 8,
    pageOrNumber: 334,
    question: "What are the rights of neighbors in Islam?",
    answer: "The rights of neighbors are great in Islam. The Prophet ﷺ emphasized them so much that the companions thought neighbors would be given inheritance rights. A Muslim must not harm his neighbor, should help him in need, share food with him, visit him when sick, and console him in grief. This applies to Muslim and non-Muslim neighbors alike.",
    topic: "Social Relations",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 17,
    pageOrNumber: 78,
    question: "What is the ruling on reciting Surah Al-Kahf on Friday?",
    answer: "It is recommended (mustahabb) to recite Surah Al-Kahf on Friday, either on Friday night (Thursday night) or during the day of Friday. The Prophet ﷺ said: 'Whoever reads Surah Al-Kahf on Friday, a light will shine for him between the two Fridays.' This is an authentic hadith and the practice is recommended.",
    topic: "Quran Recitation",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    volume: 12,
    pageOrNumber: 89,
    question: "What is the ruling on parents' rights in Islam?",
    answer: "The rights of parents are among the greatest rights after the rights of Allah and His Messenger. Allah commanded good treatment of parents immediately after commanding His worship. It is obligatory to obey them in all permissible matters, to serve them, to speak to them with respect, to spend on them if they are in need, and to pray for them after their death.",
    topic: "Family",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    volume: 4,
    pageOrNumber: 223,
    question: "What are the pillars of Islam?",
    answer: "The pillars of Islam are five: the testimony that there is no god but Allah and Muhammad is His Messenger, establishing the prayer, paying zakah, fasting Ramadan, and performing Hajj for those who are able. These are the foundation of the religion and every Muslim must fulfill them.",
    topic: "Pillars of Islam",
  },
];

// ─── Keyword Matching Engine ───
function scoreText(text: string, keywords: string[]): number {
  const lower = text.toLowerCase();
  return keywords.reduce((score, kw) => score + (lower.includes(kw.toLowerCase()) ? 1 : 0), 0);
}

function extractKeywords(query: string): string[] {
  const stopWords = new Set(["the", "a", "an", "is", "are", "was", "were", "what", "how", "why", "when", "where", "does", "do", "in", "on", "of", "and", "or", "to", "for", "with", "about", "from", "that", "this", "it", "be", "have", "has", "had", "will", "would", "could", "should", "can", "may", "might"]);
  return query
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));
}

function searchQuran(keywords: string[], limit = 4): QuranResult[] {
  return QURAN_VERSES
    .map((v) => ({
      verse: v,
      score: scoreText(`${v.surah} ${v.translation} ${v.tafsirNote || ""}`, keywords),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.verse);
}

function searchHadith(keywords: string[], limit = 4): HadithResult[] {
  return HADITH_DATA
    .map((h) => ({
      hadith: h,
      score: scoreText(`${h.translation} ${h.collection}`, keywords),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.hadith);
}

function searchFatawa(keywords: string[], sources: string[], limit = 4): FatawaResult[] {
  const includeIbnBaz = sources.includes("ibn-baz");
  const includeIbnUthaymeen = sources.includes("ibn-uthaymeen");

  return FATAWA_DATA
    .filter((f) => {
      if (f.scholar === "Ibn Baz" && !includeIbnBaz) return false;
      if (f.scholar === "Ibn Uthaymeen" && !includeIbnUthaymeen) return false;
      return true;
    })
    .map((f) => ({
      fatwa: f,
      score: scoreText(`${f.question} ${f.answer} ${f.topic}`, keywords),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.fatwa);
}

function buildSummary(
  query: string,
  quranResults: QuranResult[],
  hadithResults: HadithResult[],
  fatawaResults: FatawaResult[]
): string {
  const parts: string[] = [];

  if (quranResults.length > 0) {
    parts.push(`The Quran addresses this topic in ${quranResults.length} verse(s), including ${quranResults[0].surah} (${quranResults[0].surahNumber}:${quranResults[0].ayah}).`);
  }

  if (hadithResults.length > 0) {
    const collections = [...new Set(hadithResults.map((h) => h.collection))];
    parts.push(`${hadithResults.length} hadith from ${collections.join(", ")} are relevant to this query.`);
  }

  if (fatawaResults.length > 0) {
    const scholars = [...new Set(fatawaResults.map((f) => f.scholar))];
    parts.push(`Fatawa from ${scholars.join(" and ")} provide scholarly rulings on this matter.`);
  }

  if (parts.length === 0) {
    return `Research compiled for: "${query}". The query has been searched across Quran, Hadith, and Fatawa collections. Try refining your search with more specific Islamic terminology.`;
  }

  return `Research compiled for: "${query}". ${parts.join(" ")} See the individual tabs for detailed results with full citations.`;
}

function buildWriteUp(
  query: string,
  quranResults: QuranResult[],
  hadithResults: HadithResult[],
  fatawaResults: FatawaResult[]
): string {
  const lines: string[] = [];
  const date = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  lines.push("═══════════════════════════════════════════════════════════");
  lines.push("                    MAKTABA AI RESEARCH");
  lines.push("═══════════════════════════════════════════════════════════");
  lines.push(`Date: ${date}`);
  lines.push(`Research Query: ${query}`);
  lines.push("───────────────────────────────────────────────────────────");
  lines.push("");

  if (quranResults.length > 0) {
    lines.push("I. QURANIC EVIDENCE");
    lines.push("───────────────────────────────────────────────────────────");
    quranResults.forEach((v, i) => {
      lines.push(`\n[${i + 1}] ${v.surah} (${v.surahNumber}:${v.ayah})`);
      lines.push(`Arabic: ${v.arabicText}`);
      lines.push(`Translation: "${v.translation}"`);
      if (v.tafsirNote) lines.push(`Tafsir Note: ${v.tafsirNote}`);
    });
    lines.push("");
  }

  if (hadithResults.length > 0) {
    lines.push("II. HADITH EVIDENCE");
    lines.push("───────────────────────────────────────────────────────────");
    hadithResults.forEach((h, i) => {
      lines.push(`\n[${i + 1}] ${h.collection} #${h.hadithNumber} — Grade: ${h.grade}`);
      lines.push(`Narrator: ${h.narrator}`);
      if (h.arabicText) lines.push(`Arabic: ${h.arabicText}`);
      lines.push(`Translation: "${h.translation}"`);
    });
    lines.push("");
  }

  if (fatawaResults.length > 0) {
    lines.push("III. SCHOLARLY FATAWA");
    lines.push("───────────────────────────────────────────────────────────");
    fatawaResults.forEach((f, i) => {
      lines.push(`\n[${i + 1}] ${f.scholar} (${f.scholarArabic})${f.volume ? ` — Vol. ${f.volume}` : ""}${f.pageOrNumber ? `, p. ${f.pageOrNumber}` : ""}`);
      lines.push(`Topic: ${f.topic}`);
      lines.push(`Question: ${f.question}`);
      lines.push(`Answer: ${f.answer}`);
    });
    lines.push("");
  }

  lines.push("═══════════════════════════════════════════════════════════");
  lines.push("Generated by Maktaba AI — Islamic Research Assistant");
  lines.push("All results should be verified with original sources.");
  lines.push("═══════════════════════════════════════════════════════════");

  return lines.join("\n");
}

// ─── API Handler ───
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, sources } = body as { query: string; sources: string[] };

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json({ error: "Query is required." }, { status: 400 });
    }

    if (!Array.isArray(sources) || sources.length === 0) {
      return NextResponse.json({ error: "At least one source must be selected." }, { status: 400 });
    }

    const keywords = extractKeywords(query);

    // If no meaningful keywords, use broad search
    const searchKeywords = keywords.length > 0 ? keywords : ["islam", "prayer", "quran"];

    const quranResults = sources.includes("quran") ? searchQuran(searchKeywords) : [];
    const hadithResults = sources.includes("hadith") ? searchHadith(searchKeywords) : [];
    const fatawaResults = searchFatawa(searchKeywords, sources);

    const summary = buildSummary(query, quranResults, hadithResults, fatawaResults);
    const compiledWriteUp = buildWriteUp(query, quranResults, hadithResults, fatawaResults);

    const sourceLabels: string[] = [];
    if (sources.includes("quran")) sourceLabels.push("Holy Quran");
    if (sources.includes("hadith")) sourceLabels.push("Sahih al-Bukhari", "Sahih Muslim", "Sunan Abu Dawud");
    if (sources.includes("ibn-baz")) sourceLabels.push("Majmu' Fatawa Ibn Baz");
    if (sources.includes("ibn-uthaymeen")) sourceLabels.push("Majmu' Fatawa Ibn Uthaymeen");

    const result: ResearchResult = {
      query,
      summary,
      quranResults,
      hadithResults,
      fatawaResults,
      compiledWriteUp,
      sources: sourceLabels,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Internal server error. Please try again." }, { status: 500 });
  }
}
