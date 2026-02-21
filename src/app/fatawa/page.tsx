import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

export const metadata = {
  title: "Fatawa — Maktaba AI",
  description: "Browse and search Fatawa from Sheikh Ibn Baz and Sheikh Ibn Uthaymeen.",
};

const scholars = [
  {
    id: "ibn-baz",
    name: "Sheikh Abd al-Aziz ibn Baz",
    arabic: "الشيخ عبد العزيز بن باز",
    years: "1910–1999",
    title: "Grand Mufti of Saudi Arabia",
    volumes: 30,
    description:
      "One of the most prominent Islamic scholars of the 20th century. Served as Grand Mufti of Saudi Arabia. His Majmu' Fatawa spans 30 volumes covering all aspects of Islamic jurisprudence.",
    specialties: ["Aqeedah", "Fiqh", "Tafsir", "Contemporary Issues"],
    color: "blue",
  },
  {
    id: "ibn-uthaymeen",
    name: "Sheikh Muhammad ibn Salih al-Uthaymeen",
    arabic: "الشيخ محمد بن صالح العثيمين",
    years: "1929–2001",
    title: "Senior Scholar of Saudi Arabia",
    volumes: 28,
    description:
      "Renowned for his deep understanding of Islamic jurisprudence and his ability to address contemporary issues. His Majmu' Fatawa and Sharh works are widely studied worldwide.",
    specialties: ["Fiqh", "Usul al-Fiqh", "Aqeedah", "Tafsir"],
    color: "purple",
  },
];

const fiqhTopics = [
  { label: "Taharah (Purification)", icon: "💧" },
  { label: "Salah (Prayer)", icon: "🕌" },
  { label: "Zakah", icon: "💛" },
  { label: "Sawm (Fasting)", icon: "🌙" },
  { label: "Hajj & Umrah", icon: "🕋" },
  { label: "Marriage & Divorce", icon: "💍" },
  { label: "Business Transactions", icon: "🤝" },
  { label: "Inheritance", icon: "📜" },
  { label: "Food & Drink", icon: "🍽️" },
  { label: "Aqeedah (Creed)", icon: "☪️" },
  { label: "Contemporary Issues", icon: "🌐" },
  { label: "Women's Issues", icon: "👩" },
];

const sampleFatawa = [
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    question: "What is the ruling on combining prayers while traveling?",
    topic: "Prayer",
    color: "blue",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    question: "Is it permissible to use the internet for Islamic learning?",
    topic: "Contemporary Issues",
    color: "purple",
  },
  {
    scholar: "Ibn Baz",
    scholarArabic: "ابن باز",
    question: "What are the conditions for zakah to be obligatory?",
    topic: "Zakah",
    color: "blue",
  },
  {
    scholar: "Ibn Uthaymeen",
    scholarArabic: "ابن عثيمين",
    question: "What is the ruling on fasting for a sick person?",
    topic: "Fasting",
    color: "purple",
  },
];

export default function FatawaPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f1a14]">
      <Header />
      <main className="flex-1 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10 text-center">
            <p className="font-arabic text-3xl text-emerald-400/80 mb-2">الفتاوى الكبرى</p>
            <h1 className="text-3xl font-bold text-white mb-2">Major Fatawa Collections</h1>
            <p className="text-emerald-500 text-sm max-w-xl mx-auto">
              Access scholarly rulings from the two most comprehensive modern Fatawa collections — Sheikh Ibn Baz and Sheikh Ibn Uthaymeen.
            </p>
          </div>

          {/* Scholar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {scholars.map((scholar) => (
              <div
                key={scholar.id}
                className="research-card p-6 rounded-2xl bg-[#0a1410] border border-emerald-900/40"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-white font-bold text-lg leading-tight">{scholar.name}</h2>
                    <p className="font-arabic text-emerald-400 text-base mt-1">{scholar.arabic}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full border shrink-0 ${
                    scholar.color === "blue"
                      ? "bg-blue-950/50 text-blue-400 border-blue-800/40"
                      : "bg-purple-950/50 text-purple-400 border-purple-800/40"
                  }`}>
                    {scholar.volumes} Volumes
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3 text-xs text-emerald-600">
                  <span>{scholar.years}</span>
                  <span>·</span>
                  <span>{scholar.title}</span>
                </div>

                <p className="text-emerald-500 text-sm leading-relaxed mb-4">{scholar.description}</p>

                <div className="mb-4">
                  <p className="text-xs text-emerald-700 uppercase tracking-wider mb-2">Specialties</p>
                  <div className="flex flex-wrap gap-1.5">
                    {scholar.specialties.map((s) => (
                      <span key={s} className="text-xs px-2 py-1 rounded-full bg-emerald-900/30 text-emerald-500 border border-emerald-900/40">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/research?q=${encodeURIComponent(`Fatawa from ${scholar.name} about`)}`}
                  className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    scholar.color === "blue"
                      ? "bg-blue-900/40 hover:bg-blue-800/50 text-blue-300 border border-blue-800/40"
                      : "bg-purple-900/40 hover:bg-purple-800/50 text-purple-300 border border-purple-800/40"
                  }`}
                >
                  Search {scholar.name.split(" ").slice(-2).join(" ")} Fatawa →
                </Link>
              </div>
            ))}
          </div>

          {/* Fiqh Topics */}
          <div className="mb-10">
            <h2 className="text-lg font-semibold text-white mb-4">Browse by Fiqh Topic</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {fiqhTopics.map((topic) => (
                <Link
                  key={topic.label}
                  href={`/research?q=${encodeURIComponent(`Fatawa about ${topic.label} from Ibn Baz and Ibn Uthaymeen`)}`}
                  className="flex items-center gap-2 p-3 rounded-xl bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 text-emerald-400/80 hover:text-emerald-300 text-sm transition-colors"
                >
                  <span>{topic.icon}</span>
                  <span className="text-xs">{topic.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Sample Fatawa */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">Sample Fatawa</h2>
            <div className="space-y-3">
              {sampleFatawa.map((fatwa, i) => (
                <Link
                  key={i}
                  href={`/research?q=${encodeURIComponent(fatwa.question)}`}
                  className="flex items-start gap-4 p-4 rounded-xl bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 group transition-colors"
                >
                  <span className={`text-xs px-2 py-1 rounded-full border shrink-0 mt-0.5 ${
                    fatwa.color === "blue"
                      ? "bg-blue-950/50 text-blue-400 border-blue-800/40"
                      : "bg-purple-950/50 text-purple-400 border-purple-800/40"
                  }`}>
                    {fatwa.scholar}
                  </span>
                  <div className="flex-1">
                    <p className="text-emerald-300/80 text-sm group-hover:text-emerald-200 transition-colors">
                      {fatwa.question}
                    </p>
                    <p className="text-emerald-700 text-xs mt-1">Topic: {fatwa.topic}</p>
                  </div>
                  <span className="text-emerald-700 group-hover:text-emerald-500 transition-colors shrink-0">→</span>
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
