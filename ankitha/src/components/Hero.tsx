import React, { useState, useEffect } from "react";
import { Sparkles, MapPin, Compass, ArrowRight, ShieldCheck, Heart, Award } from "lucide-react";
import { LanguageCode, TripPlan } from "../types";
import { TRANSLATIONS } from "../data/translations";
import { PRESET_TRIPS } from "../data/indianStates";

interface HeroProps {
  currentLanguage: LanguageCode;
  darkMode: boolean;
  onSelectPreset: (plan: TripPlan) => void;
  onScrollToPlanner: () => void;
}

const HERO_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1600&q=80",
    title: "Taj Mahal, Agra",
    sub: "Monuments of Eternal Grace"
  },
  {
    url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80",
    title: "Alleppey Backwaters, Kerala",
    sub: "God's Own Country Palms"
  },
  {
    url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1600&q=80",
    title: "Amber Palace, Jaipur",
    sub: "Royal Rajasthani Splendor"
  },
  {
    url: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1600&q=80",
    title: "Pangong Tso, Ladakh",
    sub: "Turquoise High Himalayan Pass"
  }
];

export const Hero: React.FC<HeroProps> = ({
  currentLanguage,
  darkMode,
  onSelectPreset,
  onScrollToPlanner
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="hero-section" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16">
      {/* Background Image Carousel with Overlay Gradient */}
      {HERO_IMAGES.map((img, idx) => (
        <div
          key={img.url}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === bgIndex ? "opacity-100 scale-105" : "opacity-0 scale-100"
          }`}
          style={{
            backgroundImage: `url('${img.url}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transformOrigin: "center center",
            transition: "opacity 1s ease-in-out, transform 8s ease-out"
          }}
        />
      ))}

      {/* Dark Gradient Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/70 to-slate-950/50" />

      {/* Hero Content Box */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        {/* Top Badge */}
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-1.5 mb-6 text-xs sm:text-sm font-semibold tracking-wide text-amber-300 shadow-xl">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
          <span>{t.heroTagline}</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight mb-6">
          Explore <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">Incredible India</span>
          <br className="hidden sm:inline" /> with AI Precision
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-slate-200 font-medium leading-relaxed mb-8 drop-shadow-md">
          {t.heroSubtitle}
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            id="btn-hero-start-planning"
            onClick={onScrollToPlanner}
            className="w-full sm:w-auto bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-600 hover:from-orange-600 hover:to-emerald-700 text-white font-extrabold text-base px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/25 flex items-center justify-center space-x-3 transform hover:-translate-y-0.5 transition-all"
          >
            <Compass className="w-5 h-5 text-amber-200" />
            <span>{t.generateTrip}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-400/30 flex items-center justify-center text-orange-400 font-bold text-lg">
              36
            </div>
            <div>
              <p className="text-xs text-slate-300 font-semibold">States & UTs</p>
              <p className="text-xs text-slate-400">100% Indian Coverage</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400 font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-300 font-semibold">Culture & Safety</p>
              <p className="text-xs text-slate-400">Verified Etiquette</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 font-bold">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-300 font-semibold">Regional Food</p>
              <p className="text-xs text-slate-400">Famous Delicacies</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center text-sky-400 font-bold">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-300 font-semibold">10 Languages</p>
              <p className="text-xs text-slate-400">Multi-lingual AI</p>
            </div>
          </div>
        </div>

        {/* Featured Presets Quick Chips */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-semibold text-slate-300 mr-2 flex items-center space-x-1">
            <MapPin className="w-3.5 h-3.5 text-orange-400" />
            <span>Featured Experiences:</span>
          </span>
          {PRESET_TRIPS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className="bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold px-3.5 py-1.5 rounded-full transition-all flex items-center space-x-1.5"
            >
              <span>{preset.tripTitle}</span>
              <span className="text-[10px] bg-orange-500/80 px-1.5 py-0.2 rounded-full">
                {preset.destinationState}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
