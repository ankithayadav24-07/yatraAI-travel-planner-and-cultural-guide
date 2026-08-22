import React from "react";
import { Bookmark, X, Trash2, ArrowRight, Calendar, MapPin } from "lucide-react";
import { SavedTrip, TripPlan } from "../types";

interface SavedTripsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedTrips: SavedTrip[];
  onSelectTrip: (plan: TripPlan) => void;
  onDeleteTrip: (id: string) => void;
  darkMode: boolean;
}

export const SavedTripsModal: React.FC<SavedTripsModalProps> = ({
  isOpen,
  onClose,
  savedTrips,
  onSelectTrip,
  onDeleteTrip,
  darkMode
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div
        className={`w-full max-w-2xl h-[75vh] flex flex-col rounded-3xl border shadow-2xl overflow-hidden transition-all ${
          darkMode
            ? "bg-slate-900 border-slate-800 text-slate-100"
            : "bg-white border-amber-100 text-slate-900"
        }`}
      >
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-orange-500 via-amber-500 to-emerald-600 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold">
              <Bookmark className="w-5 h-5 text-amber-200 fill-current" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg">Your Saved Yatra Trips</h3>
              <p className="text-xs text-amber-100">
                {savedTrips.length} Saved Itineraries
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {savedTrips.length === 0 ? (
            <div className="text-center py-16 text-slate-400 space-y-3">
              <Bookmark className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600 stroke-1" />
              <p className="text-sm font-semibold">No saved trips yet.</p>
              <p className="text-xs">
                Click the "Save Trip" button on any generated itinerary to access it here anytime!
              </p>
            </div>
          ) : (
            savedTrips.map((st) => (
              <div
                key={st.id}
                className={`p-5 rounded-2xl border flex items-center justify-between transition-all hover:border-orange-500 ${
                  darkMode ? "bg-slate-800/80 border-slate-700" : "bg-slate-50 border-slate-200"
                }`}
              >
                <div className="space-y-1 max-w-[70%]">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300">
                      {st.plan.destinationState}
                    </span>
                    <span className="text-[10px] text-slate-400">{st.savedAt}</span>
                  </div>

                  <h4 className="font-extrabold text-sm truncate">{st.plan.tripTitle}</h4>

                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {st.plan.summary}
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      onSelectTrip(st.plan);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs flex items-center space-x-1 shadow-md shadow-orange-500/20"
                  >
                    <span>View Plan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onDeleteTrip(st.id)}
                    className="p-2.5 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 hover:bg-rose-200 transition-colors"
                    title="Delete Saved Trip"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
