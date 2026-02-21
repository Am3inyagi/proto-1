"use client";

import { useState, useRef, useEffect } from "react";
import ResearchResults from "./ResearchResults";
import type { ResearchResult } from "@/types/research";

const SOURCE_OPTIONS = [
  { id: "quran", label: "Quran", icon: "📖", group: "primary" },
  { id: "hadith", label: "Hadith", icon: "📜", group: "primary" },
  { id: "ibn-baz", label: "Ibn Baz", icon: "⚖️", group: "fatawa" },
  { id: "ibn-uthaymeen", label: "Ibn Uthaymeen", icon: "🕌", group: "fatawa" },
  { id: "al-muwatta", label: "Al-Muwatta", icon: "📗", group: "maliki" },
  { id: "al-mudawwana", label: "Al-Mudawwana", icon: "📘", group: "maliki" },
  { id: "al-umm", label: "Al-Umm", icon: "📙", group: "shafii" },
];

const SOURCE_GROUPS = [
  { id: "primary", label: "Primary Sources" },
  { id: "fatawa", label: "Fatawa (Contemporary)" },
  { id: "maliki", label: "Maliki Fiqh" },
  { id: "shafii", label: "Shafi'i Fiqh" },
];

// Queries that demonstrate the retrieval-only purpose of the engine
const SUGGESTED_QUERIES = [
  "Does touching a woman break wudu?",
  "What are the nullifiers of the fast?",
  "Maliki and Shafi'i position on zakah on jewelry",
  "Dalil for the obligation of Friday prayer",
  "Quran and hadith on the rights of parents",
  "What is the ruling on marriage without a wali?",
];

export default function ResearchInterface() {
  const [query, setQuery] = useState("");
  const [selectedSources, setSelectedSources] = useState<string[]>([
    "quran", "hadith", "ibn-baz", "ibn-uthaymeen", "al-muwatta", "al-mudawwana", "al-umm"
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [query]);

  // Read query from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) setQuery(q);
  }, []);

  const toggleSource = (id: string) => {
    setSelectedSources((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim() || isLoading) return;
    if (selectedSources.length === 0) {
      setError("Please select at least one source to search.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim(), sources: selectedSources }),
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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="rounded-2xl bg-[#0a1410] border border-emerald-900/50 overflow-hidden">
        {/* Source Selector */}
        <div className="px-4 pt-4 pb-3 border-b border-emerald-900/40">
          <p className="text-xs text-emerald-600 mb-3 uppercase tracking-wider font-medium">Retrieve From</p>
          <div className="space-y-2.5">
            {SOURCE_GROUPS.map((group) => {
              const groupSources = SOURCE_OPTIONS.filter((s) => s.group === group.id);
              return (
                <div key={group.id}>
                  <p className="text-xs text-emerald-700 mb-1.5">{group.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {groupSources.map((source) => (
                      <button
                        key={source.id}
                        type="button"
                        onClick={() => toggleSource(source.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                          selectedSources.includes(source.id)
                            ? group.id === "maliki"
                              ? "bg-green-900/50 border-green-700/60 text-green-200"
                              : group.id === "shafii"
                              ? "bg-blue-900/50 border-blue-700/60 text-blue-200"
                              : "bg-emerald-800/60 border-emerald-600/60 text-emerald-200"
                            : "bg-transparent border-emerald-900/50 text-emerald-600 hover:border-emerald-700/60 hover:text-emerald-400"
                        }`}
                      >
                        <span>{source.icon}</span>
                        {source.label}
                        {selectedSources.includes(source.id) && (
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            group.id === "maliki" ? "bg-green-400" :
                            group.id === "shafii" ? "bg-blue-400" :
                            "bg-emerald-400"
                          }`} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Query Input */}
        <div className="p-4">
          <textarea
            ref={textareaRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter your question — the engine returns direct quotes and citations only.&#10;&#10;e.g. Does touching a woman break wudu? (Maliki vs Shafi'i)"
            className="w-full bg-transparent text-white placeholder-emerald-700 text-sm resize-none outline-none min-h-[100px] max-h-[300px] leading-relaxed"
            rows={4}
          />
        </div>

        {/* Footer */}
        <div className="px-4 pb-4 flex items-center justify-between gap-4">
          <p className="text-xs text-emerald-700">
            Returns <span className="text-emerald-600 font-medium">references only</span> — no AI-generated rulings ·{" "}
            <kbd className="px-1.5 py-0.5 rounded bg-emerald-900/50 border border-emerald-800/50 text-emerald-500">Ctrl+Enter</kbd>
          </p>
          <button
            type="submit"
            disabled={!query.trim() || isLoading || selectedSources.length === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-900/50 disabled:text-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            {isLoading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Retrieving…
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Find Dalil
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
              <p className="text-emerald-300 font-medium mb-1">Retrieving Dalil…</p>
              <p className="text-emerald-600 text-sm">Searching for direct quotes and citations</p>
            </div>
            <div className="flex gap-2 mt-2 flex-wrap justify-center">
              {selectedSources.map((src) => {
                const s = SOURCE_OPTIONS.find((o) => o.id === src);
                return (
                  <span key={src} className="text-xs px-2 py-1 rounded-full bg-emerald-900/40 text-emerald-500 border border-emerald-800/40">
                    {s?.icon} {s?.label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {result && !isLoading && <ResearchResults result={result} query={query} />}

      {/* Suggested Queries (shown when no result) */}
      {!result && !isLoading && (
        <div>
          <p className="text-xs text-emerald-600 uppercase tracking-wider font-medium mb-3">Example Queries</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SUGGESTED_QUERIES.map((q, i) => (
              <button
                key={i}
                onClick={() => setQuery(q)}
                className="text-left p-3 rounded-xl bg-[#0a1410] border border-emerald-900/40 hover:border-emerald-700/60 text-emerald-400/80 hover:text-emerald-300 text-sm transition-colors group"
              >
                <span className="text-emerald-700 group-hover:text-emerald-500 mr-2">→</span>
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
