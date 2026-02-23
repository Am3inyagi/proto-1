"use client";

import { useState } from "react";
import type { ResearchResult } from "@/types/research";

// Simple example queries focused on Salat and Tahara
const EXAMPLE_QUERIES = [
  "What breaks wudu?",
  "Does touching a woman break wudu?",
  "When is ghusl required?",
  "How do I perform tayammum?",
  "What are the conditions for prayer?",
  "Does passing gas break wudu?",
  "What invalidates prayer?",
  "Can I pray while sleepy?",
];

export default function PrototypeInterface() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          query: query.trim(), 
          sources: ["quran", "hadith", "ibn-baz", "ibn-uthaymeen", "al-muwatta", "al-mudawwana", "al-umm", "al-hidayah", "al-mughni"]
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Retrieval failed. Please try again.");
      }

      const data: ResearchResult = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Box - Simplified */}
      <form onSubmit={handleSubmit} className="rounded-2xl bg-[#0a1410] border border-emerald-900/50 overflow-hidden">
        <div className="p-5">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask your question about Salat or Tahara...&#10;&#10;e.g. What breaks wudu?"
            className="w-full bg-transparent text-white placeholder-emerald-700 text-base resize-none outline-none min-h-[100px] leading-relaxed"
            rows={3}
          />
        </div>
        
        <div className="px-5 pb-5 flex items-center justify-between">
          <p className="text-xs text-emerald-700">
            Returns direct quotes only — no AI commentary
          </p>
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-900/50 disabled:text-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            {isLoading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Searching...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Find Answer
              </>
            )}
          </button>
        </div>
      </form>

      {/* Error */}
      {error && (
        <div className="p-4 rounded-xl bg-red-950/30 border border-red-800/50 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="rounded-2xl bg-[#0a1410] border border-emerald-900/50 p-8">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-emerald-700 border-t-emerald-400 animate-spin" />
            <div className="text-center">
              <p className="text-emerald-300 font-medium mb-1">Searching sources...</p>
              <p className="text-emerald-600 text-sm">Finding direct quotes and citations</p>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {result && !isLoading && (
        <ResultsDisplay result={result} />
      )}

      {/* Example Queries */}
      {!result && !isLoading && (
        <div>
          <p className="text-xs text-emerald-600 uppercase tracking-wider font-medium mb-3">Try these questions</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {EXAMPLE_QUERIES.map((q, i) => (
              <button
                key={i}
                onClick={() => setQuery(q)}
                className="text-left p-3 rounded-xl bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 text-emerald-400/80 hover:text-emerald-300 text-sm transition-colors"
              >
                <span className="text-emerald-700 mr-2">•</span>
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Simplified Results Display
function ResultsDisplay({ result }: { result: ResearchResult }) {
  const hasQuran = result.quranResults.length > 0;
  const hasHadith = result.hadithResults.length > 0;
  const hasFatawa = result.fatawaResults.length > 0;
  const hasFiqh = result.fiqhTextResults.length > 0;

  if (!hasQuran && !hasHadith && !hasFatawa && !hasFiqh) {
    return (
      <div className="p-6 rounded-xl bg-[#0a1410] border border-emerald-900/50 text-center">
        <p className="text-emerald-400">No results found for your query. Try a different question.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Results Count */}
      <div className="flex items-center gap-2 text-sm text-emerald-500">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Found {result.quranResults.length + result.hadithResults.length + result.fatawaResults.length + result.fiqhTextResults.length} sources
      </div>

      {/* Quran Results */}
      {hasQuran && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">Quran</h3>
          {result.quranResults.slice(0, 3).map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#0a1410] border border-emerald-900/50">
              <div className="flex items-start gap-3">
                <span className="text-lg">📖</span>
                <div className="flex-1">
                  {item.arabicText && (
                    <p className="text-lg Arabic text-emerald-300 mb-2 leading-relaxed">{item.arabicText}</p>
                  )}
                  <p className="text-emerald-100 text-sm leading-relaxed mb-2">{item.translation}</p>
                  <p className="text-xs text-emerald-600">{item.citation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hadith Results */}
      {hasHadith && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">Hadith</h3>
          {result.hadithResults.slice(0, 3).map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#0a1410] border border-emerald-900/50">
              <div className="flex items-start gap-3">
                <span className="text-lg">📜</span>
                <div className="flex-1">
                  {item.arabicText && (
                    <p className="text-lg Arabic text-emerald-300 mb-2 leading-relaxed">{item.arabicText}</p>
                  )}
                  <p className="text-emerald-100 text-sm leading-relaxed mb-2">{item.translation}</p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-emerald-600">{item.citation}</span>
                    {item.grade && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-900/50 text-emerald-500 border border-emerald-800/50">
                        {item.grade}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Fatawa Results */}
      {hasFatawa && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">Fatawa</h3>
          {result.fatawaResults.slice(0, 3).map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#0a1410] border border-emerald-900/50">
              <div className="flex items-start gap-3">
                <span className="text-lg">⚖️</span>
                <div className="flex-1">
                  <p className="text-emerald-100 text-sm leading-relaxed mb-2">{item.directQuote}</p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-emerald-600">{item.scholar}</span>
                    <span className="text-emerald-800">•</span>
                    <span className="text-emerald-600">{item.topic}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Classical Fiqh Results */}
      {hasFiqh && (
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">Classical Fiqh</h3>
          {result.fiqhTextResults.slice(0, 3).map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#0a1410] border border-emerald-900/50">
              <div className="flex items-start gap-3">
                <span className="text-lg">📗</span>
                <div className="flex-1">
                  {item.arabicText && (
                    <p className="text-lg Arabic text-emerald-300 mb-2 leading-relaxed">{item.arabicText}</p>
                  )}
                  <p className="text-emerald-100 text-sm leading-relaxed mb-2">{item.directQuote}</p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-emerald-600">{item.source}</span>
                    <span className="text-emerald-800">•</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-900/50 text-emerald-500 border border-emerald-800/50">
                      {item.madhhab}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
