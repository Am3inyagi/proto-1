import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ResearchInterface from "@/components/research/ResearchInterface";

export const metadata = {
  title: "Dalil Retrieval — Maktaba AI",
  description: "Dalil retrieval engine. Returns direct quotes and citations from Quran, Hadith, and Fatawa only.",
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f1a14]">
      <Header />
      <main className="flex-1 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <h1 className="text-2xl font-bold text-white">Dalil Retrieval Engine</h1>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-900/50 border border-emerald-700/50 text-emerald-400">
                References Only
              </span>
            </div>
            <p className="text-emerald-500 text-sm">
              Returns direct quotes and citations from Quran, Hadith, and Fatawa — no AI-generated rulings or commentary
            </p>
          </div>
          <ResearchInterface />
        </div>
      </main>
      <Footer />
    </div>
  );
}
