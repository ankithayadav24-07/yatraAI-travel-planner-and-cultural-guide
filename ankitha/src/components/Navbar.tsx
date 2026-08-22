import React from "react";
import { Compass, Sparkles, Bookmark, Moon, Sun, Languages, Mic } from "lucide-react";
import { LanguageCode } from "../types";
import { TRANSLATIONS } from "../data/translations";

interface NavbarProps {
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  savedTripsCount: number;
  onOpenSavedTrips: () => void;
  onOpenChatbot: () => void;
  onOpenBudgetOptimizer: () => void;
  onScrollToPlanner: () => void;
}

const LANGUAGES_LIST: LanguageCode[] = [
  "English",
  "Hindi",
  "Kannada",
  "Tamil",
  "Telugu",
  "Malayalam",
  "Marathi",
  "Bengali",
  "Gujarati",
  "Punjabi",
];

export const Navbar: React.FC<NavbarProps> = ({
  currentLanguage,
  onLanguageChange,
  darkMode,
  onToggleDarkMode,
  savedTripsCount,
  onOpenSavedTrips,
  onOpenChatbot,
  onOpenBudgetOptimizer,
  onScrollToPlanner,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;

  return (
    <header
      id="main-navbar"
      className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-200 ${
        darkMode
          ? "bg-slate-900/90 border-slate-800 text-slate-100"
          : "bg-white/90 border-amber-100 text-slate-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          id="brand-logo"
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 transform group-hover:scale-105 transition-transform">
            <Compass className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-1">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-orange-600 via-amber-600 to-emerald-600 bg-clip-text text-transparent">
                YatraAI
              </span>
              <span className="text-xs font-bold px-1.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:border-orange-800">
                India
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wider">
              INcredible AI Travel
            </p>
          </div>
        </div>

        {/* Center Nav Actions */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-semibold">
          <button
            id="nav-btn-planner"
            onClick={onScrollToPlanner}
            className="hover:text-orange-600 transition-colors flex items-center space-x-1.5"
          >
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>AI Planner</span>
          </button>
          <button
            id="nav-btn-budget"
            onClick={onOpenBudgetOptimizer}
            className="hover:text-amber-600 transition-colors"
          >
            {t.budgetOptimizer}
          </button>
          <button
            id="nav-btn-assistant"
            onClick={onOpenChatbot}
            className="hover:text-emerald-600 transition-colors flex items-center space-x-1"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block mr-1"></span>
            <span>{t.aiChatbot}</span>
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Language Selector */}
          <div className="relative flex items-center">
            <Languages className="w-4 h-4 text-slate-400 absolute left-2 pointer-events-none" />
            <select
              id="language-select"
              value={currentLanguage}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className={`pl-8 pr-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-slate-200"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              {LANGUAGES_LIST.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          {/* Saved Trips Button */}
          <button
            id="btn-saved-trips"
            onClick={onOpenSavedTrips}
            className={`relative p-2 rounded-lg border transition-all ${
              darkMode
                ? "bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200"
                : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
            }`}
            title={t.savedTrips}
          >
            <Bookmark className="w-4 h-4 text-orange-500" />
            {savedTripsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {savedTripsCount}
              </span>
            )}
          </button>

          {/* Dark / Light Toggle */}
          <button
            id="btn-theme-toggle"
            onClick={onToggleDarkMode}
            className={`p-2 rounded-lg border transition-all ${
              darkMode
                ? "bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700"
                : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
            }`}
            title="Toggle Dark / Light Mode"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* CTA Mobile / Quick Plan */}
          <button
            id="btn-nav-generate-cta"
            onClick={onScrollToPlanner}
            className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-md shadow-orange-500/20 transition-all transform hover:scale-105"
          >
            {t.generateTrip}
          </button>
        </div>
      </div>
    </header>
  );
};
