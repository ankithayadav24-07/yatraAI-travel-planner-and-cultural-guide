import React, { useState } from "react";
import {
  MapPin,
  Compass,
  Wallet,
  Calendar,
  Users,
  Sparkles,
  Plane,
  Train,
  Bus,
  Car,
  Bike,
  Navigation,
  Check,
  AlertCircle
} from "lucide-react";
import {
  TripRequest,
  LanguageCode,
  TravelType,
  TravelVibe,
  TransportPreference
} from "../types";
import { ALL_INDIAN_STATES } from "../data/indianStates";
import { TRANSLATIONS } from "../data/translations";

interface TripFormProps {
  currentLanguage: LanguageCode;
  darkMode: boolean;
  onGenerateTrip: (request: TripRequest) => void;
  isLoading: boolean;
}

const BUDGET_OPTIONS = [
  "₹1,000",
  "₹2,500",
  "₹5,000",
  "₹10,000",
  "₹15,000",
  "₹20,000",
  "₹30,000",
  "₹40,000",
  "₹50,000+",
  "Custom Budget"
];

const TRAVEL_TYPES: { type: TravelType; label: string; icon: string }[] = [
  { type: "Solo", label: "Solo Traveler", icon: "🎒" },
  { type: "Couple", label: "Couple / Romantic", icon: "👩‍❤️‍👨" },
  { type: "Family", label: "Family Vacation", icon: "👨‍👩‍👧‍👦" },
  { type: "Friends", label: "Group of Friends", icon: "🍻" },
  { type: "Senior Citizens", label: "Senior Citizens", icon: "👴" },
  { type: "Students", label: "Student Budget", icon: "🎓" },
  { type: "Business", label: "Business & Leisure", icon: "💼" },
  { type: "Honeymoon", label: "Honeymoon Special", icon: "💍" }
];

const VIBES_LIST: { vibe: TravelVibe; icon: string }[] = [
  { vibe: "Nature", icon: "🌿" },
  { vibe: "Beaches", icon: "🏖️" },
  { vibe: "Mountains", icon: "🏔️" },
  { vibe: "Adventure", icon: "🪂" },
  { vibe: "Wildlife", icon: "🐅" },
  { vibe: "Heritage", icon: "🏰" },
  { vibe: "Spiritual", icon: "🛕" },
  { vibe: "Road Trip", icon: "🛣️" },
  { vibe: "Trekking", icon: "🥾" },
  { vibe: "Photography", icon: "📸" },
  { vibe: "Luxury", icon: "👑" },
  { vibe: "Budget", icon: "🪙" },
  { vibe: "Food", icon: "🍲" },
  { vibe: "Shopping", icon: "🛍️" },
  { vibe: "Festivals", icon: "🪔" },
  { vibe: "Culture", icon: "🎨" },
  { vibe: "Hidden Gems", icon: "💎" },
  { vibe: "Camping", icon: "⛺" },
  { vibe: "Waterfalls", icon: "🌊" },
  { vibe: "Desert", icon: "🐪" }
];

const TRANSPORT_LIST: { type: TransportPreference; icon: React.ReactNode }[] = [
  { type: "Flight", icon: <Plane className="w-4 h-4" /> },
  { type: "Train", icon: <Train className="w-4 h-4" /> },
  { type: "Bus", icon: <Bus className="w-4 h-4" /> },
  { type: "Car", icon: <Car className="w-4 h-4" /> },
  { type: "Bike", icon: <Bike className="w-4 h-4" /> },
  { type: "Own Vehicle", icon: <Navigation className="w-4 h-4" /> },
  { type: "Mixed", icon: <Compass className="w-4 h-4" /> }
];

const START_SUGGESTIONS = [
  "New Delhi",
  "Mumbai",
  "Bengaluru",
  "Kolkata",
  "Chennai",
  "Hyderabad",
  "Jaipur",
  "Ahmedabad",
  "Pune",
  "Chandigarh"
];

export const TripForm: React.FC<TripFormProps> = ({
  currentLanguage,
  darkMode,
  onGenerateTrip,
  isLoading
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.English;

  // Form States
  const [startLocation, setStartLocation] = useState("New Delhi");
  const [destinationState, setDestinationState] = useState("Rajasthan");
  const [cityTown, setCityTown] = useState("");
  const [budget, setBudget] = useState("₹15,000");
  const [customBudget, setCustomBudget] = useState("");
  const [durationDays, setDurationDays] = useState(3);
  const [travelType, setTravelType] = useState<TravelType>("Couple");
  const [selectedVibes, setSelectedVibes] = useState<TravelVibe[]>([
    "Heritage",
    "Culture",
    "Food"
  ]);
  const [transportPreference, setTransportPreference] = useState<TransportPreference>("Flight");

  const toggleVibe = (vibe: TravelVibe) => {
    setSelectedVibes((prev) =>
      prev.includes(vibe) ? prev.filter((v) => v !== vibe) : [...prev, vibe]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalBudget = budget === "Custom Budget" && customBudget ? customBudget : budget;

    const request: TripRequest = {
      startLocation: startLocation.trim() || "New Delhi",
      destinationState,
      cityTown: cityTown.trim() || undefined,
      budget: finalBudget,
      durationDays,
      travelType,
      vibes: selectedVibes.length > 0 ? selectedVibes : ["Culture"],
      transportPreference,
      language: currentLanguage
    };

    onGenerateTrip(request);
  };

  return (
    <div
      id="trip-planner-form-section"
      className={`max-w-5xl mx-auto rounded-3xl p-6 sm:p-10 border shadow-2xl transition-colors duration-200 ${
        darkMode
          ? "bg-slate-900/90 border-slate-800 text-slate-100"
          : "bg-white/95 border-amber-100 text-slate-800"
      }`}
    >
      {/* Form Title Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-emerald-500/10 border border-orange-500/20 rounded-full px-4 py-1 mb-3 text-xs font-bold text-orange-600 dark:text-orange-400">
          <Sparkles className="w-3.5 h-3.5 text-orange-500" />
          <span>AI Travel Planner & Custom Itinerary Generator</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Customize Your <span className="text-orange-500">Dream Yatra</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-2xl mx-auto">
          Select your travel preferences, budget, duration, and vibes across all 36 States & Union Territories of India.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Section 1: Locations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Starting Location */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center space-x-1.5">
              <MapPin className="w-4 h-4 text-orange-500" />
              <span>{t.startLocation}</span>
            </label>
            <input
              type="text"
              id="input-start-location"
              value={startLocation}
              onChange={(e) => setStartLocation(e.target.value)}
              placeholder="e.g. Mumbai, Delhi, Bengaluru"
              className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-slate-100"
                  : "bg-slate-50 border-slate-200 text-slate-900"
              }`}
            />
            {/* Suggestions Chips */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {START_SUGGESTIONS.slice(0, 4).map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setStartLocation(city)}
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-orange-100 text-orange-800 dark:bg-slate-800 dark:text-slate-300 hover:bg-orange-200 transition-colors"
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Destination State */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center space-x-1.5">
              <Compass className="w-4 h-4 text-amber-500" />
              <span>{t.selectState} *</span>
            </label>
            <select
              id="select-destination-state"
              value={destinationState}
              onChange={(e) => setDestinationState(e.target.value)}
              required
              className={`w-full px-4 py-3 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer transition-all ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-slate-100"
                  : "bg-amber-50/50 border-amber-200 text-slate-900"
              }`}
            >
              {ALL_INDIAN_STATES.map((state) => (
                <option key={state.name} value={state.name}>
                  {state.name} ({state.type})
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-400 mt-1">
              Select from all 28 Indian States & 8 Union Territories
            </p>
          </div>

          {/* Optional City/Town/Village */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {t.selectCity}
            </label>
            <input
              type="text"
              id="input-city-town"
              value={cityTown}
              onChange={(e) => setCityTown(e.target.value)}
              placeholder="e.g. Jaipur, Munnar, Hampi, Leh"
              className={`w-full px-4 py-3 rounded-xl border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-slate-100"
                  : "bg-slate-50 border-slate-200 text-slate-900"
              }`}
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Leave blank for AI to select top highlights
            </p>
          </div>
        </div>

        {/* Section 2: Budget & Duration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-200 dark:border-slate-800">
          {/* Budget */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center space-x-1.5">
              <Wallet className="w-4 h-4 text-emerald-500" />
              <span>{t.budgetLabel}</span>
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {BUDGET_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBudget(opt)}
                  className={`py-2 px-2 text-xs font-bold rounded-xl border transition-all ${
                    budget === opt
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20"
                      : darkMode
                      ? "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {budget === "Custom Budget" && (
              <div className="mt-3">
                <input
                  type="text"
                  value={customBudget}
                  onChange={(e) => setCustomBudget(e.target.value)}
                  placeholder="Enter custom budget e.g. ₹75,000"
                  className={`w-full px-4 py-2.5 rounded-xl border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    darkMode
                      ? "bg-slate-800 border-slate-700 text-slate-100"
                      : "bg-slate-50 border-slate-200 text-slate-900"
                  }`}
                />
              </div>
            )}
          </div>

          {/* Duration Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-sky-500" />
                <span>{t.durationLabel}</span>
              </label>
              <span className="text-sm font-extrabold text-orange-500 bg-orange-100 dark:bg-orange-950 px-3 py-1 rounded-full border border-orange-200 dark:border-orange-800">
                {durationDays} {durationDays === 1 ? "Day" : "Days"}
              </span>
            </div>

            <input
              type="range"
              min={1}
              max={15}
              value={durationDays}
              onChange={(e) => setDurationDays(parseInt(e.target.value))}
              className="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />

            <div className="flex justify-between text-[11px] font-semibold text-slate-400 mt-2">
              <span>1 Day (Weekend)</span>
              <span>7 Days (Week)</span>
              <span>15 Days (Full Tour)</span>
            </div>
          </div>
        </div>

        {/* Section 3: Travel Type */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center space-x-1.5">
            <Users className="w-4 h-4 text-purple-500" />
            <span>{t.travelTypeLabel}</span>
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {TRAVEL_TYPES.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => setTravelType(item.type)}
                className={`p-3 rounded-2xl border text-left transition-all flex items-center space-x-3 ${
                  travelType === item.type
                    ? "bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-600/20"
                    : darkMode
                    ? "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700"
                    : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <div>
                  <p className="text-xs font-bold">{item.label}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Section 4: Travel Vibes */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex justify-between items-center mb-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{t.vibesLabel} (Select Multiple)</span>
            </label>
            <span className="text-[11px] text-slate-400">
              {selectedVibes.length} Selected
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {VIBES_LIST.map((item) => {
              const isSelected = selectedVibes.includes(item.vibe);
              return (
                <button
                  key={item.vibe}
                  type="button"
                  onClick={() => toggleVibe(item.vibe)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center space-x-2 ${
                    isSelected
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white border-orange-500 shadow-md shadow-orange-500/20"
                      : darkMode
                      ? "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.vibe}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 ml-1" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 5: Transportation Preference */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            {t.transportLabel}
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {TRANSPORT_LIST.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => setTransportPreference(item.type)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center space-y-1.5 ${
                  transportPreference === item.type
                    ? "bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-600/20"
                    : darkMode
                    ? "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.icon}
                <span className="text-[11px]">{item.type}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-6 text-center">
          <button
            type="submit"
            disabled={isLoading}
            id="btn-submit-generate-trip"
            className="w-full sm:w-auto px-12 py-4 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-600 hover:from-orange-600 hover:to-emerald-700 text-white font-extrabold text-base shadow-xl shadow-orange-500/25 flex items-center justify-center space-x-3 mx-auto disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 transition-all"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                <span>{t.generatingTrip}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-200 animate-pulse" />
                <span>{t.generateTrip}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
