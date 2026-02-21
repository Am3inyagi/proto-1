import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const features = [
  {
    icon: "📖",
    title: "Quranic Dalil",
    description:
      "Retrieve Quranic ayat by topic. Returns the Arabic text and verbatim translation — no editorial commentary added.",
    href: "/quran",
    badge: "Direct Quotes",
  },
  {
    icon: "📜",
    title: "Hadith Dalil",
    description:
      "Retrieve authenticated hadith from Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, and more — with full chain reference and grade.",
    href: "/hadith",
    badge: "Graded Hadith",
  },
  {
    icon: "⚖️",
    title: "Fatawa Ibn Baz",
    description:
      "Direct quotes from the rulings of Sheikh Abd al-Aziz ibn Baz with volume and page citation from Majmu' Fatawa.",
    href: "/fatawa?scholar=ibn-baz",
    badge: "Majmu' Fatawa",
  },
  {
    icon: "🕌",
    title: "Fatawa Ibn Uthaymeen",
    description:
      "Direct quotes from the rulings of Sheikh Muhammad ibn Salih al-Uthaymeen with volume and page citation from Majmu' Fatawa.",
    href: "/fatawa?scholar=ibn-uthaymeen",
    badge: "Majmu' Fatawa",
  },
  {
    icon: "◈",
    title: "Dalil Index",
    description:
      "All retrieved references displayed in a unified index — Quran, Hadith, and Fatawa together, ordered by source type.",
    href: "/research",
    badge: "References Only",
  },
  {
    icon: "📋",
    title: "Export Citations",
    description:
      "Export all retrieved dalil as a plain-text document with full citations. No AI commentary — only what the sources say.",
    href: "/research",
    badge: "Export Ready",
  },
];

const stats = [
  { value: "6,236", label: "Quranic Verses" },
  { value: "60K+", label: "Hadith" },
  { value: "2", label: "Fatawa Collections" },
  { value: "0", label: "AI-Generated Rulings" },
];

const sampleQueries = [
  "Does touching a woman break wudu?",
  "What are the nullifiers of the fast?",
  "Dalil for the obligation of Friday prayer",
  "Quran and hadith on the rights of parents",
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f1a14]">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden islamic-pattern">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/80 via-[#0f1a14]/60 to-[#0f1a14]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
            {/* Bismillah */}
            <div className="text-center mb-8">
              <p className="font-arabic text-2xl sm:text-3xl text-emerald-400/80 mb-2">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
              <p className="text-emerald-600 text-sm">In the name of Allah, the Most Gracious, the Most Merciful</p>
            </div>

            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-900/50 border border-emerald-700/50 text-emerald-400 text-xs font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-green" />
                Dalil Retrieval Engine — References Only
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Find the{" "}
                <span className="gold-shimmer">Dalil</span>
                <br />
                Not an AI Opinion
              </h1>

              <p className="text-lg text-emerald-300/70 mb-10 max-w-2xl mx-auto leading-relaxed">
                Ask a fiqh question — get back direct quotes from the Quran, authenticated Hadith, and the Fatawa of Ibn Baz and Ibn Uthaymeen. No AI-generated rulings. No commentary. Only what the sources say.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/research"
                  className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base transition-colors shadow-lg shadow-emerald-900/50"
                >
                  Find Dalil →
                </Link>
                <Link
                  href="/fatawa"
                  className="px-8 py-3.5 rounded-xl bg-transparent border border-emerald-700/60 hover:border-emerald-500 text-emerald-300 hover:text-emerald-200 font-semibold text-base transition-colors"
                >
                  Browse Fatawa
                </Link>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 rounded-xl bg-emerald-950/50 border border-emerald-900/50"
                >
                  <div className="text-2xl font-bold text-emerald-300">{stat.value}</div>
                  <div className="text-xs text-emerald-600 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sample Queries */}
        <section className="py-12 border-y border-emerald-900/30 bg-emerald-950/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-emerald-600 text-sm mb-6 uppercase tracking-wider font-medium">
              Example Queries — Returns Direct Dalil
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sampleQueries.map((query, i) => (
                <Link
                  key={i}
                  href={`/research?q=${encodeURIComponent(query)}`}
                  className="flex items-start gap-3 p-4 rounded-xl bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 group transition-colors"
                >
                  <span className="text-emerald-600 mt-0.5 group-hover:text-emerald-400 transition-colors">→</span>
                  <span className="text-emerald-300/80 text-sm group-hover:text-emerald-200 transition-colors">
                    {query}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-3">
                What the Engine Retrieves
              </h2>
              <p className="text-emerald-400/70 max-w-xl mx-auto">
                Direct quotes and citations from primary Islamic sources — no AI interpretation added.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((feature) => (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="research-card p-6 rounded-2xl bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{feature.icon}</span>
                    <span className="text-xs px-2 py-1 rounded-full bg-emerald-900/50 text-emerald-400 border border-emerald-800/50">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-emerald-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-emerald-600 text-sm leading-relaxed">{feature.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 bg-emerald-950/20 border-y border-emerald-900/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-3">How It Works</h2>
              <p className="text-emerald-400/70">Retrieval in three steps — no AI opinions generated</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Enter Your Question",
                  desc: "Type a fiqh question in English or Arabic. The engine extracts keywords and searches primary sources.",
                },
                {
                  step: "02",
                  title: "Engine Retrieves Dalil",
                  desc: "Searches Quran, Hadith collections, and Fatawa from Ibn Baz and Ibn Uthaymeen for matching direct quotes.",
                },
                {
                  step: "03",
                  title: "Review & Export Citations",
                  desc: "All retrieved dalil displayed with full citations. Export as a plain-text document — no AI commentary included.",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-900/50 border border-emerald-700/50 flex items-center justify-center mx-auto mb-4">
                    <span className="text-emerald-400 font-bold text-lg">{item.step}</span>
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-emerald-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="font-arabic text-xl text-emerald-400/70 mb-4">
              وَقُل رَّبِّ زِدْنِي عِلْمًا
            </p>
            <p className="text-emerald-600 text-sm mb-8">&ldquo;And say: My Lord, increase me in knowledge.&rdquo; — Quran 20:114</p>
            <h2 className="text-3xl font-bold text-white mb-4">
              Find the Dalil
            </h2>
            <p className="text-emerald-400/70 mb-8">
              Enter any fiqh question and retrieve direct quotes from Quran, Hadith, and the Fatawa of Ibn Baz and Ibn Uthaymeen — with full citations.
            </p>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base transition-colors shadow-lg shadow-emerald-900/50"
            >
              Open Dalil Engine
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
