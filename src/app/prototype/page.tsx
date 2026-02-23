import type { Metadata } from "next";
import PrototypeInterface from "@/components/prototype/PrototypeInterface";

export const metadata: Metadata = {
  title: "Salat & Tahara Research Prototype",
  description: "Islamic Research Tool - Salat (Prayer) and Tahara (Purification) Prototype",
};

export default function PrototypePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a1410] to-[#0d1a15]">
      {/* Header */}
      <header className="border-b border-emerald-900/30 bg-[#0a1410]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-800/50 flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-white">Dalil Engine</h1>
                <p className="text-xs text-emerald-600">Prototype — Salat & Tahara</p>
              </div>
            </div>
            <a 
              href="/research" 
              className="text-sm text-emerald-500 hover:text-emerald-400 transition-colors"
            >
              Full Version →
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-white mb-3">
            Ask about Salat & Tahara
          </h2>
          <p className="text-emerald-400/80 max-w-lg mx-auto">
            Get direct quotes from Quran, Hadith, and classical scholars on prayer and purification topics.
          </p>
        </div>

        {/* Prototype Interface */}
        <PrototypeInterface />

        {/* Info Box */}
        <div className="mt-8 p-4 rounded-xl bg-emerald-900/20 border border-emerald-800/30">
          <p className="text-sm text-emerald-400/70">
            <strong className="text-emerald-400">How it works:</strong> This prototype retrieves direct quotes and citations from authentic Islamic sources. 
            It shows you exactly what the Quran, Hadith, and classical scholars said — without AI-generated commentary.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-900/30 mt-12 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs text-emerald-700">
            Dalil Retrieval Engine — Prototype Version
          </p>
        </div>
      </footer>
    </div>
  );
}
