import React, { useState } from "react";
import { Wallet, Sparkles, X, Check, Calculator } from "lucide-react";
import { LanguageCode } from "../types";

interface BudgetOptimizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  currentLanguage: LanguageCode;
}

export const BudgetOptimizerModal: React.FC<BudgetOptimizerModalProps> = ({
  isOpen,
  onClose,
  darkMode,
}) => {
  const [totalAmount, setTotalAmount] = useState("25000");
  const [duration, setDuration] = useState(5);
  const [priority, setPriority] = useState("Balanced");
  const [optimizedData, setOptimizedData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleOptimize = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/optimize-budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          totalBudget: "₹" + totalAmount,
          durationDays: duration,
          priority: priority,
          destinationState: "India"
        })
      });
      const data = await response.json();
      setOptimizedData(data);
    } catch (err) {
      console.error("Failed to optimize budget:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div
        className={`w-full max-w-xl rounded-3xl border shadow-2xl overflow-hidden transition-all ${
          darkMode
            ? "bg-slate-900 border-slate-800 text-slate-100"
            : "bg-white border-amber-100 text-slate-900"
        }`}
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold">
              <Calculator className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg">AI Budget Optimizer</h3>
              <p className="text-xs text-emerald-100">
                Maximize value for Stays, Food, Transport & Sightseeing
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/20 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Total Budget (₹)
              </label>
              <input
                type="number"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  darkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200"
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Trip Duration (Days)
              </label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  darkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200"
                }`}
              />
            </div>
          </div>

          {/* Priority Focus */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-2">
              Optimization Focus
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                "Balanced",
                "Luxury Stays",
                "Street Foodie",
                "Budget Backpacker",
                "Sightseeing Heavy",
                "Shopping Special"
              ].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                    priority === p
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : darkMode
                      ? "bg-slate-800 border-slate-700 text-slate-300"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleOptimize}
            disabled={isLoading}
            className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <span>Calculating Optimal Splits...</span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Calculate Optimized Budget</span>
              </>
            )}
          </button>

          {/* Result */}
          {optimizedData && (
            <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 space-y-3">
              <h4 className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
                Optimized Distribution
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-semibold">
                <p>🏨 Stays: {optimizedData.optimizedAccommodation}</p>
                <p>🍲 Food: {optimizedData.optimizedFood}</p>
                <p>🚕 Transit: {optimizedData.optimizedTransport}</p>
                <p>🎟️ Tickets: {optimizedData.optimizedActivities}</p>
                <p>🛍️ Shopping: {optimizedData.optimizedShopping}</p>
                <p>🆘 Emergency: {optimizedData.optimizedEmergency}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
