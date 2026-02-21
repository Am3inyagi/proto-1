import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export const metadata = {
  title: "Hadith — Maktaba AI",
  description: "Search authenticated hadith from major collections.",
};

const collections = [
  {
    name: "Sahih al-Bukhari",
    arabic: "صحيح البخاري",
    author: "Imam Muhammad ibn Ismail al-Bukhari",
    hadithCount: "7,563",
    grade: "Most Authentic",
    description: "The most authentic book after the Quran. Compiled by Imam al-Bukhari after rigorous verification of chains of narration.",
    color: "emerald",
  },
  {
    name: "Sahih Muslim",
    arabic: "صحيح مسلم",
    author: "Imam Muslim ibn al-Hajjaj",
    hadithCount: "7,500",
    grade: "Most Authentic",
    description: "Second most authentic hadith collection. Known for its superior organization and methodology in hadith sciences.",
    color: "teal",
  },
  {
    name: "Sunan Abu Dawud",
    arabic: "سنن أبي داود",
    author: "Imam Abu Dawud al-Sijistani",
    hadithCount: "5,274",
    grade: "Hasan/Sahih",
    description: "Focuses on legal hadith (fiqh). Abu Dawud selected these from 500,000 hadith he had memorized.",
    color: "cyan",
  },
  {
    name: "Jami' at-Tirmidhi",
    arabic: "جامع الترمذي",
    author: "Imam Muhammad ibn Isa at-Tirmidhi",
    hadithCount: "3,956",
    grade: "Hasan/Sahih",
    description: "Notable for including the opinions of jurists alongside hadith, making it valuable for fiqh research.",
    color: "sky",
  },
  {
    name: "Sunan an-Nasa'i",
    arabic: "سنن النسائي",
    author: "Imam Ahmad ibn Shu'ayb an-Nasa'i",
    hadithCount: "5,761",
    grade: "Hasan/Sahih",
    description: "Known for its strict conditions in accepting narrators, making it highly reliable.",
    color: "blue",
  },
  {
    name: "Sunan Ibn Majah",
    arabic: "سنن ابن ماجه",
    author: "Imam Muhammad ibn Yazid ibn Majah",
    hadithCount: "4,341",
    grade: "Hasan/Sahih",
    description: "The sixth of the major hadith collections (Kutub al-Sittah), containing many unique hadith.",
    color: "indigo",
  },
];

const topics = [
  "Prayer (Salah)", "Fasting (Sawm)", "Zakah", "Hajj & Umrah",
  "Knowledge & Learning", "Family & Marriage", "Business & Trade",
  "Manners & Character", "Remembrance of Allah", "Day of Judgment",
  "Paradise & Hell", "Prophets & Messengers",
];

export default function HadithPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f1a14]">
      <Header />
      <main className="flex-1 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10 text-center">
            <p className="font-arabic text-3xl text-emerald-400/80 mb-2">الحديث النبوي الشريف</p>
            <h1 className="text-3xl font-bold text-white mb-2">Hadith Collections</h1>
            <p className="text-emerald-500 text-sm max-w-xl mx-auto">
              Access authenticated hadith from the six major collections (Kutub al-Sittah) with chain of narration details.
            </p>
          </div>

          {/* AI Search CTA */}
          <div className="mb-10 p-5 rounded-2xl bg-emerald-950/30 border border-emerald-900/40 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <p className="text-white font-medium mb-1">AI Hadith Research</p>
              <p className="text-emerald-500 text-sm">Search across all collections simultaneously. Find hadith by topic, narrator, or keyword.</p>
            </div>
            <Link
              href="/research"
              className="shrink-0 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
            >
              Search Hadith →
            </Link>
          </div>

          {/* Collections */}
          <div className="mb-10">
            <h2 className="text-lg font-semibold text-white mb-4">Major Collections</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {collections.map((col) => (
                <Link
                  key={col.name}
                  href={`/research?q=${encodeURIComponent(`Hadith from ${col.name} about`)}`}
                  className="research-card p-5 rounded-2xl bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-semibold group-hover:text-emerald-300 transition-colors">
                        {col.name}
                      </h3>
                      <p className="font-arabic text-emerald-500 text-sm mt-0.5">{col.arabic}</p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-emerald-900/50 text-emerald-400 border border-emerald-800/40 shrink-0">
                      {col.grade}
                    </span>
                  </div>
                  <p className="text-emerald-600 text-xs mb-3 leading-relaxed">{col.description}</p>
                  <div className="flex items-center justify-between text-xs text-emerald-700">
                    <span>{col.author}</span>
                    <span>{col.hadithCount} hadith</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Topics */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Browse by Topic</h2>
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => (
                <Link
                  key={topic}
                  href={`/research?q=${encodeURIComponent(`Hadith about ${topic}`)}`}
                  className="px-3 py-2 rounded-lg bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 text-emerald-400/80 hover:text-emerald-300 text-sm transition-colors"
                >
                  {topic}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
