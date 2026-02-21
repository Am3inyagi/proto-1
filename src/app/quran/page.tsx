import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export const metadata = {
  title: "Quran — Maktaba AI",
  description: "Search and explore the Holy Quran with translations and tafsir.",
};

const surahs = [
  { number: 1, name: "Al-Fatihah", arabic: "الفاتحة", verses: 7, meaning: "The Opening" },
  { number: 2, name: "Al-Baqarah", arabic: "البقرة", verses: 286, meaning: "The Cow" },
  { number: 3, name: "Al-Imran", arabic: "آل عمران", verses: 200, meaning: "Family of Imran" },
  { number: 4, name: "An-Nisa", arabic: "النساء", verses: 176, meaning: "The Women" },
  { number: 5, name: "Al-Ma'idah", arabic: "المائدة", verses: 120, meaning: "The Table Spread" },
  { number: 6, name: "Al-An'am", arabic: "الأنعام", verses: 165, meaning: "The Cattle" },
  { number: 17, name: "Al-Isra", arabic: "الإسراء", verses: 111, meaning: "The Night Journey" },
  { number: 18, name: "Al-Kahf", arabic: "الكهف", verses: 110, meaning: "The Cave" },
  { number: 36, name: "Ya-Sin", arabic: "يس", verses: 83, meaning: "Ya Sin" },
  { number: 55, name: "Ar-Rahman", arabic: "الرحمن", verses: 78, meaning: "The Beneficent" },
  { number: 56, name: "Al-Waqi'ah", arabic: "الواقعة", verses: 96, meaning: "The Inevitable" },
  { number: 67, name: "Al-Mulk", arabic: "الملك", verses: 30, meaning: "The Sovereignty" },
  { number: 112, name: "Al-Ikhlas", arabic: "الإخلاص", verses: 4, meaning: "Sincerity" },
  { number: 113, name: "Al-Falaq", arabic: "الفلق", verses: 5, meaning: "The Daybreak" },
  { number: 114, name: "An-Nas", arabic: "الناس", verses: 6, meaning: "Mankind" },
];

const themes = [
  { label: "Tawhid (Monotheism)", icon: "☪️" },
  { label: "Prayer & Worship", icon: "🕌" },
  { label: "Fasting & Ramadan", icon: "🌙" },
  { label: "Zakah & Charity", icon: "💛" },
  { label: "Family & Marriage", icon: "👨‍👩‍👧" },
  { label: "Knowledge & Wisdom", icon: "📚" },
  { label: "Halal & Haram", icon: "⚖️" },
  { label: "Afterlife & Judgment", icon: "🌟" },
];

export default function QuranPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f1a14]">
      <Header />
      <main className="flex-1 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10 text-center">
            <p className="font-arabic text-3xl text-emerald-400/80 mb-2">القرآن الكريم</p>
            <h1 className="text-3xl font-bold text-white mb-2">The Holy Quran</h1>
            <p className="text-emerald-500 text-sm max-w-xl mx-auto">
              Search and explore Quranic verses with translations and tafsir notes. Use the Research tool for AI-powered thematic analysis.
            </p>
          </div>

          {/* Search CTA */}
          <div className="mb-10 p-5 rounded-2xl bg-emerald-950/30 border border-emerald-900/40 flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <p className="text-white font-medium mb-1">AI Quran Research</p>
              <p className="text-emerald-500 text-sm">Ask questions about Quranic themes, find related verses, and get tafsir insights.</p>
            </div>
            <Link
              href="/research"
              className="shrink-0 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
            >
              Open Research Tool →
            </Link>
          </div>

          {/* Thematic Search */}
          <div className="mb-10">
            <h2 className="text-lg font-semibold text-white mb-4">Browse by Theme</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {themes.map((theme) => (
                <Link
                  key={theme.label}
                  href={`/research?q=${encodeURIComponent(`Quran verses about ${theme.label}`)}`}
                  className="flex items-center gap-2 p-3 rounded-xl bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 text-emerald-400/80 hover:text-emerald-300 text-sm transition-colors"
                >
                  <span>{theme.icon}</span>
                  <span className="text-xs">{theme.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Surah List */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Featured Surahs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {surahs.map((surah) => (
                <Link
                  key={surah.number}
                  href={`/research?q=${encodeURIComponent(`Verses and themes from Surah ${surah.name}`)}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 group transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-900/50 border border-emerald-800/40 flex items-center justify-center shrink-0">
                    <span className="text-emerald-400 text-sm font-bold">{surah.number}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-white text-sm font-medium group-hover:text-emerald-300 transition-colors">
                        {surah.name}
                      </span>
                      <span className="font-arabic text-emerald-400 text-base shrink-0">{surah.arabic}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-emerald-600 text-xs">{surah.meaning}</span>
                      <span className="text-emerald-800 text-xs">·</span>
                      <span className="text-emerald-600 text-xs">{surah.verses} verses</span>
                    </div>
                  </div>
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
