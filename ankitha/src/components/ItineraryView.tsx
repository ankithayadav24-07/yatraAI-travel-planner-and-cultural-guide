import React, { useState } from "react";
import {
  Sparkles,
  Calendar,
  MapPin,
  Compass,
  Wallet,
  Clock,
  Sun,
  CloudRain,
  Share2,
  Bookmark,
  Printer,
  CheckCircle2,
  Heart,
  ShieldAlert,
  Volume2,
  VolumeX,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Utensils,
  Bed,
  Landmark,
  ShieldCheck,
  Luggage,
  PhoneCall,
  Info
} from "lucide-react";
import { TripPlan, LanguageCode } from "../types";
import { TRANSLATIONS } from "../data/translations";
import { InteractiveMap } from "./InteractiveMap";

interface ItineraryViewProps {
  plan: TripPlan;
  currentLanguage: LanguageCode;
  darkMode: boolean;
  onSaveTrip: (plan: TripPlan) => void;
  isSaved: boolean;
  onOpenBudgetOptimizer: () => void;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({
  plan,
  currentLanguage,
  darkMode,
  onSaveTrip,
  isSaved,
  onOpenBudgetOptimizer
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;
  const [activeTab, setActiveTab] = useState<
    "OVERVIEW" | "SCHEDULE" | "MAP" | "ATTRACTIONS" | "CULTURE" | "FOOD" | "HOTELS" | "BUDGET" | "CHECKLIST" | "EMERGENCY"
  >("OVERVIEW");

  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Web Speech Synthesis Audio Guide
  const handleToggleVoiceGuide = () => {
    if (!("speechSynthesis" in window)) {
      alert("Speech synthesis is not supported on this browser.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const textToRead = `${plan.tripTitle}. ${plan.summary}. Best time to visit: ${plan.bestTimeToVisit?.months}. Weather forecast: ${plan.weatherForecast?.recommendation}`;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.rate = 0.95;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: plan.tripTitle,
        text: `Check out my ${plan.destinationState} trip itinerary generated with YatraAI!`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Itinerary link copied to clipboard!");
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner & Action Bar */}
      <div
        className={`rounded-3xl p-6 sm:p-8 border shadow-xl relative overflow-hidden transition-all ${
          darkMode
            ? "bg-slate-900 border-slate-800 text-slate-100"
            : "bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-emerald-500/10 border-amber-200 text-slate-900"
        }`}
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-500 text-white">
                {plan.destinationState}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                {plan.dailyItinerary?.length || 3} Days
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                {plan.budgetBreakdown?.totalCostPerPerson || "Custom Budget"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {plan.tripTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-3xl font-medium leading-relaxed">
              {plan.summary}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            {/* Audio Voice Guide Button */}
            <button
              onClick={handleToggleVoiceGuide}
              className={`p-3 rounded-2xl border font-bold text-xs flex items-center space-x-1.5 transition-all ${
                isSpeaking
                  ? "bg-rose-600 text-white border-rose-600 animate-pulse"
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50"
              }`}
              title="Listen to AI Voice Overview"
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-orange-500" />}
              <span>{isSpeaking ? "Stop Voice" : "Voice Guide"}</span>
            </button>

            {/* Save Trip Button */}
            <button
              onClick={() => onSaveTrip(plan)}
              className={`px-4 py-3 rounded-2xl border font-bold text-xs flex items-center space-x-2 transition-all ${
                isSaved
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50"
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? "fill-current" : "text-orange-500"}`} />
              <span>{isSaved ? "Saved" : t.saveTripBtn}</span>
            </button>

            {/* Download PDF Button */}
            <button
              onClick={handlePrintPdf}
              className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 font-bold text-xs flex items-center space-x-1.5 transition-all"
            >
              <Printer className="w-4 h-4 text-sky-500" />
              <span>{t.downloadPdf}</span>
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="p-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-orange-500/20 hover:from-orange-600 hover:to-amber-600 transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span>{t.shareTrip}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Tabbed Navigation Bar */}
      <div className="flex items-center overflow-x-auto no-scrollbar space-x-2 pb-2 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: "OVERVIEW", label: t.overviewTab, icon: <Info className="w-4 h-4" /> },
          { id: "SCHEDULE", label: t.itineraryTab, icon: <Calendar className="w-4 h-4" /> },
          { id: "MAP", label: t.mapTab, icon: <Compass className="w-4 h-4" /> },
          { id: "ATTRACTIONS", label: "Attractions & Gems", icon: <Landmark className="w-4 h-4" /> },
          { id: "CULTURE", label: t.cultureTab, icon: <ShieldCheck className="w-4 h-4" /> },
          { id: "FOOD", label: t.foodTab, icon: <Utensils className="w-4 h-4" /> },
          { id: "HOTELS", label: t.hotelsTab, icon: <Bed className="w-4 h-4" /> },
          { id: "BUDGET", label: t.budgetTab, icon: <Wallet className="w-4 h-4" /> },
          { id: "CHECKLIST", label: t.checklistTab, icon: <Luggage className="w-4 h-4" /> },
          { id: "EMERGENCY", label: t.emergencyTab, icon: <PhoneCall className="w-4 h-4" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-bold border transition-all flex items-center space-x-2 ${
              activeTab === tab.id
                ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20"
                : darkMode
                ? "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "OVERVIEW" && (
        <div className="space-y-6">
          {/* Quick Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Best Season Box */}
            <div
              className={`p-6 rounded-3xl border ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-amber-50/50 border-amber-200"
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2.5 rounded-xl bg-amber-500 text-white">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    Best Season To Visit
                  </h3>
                  <p className="text-sm font-extrabold">{plan.bestTimeToVisit?.months}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                {plan.bestTimeToVisit?.reason}
              </p>
            </div>

            {/* Weather Forecast Box */}
            <div
              className={`p-6 rounded-3xl border ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-sky-50/50 border-sky-200"
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2.5 rounded-xl bg-sky-500 text-white">
                  <CloudRain className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                    Weather Forecast
                  </h3>
                  <p className="text-sm font-extrabold">{plan.weatherForecast?.averageTemp}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                {plan.weatherForecast?.recommendation} (Rain: {plan.weatherForecast?.rainProbability})
              </p>
            </div>

            {/* Safety & Crowd Box */}
            <div
              className={`p-6 rounded-3xl border ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-emerald-50/50 border-emerald-200"
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2.5 rounded-xl bg-emerald-500 text-white font-bold text-xs">
                  {plan.aiInsights?.safetyScore || 90}%
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Safety Index Score
                  </h3>
                  <p className="text-sm font-extrabold">Highly Recommended</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                Least crowded times: {plan.aiInsights?.leastCrowdedTimes || "Early mornings"}
              </p>
            </div>
          </div>

          {/* Interactive Map Preview Card */}
          <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold flex items-center space-x-2">
                <Compass className="w-5 h-5 text-orange-400 animate-spin" />
                <span>Interactive Route & Day-Wise Path</span>
              </h3>
              <button
                onClick={() => setActiveTab("MAP")}
                className="text-xs font-bold text-orange-400 hover:underline"
              >
                Full Screen Map ↗
              </button>
            </div>
            <InteractiveMap plan={plan} darkMode={true} />
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Top Attractions Teaser */}
            <div
              className={`p-6 rounded-3xl border ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
              }`}
            >
              <h3 className="text-base font-extrabold mb-4 flex items-center space-x-2">
                <Landmark className="w-5 h-5 text-orange-500" />
                <span>Top Tourist Attractions ({plan.attractions?.length || 0})</span>
              </h3>
              <div className="space-y-3">
                {plan.attractions?.slice(0, 3).map((attr) => (
                  <div
                    key={attr.id || attr.name}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center space-x-3"
                  >
                    <img
                      src={attr.imageUrl || "https://images.unsplash.com/photo-1599661046289-e31897793e14?auto=format&fit=crop&w=200&q=80"}
                      alt={attr.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-xs font-bold">{attr.name}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {attr.category} • ⭐ {attr.rating}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Delicacies Teaser */}
            <div
              className={`p-6 rounded-3xl border ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
              }`}
            >
              <h3 className="text-base font-extrabold mb-4 flex items-center space-x-2">
                <Utensils className="w-5 h-5 text-amber-500" />
                <span>Must-Try Regional Delicacies</span>
              </h3>
              <div className="space-y-3">
                {plan.localDelicacies?.slice(0, 3).map((dish) => (
                  <div
                    key={dish.name}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs font-bold">{dish.name}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {dish.type} • {dish.priceRange}
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-amber-100 text-amber-800 dark:bg-slate-700 dark:text-amber-300">
                      Top Dish
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DAILY SCHEDULE */}
      {activeTab === "SCHEDULE" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-extrabold flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-orange-500" />
              <span>Day-by-Day Detailed Itinerary (Morning to Night)</span>
            </h3>
            <p className="text-xs text-slate-500">
              Click any day to view breakfast, activities, lunch, evening sunset and dinner notes.
            </p>
          </div>

          <div className="space-y-4">
            {plan.dailyItinerary?.map((dayItem) => {
              const isExpanded = expandedDay === dayItem.day;
              return (
                <div
                  key={dayItem.day}
                  className={`rounded-3xl border transition-all ${
                    darkMode
                      ? "bg-slate-900 border-slate-800 text-slate-100"
                      : "bg-white border-slate-200 text-slate-800"
                  }`}
                >
                  {/* Accordion Header */}
                  <div
                    onClick={() => setExpandedDay(isExpanded ? null : dayItem.day)}
                    className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-3xl transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white font-black text-lg flex items-center justify-center shadow-md">
                        Day {dayItem.day}
                      </div>
                      <div>
                        <h4 className="text-base font-extrabold">{dayItem.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Complete Morning, Afternoon, Evening & Night Plan
                        </p>
                      </div>
                    </div>

                    <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-800">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* Expanded Day Details */}
                  {isExpanded && (
                    <div className="p-6 border-t border-slate-100 dark:border-slate-800 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Morning */}
                        <div className="p-4 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30">
                          <div className="flex items-center space-x-2 text-amber-800 dark:text-amber-300 font-bold text-xs uppercase tracking-wider mb-2">
                            <Sun className="w-4 h-4 text-amber-500" />
                            <span>Morning ({dayItem.morning?.time})</span>
                          </div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            🥣 Breakfast: {dayItem.morning?.breakfast}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                            📍 Places: {dayItem.morning?.placesToVisit?.join(", ")}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            💡 Activity: {dayItem.morning?.activities}
                          </p>
                        </div>

                        {/* Afternoon */}
                        <div className="p-4 rounded-2xl bg-orange-50/40 dark:bg-orange-950/20 border border-orange-200/50 dark:border-orange-900/30">
                          <div className="flex items-center space-x-2 text-orange-800 dark:text-orange-300 font-bold text-xs uppercase tracking-wider mb-2">
                            <Utensils className="w-4 h-4 text-orange-500" />
                            <span>Afternoon ({dayItem.afternoon?.time})</span>
                          </div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            🍛 Lunch: {dayItem.afternoon?.lunch}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                            🛍️ Shopping / Bazaars: {dayItem.afternoon?.shopping}
                          </p>
                        </div>

                        {/* Evening */}
                        <div className="p-4 rounded-2xl bg-rose-50/40 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/30">
                          <div className="flex items-center space-x-2 text-rose-800 dark:text-rose-300 font-bold text-xs uppercase tracking-wider mb-2">
                            <Sparkles className="w-4 h-4 text-rose-500" />
                            <span>Evening ({dayItem.evening?.time})</span>
                          </div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            🌅 Sunset Point: {dayItem.evening?.sunsetPoint}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                            🍡 Street Food & Events: {dayItem.evening?.streetFood} • {dayItem.evening?.events}
                          </p>
                        </div>

                        {/* Night */}
                        <div className="p-4 rounded-2xl bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-200/50 dark:border-indigo-900/30">
                          <div className="flex items-center space-x-2 text-indigo-800 dark:text-indigo-300 font-bold text-xs uppercase tracking-wider mb-2">
                            <Bed className="w-4 h-4 text-indigo-500" />
                            <span>Night ({dayItem.night?.time})</span>
                          </div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            🍽️ Dinner: {dayItem.night?.dinner}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                            💤 Rest: {dayItem.night?.restRecommendations}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: MAP */}
      {activeTab === "MAP" && (
        <div className="space-y-4">
          <InteractiveMap plan={plan} darkMode={darkMode} />
        </div>
      )}

      {/* TAB 4: ATTRACTIONS & GEMS */}
      {activeTab === "ATTRACTIONS" && (
        <div className="space-y-8">
          {/* Top Tourist Attractions */}
          <div>
            <h3 className="text-xl font-extrabold mb-4 flex items-center space-x-2">
              <Landmark className="w-5 h-5 text-orange-500" />
              <span>Must-Visit Tourist Attractions</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plan.attractions?.map((attr) => (
                <div
                  key={attr.id || attr.name}
                  className={`rounded-3xl border overflow-hidden shadow-lg transition-transform hover:-translate-y-1 ${
                    darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                  }`}
                >
                  <img
                    src={attr.imageUrl || "https://images.unsplash.com/photo-1599661046289-e31897793e14?auto=format&fit=crop&w=800&q=80"}
                    alt={attr.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5 space-y-2">
                    <div className="flex justify-between items-start">
                      <h4 className="text-base font-extrabold">{attr.name}</h4>
                      <span className="text-xs font-bold text-amber-500 bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded-md">
                        ⭐ {attr.rating}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {attr.description}
                    </p>

                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 space-y-1">
                      <p>🕒 Hours: {attr.openingHours}</p>
                      <p>🎟️ Fee: {attr.entryFee}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hidden Gems Section */}
          <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20">
            <h3 className="text-lg font-extrabold text-amber-700 dark:text-amber-400 mb-4 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>Secret Hidden Gems (Avoid Tourists Crowds)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {plan.hiddenGems?.map((gem) => (
                <div
                  key={gem.name}
                  className={`p-4 rounded-2xl border ${
                    darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                  }`}
                >
                  <h4 className="text-sm font-bold text-orange-600 dark:text-orange-400">
                    💎 {gem.name} ({gem.location})
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    {gem.whySpecial}
                  </p>
                  <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400 mt-2">
                    Best Time: {gem.bestTimeOfDay}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: CULTURE */}
      {activeTab === "CULTURE" && (
        <div className="space-y-6">
          <div
            className={`p-8 rounded-3xl border space-y-6 ${
              darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            }`}
          >
            <h3 className="text-xl font-extrabold flex items-center space-x-2">
              <ShieldCheck className="w-6 h-6 text-emerald-500" />
              <span>Cultural Heritage, Customs & Etiquette Guide</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Traditions & Festivals */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-orange-500">
                  🎭 Traditions & Festivals
                </h4>
                <div className="space-y-2">
                  <p className="text-xs font-semibold">
                    <strong>Festivals:</strong> {plan.culturalInfo?.festivals?.join(", ")}
                  </p>
                  <p className="text-xs font-semibold">
                    <strong>Languages:</strong> {plan.culturalInfo?.languagesSpoken?.join(", ")}
                  </p>
                  <p className="text-xs font-semibold">
                    <strong>Traditional Dress:</strong> {plan.culturalInfo?.traditionalDress}
                  </p>
                </div>
              </div>

              {/* Cultural Dos & Don'ts */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-500">
                  🙏 Respectful Cultural Etiquette
                </h4>
                <div className="space-y-1.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {plan.culturalInfo?.culturalDos?.map((doItem, idx) => (
                    <p key={idx} className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{doItem}</span>
                    </p>
                  ))}
                  {plan.culturalInfo?.culturalDonts?.map((dontItem, idx) => (
                    <p key={idx} className="flex items-center space-x-1.5 text-rose-500">
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                      <span>{dontItem}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: FOOD */}
      {activeTab === "FOOD" && (
        <div className="space-y-6">
          <h3 className="text-xl font-extrabold flex items-center space-x-2">
            <Utensils className="w-5 h-5 text-amber-500" />
            <span>Famous Regional Delicacies & Restaurant Guide</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plan.localDelicacies?.map((dish) => (
              <div
                key={dish.name}
                className={`p-6 rounded-3xl border space-y-3 shadow-md ${
                  darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}
              >
                <div className="flex justify-between items-start">
                  <h4 className="text-base font-extrabold">{dish.name}</h4>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      dish.type?.toLowerCase().includes("non")
                        ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                        : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    }`}
                  >
                    {dish.type}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                  {dish.description}
                </p>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <p className="font-bold text-amber-600">Price: {dish.priceRange}</p>
                  <p className="font-semibold text-slate-500 mt-1">
                    Top Places: {dish.recommendedRestaurants?.join(", ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 7: HOTELS */}
      {activeTab === "HOTELS" && (
        <div className="space-y-6">
          <h3 className="text-xl font-extrabold flex items-center space-x-2">
            <Bed className="w-5 h-5 text-purple-500" />
            <span>Recommended Hotels & Stays</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {plan.hotels?.map((hotel) => (
              <div
                key={hotel.id || hotel.name}
                className={`p-6 rounded-3xl border shadow-lg flex flex-col justify-between ${
                  darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 bg-purple-100 dark:bg-purple-950 px-2.5 py-0.5 rounded-full">
                        {hotel.category}
                      </span>
                      <h4 className="text-lg font-extrabold mt-1">{hotel.name}</h4>
                    </div>
                    <span className="text-xs font-bold text-amber-500">⭐ {hotel.rating}</span>
                  </div>

                  <p className="text-xs text-slate-500 font-medium">
                    📍 Location: {hotel.distanceFromAttractions}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {hotel.amenities?.map((am) => (
                      <span
                        key={am}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                      >
                        {am}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                  <span className="text-base font-extrabold text-emerald-600">
                    {hotel.pricePerNight}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      hotel.name + " " + plan.destinationState
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-sky-600 hover:underline flex items-center space-x-1"
                  >
                    <span>View Location</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 8: BUDGET BREAKDOWN */}
      {activeTab === "BUDGET" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-extrabold flex items-center space-x-2">
              <Wallet className="w-5 h-5 text-emerald-500" />
              <span>Complete Budget Breakdown</span>
            </h3>
            <button
              onClick={onOpenBudgetOptimizer}
              className="bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/20"
            >
              Open AI Budget Optimizer ⚡
            </button>
          </div>

          <div
            className={`p-8 rounded-3xl border ${
              darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            }`}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 text-center">
              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                <p className="text-[10px] font-bold text-purple-600 uppercase">Stays</p>
                <p className="text-base font-black">{plan.budgetBreakdown?.accommodation}</p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                <p className="text-[10px] font-bold text-amber-600 uppercase">Food</p>
                <p className="text-base font-black">{plan.budgetBreakdown?.foodAndDining}</p>
              </div>

              <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20">
                <p className="text-[10px] font-bold text-orange-600 uppercase">Tickets</p>
                <p className="text-base font-black">{plan.budgetBreakdown?.entryTickets}</p>
              </div>

              <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/20">
                <p className="text-[10px] font-bold text-sky-600 uppercase">Transport</p>
                <p className="text-base font-black">{plan.budgetBreakdown?.localTransport}</p>
              </div>

              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20">
                <p className="text-[10px] font-bold text-rose-600 uppercase">Shopping</p>
                <p className="text-base font-black">{plan.budgetBreakdown?.shoppingAndSouvenirs}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-[10px] font-bold text-emerald-600 uppercase">Total / Person</p>
                <p className="text-base font-black text-emerald-600">
                  {plan.budgetBreakdown?.totalCostPerPerson}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 9: CHECKLIST */}
      {activeTab === "CHECKLIST" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Packing Checklist */}
          <div
            className={`p-6 rounded-3xl border ${
              darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            }`}
          >
            <h3 className="text-base font-extrabold mb-4 flex items-center space-x-2">
              <Luggage className="w-5 h-5 text-orange-500" />
              <span>Weather-Specific Packing Checklist</span>
            </h3>

            <div className="space-y-2">
              {plan.packingChecklist?.map((item, idx) => (
                <label
                  key={idx}
                  className="flex items-center space-x-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer hover:bg-orange-50 transition-colors"
                >
                  <input type="checkbox" className="w-4 h-4 accent-orange-500 rounded" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Pre-Departure Checklist */}
          <div
            className={`p-6 rounded-3xl border ${
              darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
            }`}
          >
            <h3 className="text-base font-extrabold mb-4 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span>Pre-Departure Travel Checklist</span>
            </h3>

            <div className="space-y-2">
              {plan.preDepartureChecklist?.map((item, idx) => (
                <label
                  key={idx}
                  className="flex items-center space-x-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 cursor-pointer hover:bg-emerald-50 transition-colors"
                >
                  <input type="checkbox" className="w-4 h-4 accent-emerald-500 rounded" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 10: EMERGENCY INFO */}
      {activeTab === "EMERGENCY" && (
        <div
          className={`p-8 rounded-3xl border space-y-6 ${
            darkMode ? "bg-slate-900 border-slate-800" : "bg-rose-50/30 border-rose-200"
          }`}
        >
          <h3 className="text-xl font-extrabold text-rose-600 dark:text-rose-400 flex items-center space-x-2">
            <PhoneCall className="w-6 h-6 text-rose-500" />
            <span>Emergency Information & Tourist Support</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                🏥 Nearby Hospitals
              </h4>
              <p className="text-xs font-semibold">{plan.emergencyInfo?.hospitals?.join(", ")}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                👮 Police & Tourist Helpline
              </h4>
              <p className="text-xs font-semibold">
                Tourist Helpline: {plan.emergencyInfo?.touristHelpline || "1363 (24x7)"}
              </p>
              <p className="text-xs font-semibold mt-1">
                National Emergency: {plan.emergencyInfo?.nationalEmergency || "112"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
