import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ResearchInterface from "@/components/research/ResearchInterface";

export const metadata = {
  title: "Research — Maktaba AI",
  description: "AI-powered Islamic research. Search Quran, Hadith, and Fatawa simultaneously.",
};

export default function ResearchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f1a14]">
      <Header />
      <main className="flex-1 py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white mb-1">Research Assistant</h1>
            <p className="text-emerald-500 text-sm">
              Ask any Islamic research question — AI will compile answers from Quran, Sunnah, and major Fatawa
            </p>
          </div>
          <ResearchInterface />
        </div>
      </main>
      <Footer />
    </div>
  );
}
