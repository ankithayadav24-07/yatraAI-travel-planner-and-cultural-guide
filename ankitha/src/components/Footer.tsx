import React from "react";
import { Compass, ArrowUp, PhoneCall, Heart, ShieldCheck } from "lucide-react";
import { LanguageCode } from "../types";
import { TRANSLATIONS } from "../data/translations";

interface FooterProps {
  currentLanguage: LanguageCode;
  darkMode: boolean;
  onScrollToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentLanguage,
  darkMode,
  onScrollToTop,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;

  return (
    <footer
      className={`border-t transition-colors duration-200 mt-20 ${
        darkMode
          ? "bg-slate-950 border-slate-800 text-slate-300"
          : "bg-slate-900 border-slate-800 text-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-orange-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
                  YatraAI
                </span>
                <p className="text-[10px] text-slate-400 font-medium">India Culture & Travel Guide</p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              AI-powered personalized travel itineraries, cultural etiquette, regional delicacies, and interactive route maps across all 36 Indian States & UTs.
            </p>
          </div>

          {/* Quick Helpline Numbers */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-4 flex items-center space-x-1">
              <PhoneCall className="w-4 h-4" />
              <span>National Tourist Helplines</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-semibold">
              <li className="flex justify-between border-b border-slate-800 pb-1">
                <span>Tourist Helpline (24x7 Multi-lingual):</span>
                <strong className="text-amber-400">1363</strong>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-1">
                <span>National Emergency Number:</span>
                <strong className="text-emerald-400">112</strong>
              </li>
              <li className="flex justify-between border-b border-slate-800 pb-1">
                <span>Police Control Room:</span>
                <strong className="text-sky-400">100</strong>
              </li>
              <li className="flex justify-between pb-1">
                <span>Medical Ambulance:</span>
                <strong className="text-rose-400">102</strong>
              </li>
            </ul>
          </div>

          {/* Featured Regions */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-4">
              Popular States & UTs
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 font-medium">
              <span>Rajasthan</span>
              <span>Kerala</span>
              <span>Himachal Pradesh</span>
              <span>Goa</span>
              <span>Ladakh</span>
              <span>Tamil Nadu</span>
              <span>Karnataka</span>
              <span>Uttarakhand</span>
            </div>
          </div>

          {/* Back to Top */}
          <div className="flex flex-col items-start md:items-end justify-between">
            <button
              onClick={onScrollToTop}
              className="px-4 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center space-x-2 shadow-lg shadow-orange-500/20 transition-all"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4" />
            </button>

            <div className="mt-6 text-left md:text-right text-[11px] text-slate-500">
              <p>Made with <Heart className="w-3 h-3 text-rose-500 inline fill-current" /> for Incredible India</p>
              <p className="mt-1">© 2026 YatraAI • Powered by Gemini AI</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
