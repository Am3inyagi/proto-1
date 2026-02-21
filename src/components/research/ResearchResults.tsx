"use client";

import { useState } from "react";
import type { ResearchResult } from "@/types/research";

interface Props {
  result: ResearchResult;
  query: string;
}

type Tab = "summary" | "quran" | "hadith" | "fatawa" | "writeup";

export default function ResearchResults({ result, query }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("summary");
  const [copied, setCopied] = useState(false);

  const tabs: { id: Tab; label: string; icon: string; count?: number }[] = [
    { id: "summary", label: "Summary", icon: "✦" },
    { id: "quran", label: "Quran", icon: "📖", count: result.quranResults.length },
    { id: "hadith", label: "Hadith", icon: "📜", count: result.hadithResults.length },
    { id: "fatawa", label: "Fatawa", icon: "⚖️", count: result.fatawaResults.length },
    { id: "writeup", label: "Write-Up", icon: "📋" },
  ];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result.compiledWriteUp);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([result.compiledWriteUp], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `maktaba-research-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl bg-[#0a1410] border border-emerald-900/50 overflow-hidden">
      {/* Result Header */}
      <div className="px-5 py-4 border-b border-emerald-900/40 bg-emerald-950/30">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-emerald-600 uppercase tracking-wider mb-1">Research Results</p>
            <p className="text-white font-medium text-sm line-clamp-2">{query}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-800/50 text-emerald-400 text-xs transition-colors border border-emerald-800/40"
            >
              {copied ? "✓ Copied" : "Copy Write-Up"}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-800/50 text-emerald-400 text-xs transition-colors border border-emerald-800/40"
            >
              ↓ Download
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-emerald-900/40 px-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
              activeTab === tab.id
                ? "border-emerald-500 text-emerald-300"
                : "border-transparent text-emerald-600 hover:text-emerald-400"
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
            {tab.count !== undefined && tab.count > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-900/60 text-emerald-500 text-xs">
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-5">
        {/* Summary Tab */}
        {activeTab === "summary" && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-900/40">
              <p className="text-emerald-300 leading-relaxed text-sm">{result.summary}</p>
            </div>
            <div>
              <p className="text-xs text-emerald-600 uppercase tracking-wider mb-2">Sources Searched</p>
              <div className="flex flex-wrap gap-2">
                {result.sources.map((src) => (
                  <span key={src} className="px-2.5 py-1 rounded-full bg-emerald-900/40 text-emerald-400 text-xs border border-emerald-800/40">
                    {src}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quran Tab */}
        {activeTab === "quran" && (
          <div className="space-y-4">
            {result.quranResults.length === 0 ? (
              <p className="text-emerald-600 text-sm text-center py-8">No Quranic verses found for this query.</p>
            ) : (
              result.quranResults.map((verse, i) => (
                <div key={i} className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-emerald-900/50 text-emerald-400 border border-emerald-800/40">
                      {verse.surah} {verse.surahNumber}:{verse.ayah}
                    </span>
                  </div>
                  <p className="font-arabic text-xl text-emerald-200 mb-3 text-right leading-loose">
                    {verse.arabicText}
                  </p>
                  <p className="text-emerald-300/80 text-sm leading-relaxed italic mb-2">
                    &ldquo;{verse.translation}&rdquo;
                  </p>
                  {verse.tafsirNote && (
                    <div className="mt-3 pt-3 border-t border-emerald-900/40">
                      <p className="text-xs text-emerald-600 uppercase tracking-wider mb-1">Tafsir Note</p>
                      <p className="text-emerald-500 text-sm leading-relaxed">{verse.tafsirNote}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Hadith Tab */}
        {activeTab === "hadith" && (
          <div className="space-y-4">
            {result.hadithResults.length === 0 ? (
              <p className="text-emerald-600 text-sm text-center py-8">No hadith found for this query.</p>
            ) : (
              result.hadithResults.map((hadith, i) => (
                <div key={i} className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="text-xs px-2 py-1 rounded-full bg-emerald-900/50 text-emerald-400 border border-emerald-800/40">
                      {hadith.collection}
                    </span>
                    <span className="text-xs px-2 py-1 rounded-full bg-emerald-900/50 text-emerald-400 border border-emerald-800/40">
                      #{hadith.hadithNumber}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                      hadith.grade === "Sahih"
                        ? "bg-green-950/50 text-green-400 border-green-800/40"
                        : hadith.grade === "Hasan"
                        ? "bg-yellow-950/50 text-yellow-400 border-yellow-800/40"
                        : "bg-red-950/50 text-red-400 border-red-800/40"
                    }`}>
                      {hadith.grade}
                    </span>
                  </div>
                  {hadith.arabicText && (
                    <p className="font-arabic text-lg text-emerald-200 mb-3 text-right leading-loose">
                      {hadith.arabicText}
                    </p>
                  )}
                  <p className="text-emerald-300/80 text-sm leading-relaxed italic mb-2">
                    &ldquo;{hadith.translation}&rdquo;
                  </p>
                  <p className="text-xs text-emerald-600">Narrated by: {hadith.narrator}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* Fatawa Tab */}
        {activeTab === "fatawa" && (
          <div className="space-y-4">
            {result.fatawaResults.length === 0 ? (
              <p className="text-emerald-600 text-sm text-center py-8">No fatawa found for this query.</p>
            ) : (
              result.fatawaResults.map((fatwa, i) => (
                <div key={i} className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                      fatwa.scholar === "Ibn Baz"
                        ? "bg-blue-950/50 text-blue-400 border-blue-800/40"
                        : "bg-purple-950/50 text-purple-400 border-purple-800/40"
                    }`}>
                      {fatwa.scholar}
                    </span>
                    <span className="font-arabic text-sm text-emerald-500">{fatwa.scholarArabic}</span>
                    {fatwa.volume && (
                      <span className="text-xs text-emerald-600">Vol. {fatwa.volume}</span>
                    )}
                    {fatwa.pageOrNumber && (
                      <span className="text-xs text-emerald-600">p. {fatwa.pageOrNumber}</span>
                    )}
                  </div>
                  <div className="mb-3">
                    <p className="text-xs text-emerald-600 uppercase tracking-wider mb-1">Question</p>
                    <p className="text-emerald-400 text-sm leading-relaxed">{fatwa.question}</p>
                  </div>
                  <div>
                    <p className="text-xs text-emerald-600 uppercase tracking-wider mb-1">Answer</p>
                    <p className="text-emerald-300/80 text-sm leading-relaxed">{fatwa.answer}</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-emerald-900/40">
                    <span className="text-xs px-2 py-1 rounded-full bg-emerald-900/30 text-emerald-600 border border-emerald-900/40">
                      Topic: {fatwa.topic}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Write-Up Tab */}
        {activeTab === "writeup" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-emerald-600 uppercase tracking-wider">Compiled Research Write-Up</p>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-800/50 text-emerald-400 text-xs transition-colors border border-emerald-800/40"
                >
                  {copied ? "✓ Copied!" : "Copy"}
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs transition-colors"
                >
                  ↓ Download .txt
                </button>
              </div>
            </div>
            <div className="p-5 rounded-xl bg-emerald-950/20 border border-emerald-900/40">
              <pre className="text-emerald-300/80 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                {result.compiledWriteUp}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
