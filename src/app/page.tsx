import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const features = [
  {
    icon: "📖",
    title: "Quran Research",
    description:
      "Search and cross-reference Quranic verses with tafsir. Find thematic connections across surahs and explore scholarly interpretations.",
    href: "/quran",
    badge: "6,236 Verses",
  },
  {
    icon: "📜",
    title: "Hadith Collections",
    description:
      "Access authenticated hadith from Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Tirmidhi, and more with chain of narration analysis.",
    href: "/hadith",
    badge: "60,000+ Hadith",
  },
  {
    icon: "⚖️",
    title: "Fatawa Ibn Baz",
    description:
      "Comprehensive collection of rulings from Sheikh Abd al-Aziz ibn Baz, one of the most prominent scholars of the 20th century.",
    href: "/fatawa?scholar=ibn-baz",
    badge: "Majmu' Fatawa",
  },
  {
    icon: "🕌",
    title: "Fatawa Ibn Uthaymeen",
    description:
      "Extensive rulings and explanations from Sheikh Muhammad ibn Salih al-Uthaymeen covering fiqh, aqeedah, and contemporary issues.",
    href: "/fatawa?scholar=ibn-uthaymeen",
    badge: "Majmu' Fatawa",
  },
  {
    icon: "🔍",
    title: "AI Research Assistant",
    description:
      "Ask complex research questions and receive compiled answers drawing from Quran, Sunnah, and Fatawa simultaneously with source citations.",
    href: "/research",
    badge: "AI-Powered",
  },
  {
    icon: "📋",
    title: "Compile & Export",
    description:
      "Compile research findings into structured write-ups. Export formatted documents with full citations for academic and scholarly use.",
    href: "/research",
    badge: "Export Ready",
  },
];

const stats = [
  { value: "6,236", label: "Quranic Verses" },
  { value: "60K+", label: "Hadith" },
  { value: "2", label: "Major Fatawa Collections" },
  { value: "AI", label: "Powered Research" },
];

const sampleQueries = [
  "What does the Quran and Sunnah say about the importance of seeking knowledge?",
  "Compile rulings on zakah al-fitr from Ibn Baz and Ibn Uthaymeen",
  "Find all hadith related to the virtues of Friday prayer",
  "What are the conditions of valid prayer according to major scholars?",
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
                AI-Powered Islamic Research Tool
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Research Quran, Sunnah &{" "}
                <span className="gold-shimmer">Major Fatawa</span>
                <br />
                with AI Precision
              </h1>

              <p className="text-lg text-emerald-300/70 mb-10 max-w-2xl mx-auto leading-relaxed">
                Designed for Islamic scholars and researchers. Search across the Holy Quran, authenticated Hadith collections, and the major Fatawa of Sheikh Ibn Baz and Sheikh Ibn Uthaymeen — all in one place.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/research"
                  className="px-8 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base transition-colors shadow-lg shadow-emerald-900/50"
                >
                  Start Researching →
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
              Example Research Queries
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
                Everything a Scholar Needs
              </h2>
              <p className="text-emerald-400/70 max-w-xl mx-auto">
                Comprehensive Islamic knowledge sources unified under one intelligent research platform.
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
              <p className="text-emerald-400/70">Simple, powerful research in three steps</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Ask Your Question",
                  desc: "Type your research question in Arabic or English. The AI understands Islamic terminology and scholarly context.",
                },
                {
                  step: "02",
                  title: "AI Searches All Sources",
                  desc: "Simultaneously searches Quran, Hadith collections, and Fatawa from Ibn Baz and Ibn Uthaymeen.",
                },
                {
                  step: "03",
                  title: "Compile & Export",
                  desc: "Review compiled results with full citations. Export as a structured write-up for your research or publication.",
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
              Begin Your Research Today
            </h2>
            <p className="text-emerald-400/70 mb-8">
              Join Islamic scholars using AI to deepen their understanding and compile comprehensive research.
            </p>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base transition-colors shadow-lg shadow-emerald-900/50"
            >
              Open Research Tool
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
