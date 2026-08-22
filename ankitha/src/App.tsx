import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TripForm } from "./components/TripForm";
import { ItineraryView } from "./components/ItineraryView";
import { ChatbotModal } from "./components/ChatbotModal";
import { SavedTripsModal } from "./components/SavedTripsModal";
import { BudgetOptimizerModal } from "./components/BudgetOptimizerModal";
import { Footer } from "./components/Footer";

import { TripRequest, TripPlan, SavedTrip, LanguageCode } from "./types";
import { PRESET_TRIPS } from "./data/indianStates";

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>("English");
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const [activePlan, setActivePlan] = useState<TripPlan | null>(PRESET_TRIPS[0]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);
  const [isSavedTripsOpen, setIsSavedTripsOpen] = useState<boolean>(false);
  const [isBudgetOptimizerOpen, setIsBudgetOptimizerOpen] = useState<boolean>(false);

  // Load Saved Trips from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("yatra_ai_saved_trips");
      if (stored) {
        setSavedTrips(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to parse saved trips:", e);
    }
  }, []);

  // Save SavedTrips to localStorage
  const saveSavedTripsToStorage = (trips: SavedTrip[]) => {
    setSavedTrips(trips);
    try {
      localStorage.setItem("yatra_ai_saved_trips", JSON.stringify(trips));
    } catch (e) {
      console.error("Failed to save trips to localStorage:", e);
    }
  };

  const handleToggleSaveTrip = (planToSave: TripPlan) => {
    const existingIndex = savedTrips.findIndex(
      (st) => st.plan.tripTitle === planToSave.tripTitle
    );

    if (existingIndex >= 0) {
      const updated = savedTrips.filter((_, idx) => idx !== existingIndex);
      saveSavedTripsToStorage(updated);
    } else {
      const newSaved: SavedTrip = {
        id: "saved-" + Date.now(),
        savedAt: new Date().toLocaleDateString(),
        plan: planToSave,
      };
      saveSavedTripsToStorage([newSaved, ...savedTrips]);
    }
  };

  const handleDeleteSavedTrip = (id: string) => {
    const updated = savedTrips.filter((st) => st.id !== id);
    saveSavedTripsToStorage(updated);
  };

  // Generate AI Trip Handler
  const handleGenerateTrip = async (request: TripRequest) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate AI itinerary");
      }

      const tripData: TripPlan = await response.json();
      setActivePlan(tripData);

      // Scroll smoothly to results view
      setTimeout(() => {
        const resultsEl = document.getElementById("itinerary-results-section");
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: "smooth" });
        }
      }, 200);
    } catch (error: any) {
      alert("Error generating trip: " + (error?.message || "Please check API connection."));
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToPlanner = () => {
    const plannerEl = document.getElementById("trip-planner-form-section");
    if (plannerEl) {
      plannerEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isCurrentPlanSaved = activePlan
    ? savedTrips.some((st) => st.plan.tripTitle === activePlan.tripTitle)
    : false;

  return (
    <div
      className={`min-h-screen font-sans antialiased transition-colors duration-200 ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Top Navbar */}
      <Navbar
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        savedTripsCount={savedTrips.length}
        onOpenSavedTrips={() => setIsSavedTripsOpen(true)}
        onOpenChatbot={() => setIsChatbotOpen(true)}
        onOpenBudgetOptimizer={() => setIsBudgetOptimizerOpen(true)}
        onScrollToPlanner={scrollToPlanner}
      />

      {/* Hero Section */}
      <Hero
        currentLanguage={currentLanguage}
        darkMode={darkMode}
        onSelectPreset={(plan) => {
          setActivePlan(plan);
          const resultsEl = document.getElementById("itinerary-results-section");
          if (resultsEl) {
            resultsEl.scrollIntoView({ behavior: "smooth" });
          }
        }}
        onScrollToPlanner={scrollToPlanner}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 py-12">
        {/* Form Section */}
        <TripForm
          currentLanguage={currentLanguage}
          darkMode={darkMode}
          onGenerateTrip={handleGenerateTrip}
          isLoading={isLoading}
        />

        {/* Generated Results Section */}
        {activePlan && (
          <section id="itinerary-results-section" className="pt-8">
            <ItineraryView
              plan={activePlan}
              currentLanguage={currentLanguage}
              darkMode={darkMode}
              onSaveTrip={handleToggleSaveTrip}
              isSaved={isCurrentPlanSaved}
              onOpenBudgetOptimizer={() => setIsBudgetOptimizerOpen(true)}
            />
          </section>
        )}
      </main>

      {/* Modals */}
      <ChatbotModal
        isOpen={isChatbotOpen}
        onClose={() => setIsChatbotOpen(false)}
        currentLanguage={currentLanguage}
        darkMode={darkMode}
        activePlan={activePlan}
      />

      <SavedTripsModal
        isOpen={isSavedTripsOpen}
        onClose={() => setIsSavedTripsOpen(false)}
        savedTrips={savedTrips}
        onSelectTrip={(plan) => {
          setActivePlan(plan);
          const resultsEl = document.getElementById("itinerary-results-section");
          if (resultsEl) {
            resultsEl.scrollIntoView({ behavior: "smooth" });
          }
        }}
        onDeleteTrip={handleDeleteSavedTrip}
        darkMode={darkMode}
      />

      <BudgetOptimizerModal
        isOpen={isBudgetOptimizerOpen}
        onClose={() => setIsBudgetOptimizerOpen(false)}
        darkMode={darkMode}
        currentLanguage={currentLanguage}
      />

      {/* Footer */}
      <Footer
        currentLanguage={currentLanguage}
        darkMode={darkMode}
        onScrollToTop={scrollToTop}
      />
    </div>
  );
}
