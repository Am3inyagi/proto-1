"use client";

import { useState } from "react";
import type { ResearchResult } from "@/types/research";

interface Props {
  result: ResearchResult;
  query: string;
}

type Tab = "dalil" | "quran" | "hadith" | "fatawa" | "fiqh" | "writeup";

export default function ResearchResults({ result, query }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("dalil");
  const [copied, setCopied] = useState(false);

  const tabs: { id: Tab; label: string; icon: string; count?: number }[] = [
    { id: "dalil", label: "Dalil Index", icon: "◈", count: result.dalilIndex.length },
    { id: "quran", label: "Quran", icon: "📖", count: result.quranResults.length },
    { id: "hadith", label: "Hadith", icon: "📜", count: result.hadithResults.length },
    { id: "fatawa", label: "Fatawa", icon: "⚖️", count: result.fatawaResults.length },
    { id: "fiqh", label: "Fiqh Texts", icon: "📚", count: result.fiqhTextResults.length },
    { id: "writeup", label: "Export", icon: "↓" },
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
    a.download = `dalil-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const typeLabel = (type: string, madhhab?: string) => {
    if (type === "quran") return { label: "Quran", color: "bg-teal-950/60 text-teal-400 border-teal-800/40" };
    if (type === "hadith") return { label: "Hadith", color: "bg-amber-950/60 text-amber-400 border-amber-800/40" };
    if (type === "fiqh") {
      if (madhhab === "Maliki") return { label: "Maliki", color: "bg-green-950/60 text-green-400 border-green-800/40" };
      if (madhhab === "Shafi'i") return { label: "Shafi'i", color: "bg-blue-950/60 text-blue-400 border-blue-800/40" };
      if (madhhab === "Hanafi") return { label: "Hanafi", color: "bg-orange-950/60 text-orange-400 border-orange-800/40" };
      if (madhhab === "Hambali") return { label: "Hambali", color: "bg-red-950/60 text-red-400 border-red-800/40" };
    }
    return { label: "Fatwa", color: "bg-purple-950/60 text-purple-400 border-purple-800/40" };
  };

  const madhhabBadge = (madhhab: string) => {
    if (madhhab === "Maliki") return "bg-green-950/50 text-green-400 border-green-800/40";
    if (madhhab === "Shafi'i") return "bg-blue-950/50 text-blue-400 border-blue-800/40";
    if (madhhab === "Hanafi") return "bg-orange-950/50 text-orange-400 border-orange-800/40";
    if (madhhab === "Hambali") return "bg-red-950/50 text-red-400 border-red-800/40";
    return "bg-emerald-950/50 text-emerald-400 border-emerald-800/40";
  };

  const hasResults = result.dalilIndex.length > 0;

  return (
    <div className="rounded-2xl bg-[#0a1410] border border-emerald-900/50 overflow-hidden">
      {/* Result Header */}
      <div className={`px-5 py-4 border-b ${hasResults ? 'bg-emerald-950/30 border-emerald-900/40' : 'bg-red-950/30 border-red-900/50'}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            {!hasResults ? (
              <>
                <p className="text-xs text-red-500 uppercase tracking-wider mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  No Relevant References Found
                </p>
                <p className="text-white font-medium text-sm line-clamp-2">{query}</p>
                <p className="text-red-400/70 text-xs mt-2">
                  Try rephrasing your question or selecting additional sources.
                </p>
              </>
            ) : (
              <>
                <p className="text-xs text-emerald-600 uppercase tracking-wider mb-1">
                  Dalil Retrieved — {result.dalilIndex.length} reference{result.dalilIndex.length !== 1 ? "s" : ""}
                </p>
                <p className="text-white font-medium text-sm line-clamp-2">{query}</p>
              </>
            )}
          </div>
          <div className={`flex items-center gap-2 shrink-0 ${!hasResults ? 'hidden' : ''}`}>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-800/50 text-emerald-400 text-xs transition-colors border border-emerald-800/40"
            >
              {copied ? "✓ Copied" : "Copy"}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/40 hover:bg-emerald-800/50 text-emerald-400 text-xs transition-colors border border-emerald-800/40"
            >
              ↓ Export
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

        {/* ── Dalil Index Tab ── */}
        {activeTab === "dalil" && (
          <div className="space-y-3">
            <p className="text-xs text-emerald-600 leading-relaxed mb-4">
              Direct references retrieved from selected sources. No AI commentary — citations only.
            </p>
            {result.dalilIndex.length === 0 ? (
              <p className="text-emerald-600 text-sm text-center py-8">
                No dalil found. Try different keywords or select more sources.
              </p>
            ) : (
              result.dalilIndex.map((entry, i) => {
                const { label, color } = typeLabel(entry.type, entry.madhhab);
                return (
                  <div key={i} className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${color}`}>
                        {label}
                      </span>
                      <span className="text-xs text-emerald-500 font-mono">{entry.citation}</span>
                      {entry.grade && (
                        <span className={`text-xs px-2 py-0.5 rounded-full border ${
                          entry.grade === "Sahih"
                            ? "bg-green-950/50 text-green-400 border-green-800/40"
                            : entry.grade === "Hasan"
                            ? "bg-yellow-950/50 text-yellow-400 border-yellow-800/40"
                            : "bg-red-950/50 text-red-400 border-red-800/40"
                        }`}>
                          {entry.grade}
                        </span>
                      )}
                      {entry.scholar && (
                        <span className="text-xs text-emerald-600">{entry.scholar}</span>
                      )}
                      {entry.source && (
                        <span className="text-xs text-emerald-600 italic">{entry.source}</span>
                      )}
                    </div>
                    {entry.arabicText && (
                      <p className="font-arabic text-lg text-emerald-200 mb-2 text-right leading-loose">
                        {entry.arabicText}
                      </p>
                    )}
                    <p className="text-emerald-300/80 text-sm leading-relaxed italic">
                      &ldquo;{entry.directQuote}&rdquo;
                    </p>
                    {entry.narrator && (
                      <p className="text-xs text-emerald-600 mt-1">Narrated by: {entry.narrator}</p>
                    )}
                    {entry.author && (
                      <p className="text-xs text-emerald-600 mt-1">{entry.author}</p>
                    )}
                  </div>
                );
              })
            )}
            {/* Sources footer */}
            {result.dalilIndex.length > 0 && (
              <div className="pt-2">
                <p className="text-xs text-emerald-700 uppercase tracking-wider mb-2">Sources Searched</p>
                <div className="flex flex-wrap gap-2">
                  {result.sources.map((src) => (
                    <span key={src} className="px-2.5 py-1 rounded-full bg-emerald-900/40 text-emerald-500 text-xs border border-emerald-800/40">
                      {src}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Quran Tab ── */}
        {activeTab === "quran" && (
          <div className="space-y-4">
            {result.quranResults.length === 0 ? (
              <p className="text-emerald-600 text-sm text-center py-8">No Quranic verses found for this query.</p>
            ) : (
              result.quranResults.map((verse, i) => (
                <div key={i} className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-teal-900/50 text-teal-400 border border-teal-800/40 font-mono">
                      {verse.citation}
                    </span>
                  </div>
                  <p className="font-arabic text-xl text-emerald-200 mb-3 text-right leading-loose">
                    {verse.arabicText}
                  </p>
                  <p className="text-emerald-300/80 text-sm leading-relaxed italic">
                    &ldquo;{verse.translation}&rdquo;
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── Hadith Tab ── */}
        {activeTab === "hadith" && (
          <div className="space-y-4">
            {result.hadithResults.length === 0 ? (
              <p className="text-emerald-600 text-sm text-center py-8">No hadith found for this query.</p>
            ) : (
              result.hadithResults.map((hadith, i) => (
                <div key={i} className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="text-xs px-2 py-1 rounded-full bg-amber-900/40 text-amber-400 border border-amber-800/40 font-mono">
                      {hadith.citation}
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

        {/* ── Fatawa Tab ── */}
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
                    <span className="text-xs text-emerald-600 font-mono">{fatwa.citation}</span>
                  </div>
                  <div className="mb-3">
                    <p className="text-xs text-emerald-700 uppercase tracking-wider mb-1">Question</p>
                    <p className="text-emerald-500 text-sm leading-relaxed">{fatwa.question}</p>
                  </div>
                  <div>
                    <p className="text-xs text-emerald-700 uppercase tracking-wider mb-1">Direct Quote</p>
                    <p className="text-emerald-300/80 text-sm leading-relaxed italic">
                      &ldquo;{fatwa.directQuote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-emerald-900/40">
                    <span className="text-xs px-2 py-1 rounded-full bg-emerald-900/30 text-emerald-600 border border-emerald-900/40">
                      {fatwa.topic}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ── Fiqh Texts Tab ── */}
        {activeTab === "fiqh" && (
          <div className="space-y-4">
            <p className="text-xs text-emerald-600 leading-relaxed mb-2">
              Classical fiqh texts — All four madhhab positions (Hanafi, Maliki, Shafi&apos;i, Hambali) clearly separated.
            </p>
            {result.fiqhTextResults.length === 0 ? (
              <p className="text-emerald-600 text-sm text-center py-8">
                No fiqh text entries found. Select Al-Muwatta, Al-Mudawwana, or Al-Umm as sources.
              </p>
            ) : (
              <>
                {/* Group by madhhab */}
                {(["Hanafi", "Maliki", "Shafi'i", "Hambali"] as const).map((madhhab) => {
                  const entries = result.fiqhTextResults.filter((t) => t.madhhab === madhhab);
                  if (entries.length === 0) return null;
                  const madhhabNames: Record<string, string> = {
                    Hanafi: "Imam Abu Hanifa",
                    Maliki: "Imam Malik ibn Anas",
                    "Shafi'i": "Imam Muhammad ibn Idris al-Shafi'i",
                    Hambali: "Imam Ahmad ibn Hanbal"
                  };
                  return (
                    <div key={madhhab}>
                      <div className={`flex items-center gap-2 mb-3 px-3 py-2 rounded-lg border ${madhhabBadge(madhhab)}`}>
                        <span className="font-semibold text-sm">{madhhab} Madhhab</span>
                        <span className="text-xs opacity-70">
                          — {madhhabNames[madhhab]}
                        </span>
                      </div>
                      <div className="space-y-3 mb-6">
                        {entries.map((entry, i) => (
                          <div key={i} className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${madhhabBadge(madhhab)}`}>
                                {entry.source}
                              </span>
                              <span className="text-xs text-emerald-500 font-mono">{entry.citation}</span>
                            </div>
                            <p className="text-xs text-emerald-700 uppercase tracking-wider mb-1">{entry.topic}</p>
                            {entry.arabicText && (
                              <p className="font-arabic text-lg text-emerald-200 mb-2 text-right leading-loose">
                                {entry.arabicText}
                              </p>
                            )}
                            <p className="text-emerald-300/80 text-sm leading-relaxed italic">
                              &ldquo;{entry.directQuote}&rdquo;
                            </p>
                            <p className="text-xs text-emerald-700 mt-2">{entry.author}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        )}

        {/* ── Export Tab ── */}
        {activeTab === "writeup" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-emerald-600 uppercase tracking-wider">Dalil Reference Export</p>
                <p className="text-xs text-emerald-700 mt-0.5">Direct quotes and citations only — no AI commentary</p>
              </div>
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
