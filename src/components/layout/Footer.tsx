export default function Footer() {
  return (
    <footer className="border-t border-emerald-900/50 bg-[#0a1410] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center border border-emerald-600/50">
                <span className="font-arabic text-base text-emerald-300">م</span>
              </div>
              <span className="text-white font-semibold">Maktaba AI</span>
            </div>
            <p className="text-emerald-600 text-sm leading-relaxed">
              An AI-powered research assistant for Islamic scholars, providing access to Quran, Sunnah, and major Fatawa collections.
            </p>
          </div>

          {/* Sources */}
          <div>
            <h3 className="text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-3">Sources</h3>
            <ul className="space-y-2 text-sm text-emerald-600">
              <li>Holy Quran (with Tafsir)</li>
              <li>Sahih al-Bukhari</li>
              <li>Sahih Muslim</li>
              <li>Sunan Abu Dawud</li>
              <li>Fatawa Ibn Baz</li>
              <li>Fatawa Ibn Uthaymeen</li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h3 className="text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-3">Disclaimer</h3>
            <p className="text-emerald-600 text-sm leading-relaxed">
              This tool is designed to assist Islamic scholars in their research. All results should be verified with original sources. AI-generated summaries are for reference only.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-emerald-900/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-emerald-700 text-xs">
            © {new Date().getFullYear()} Maktaba AI. Built for Islamic scholarship.
          </p>
          <p className="font-arabic text-emerald-600 text-sm">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </div>
      </div>
    </footer>
  );
}
