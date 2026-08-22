import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MapPin,
  Compass,
  Navigation,
  Layers,
  Fuel,
  Bed,
  Utensils,
  Landmark,
  ExternalLink
} from "lucide-react";
import { TripPlan, LocationCoord } from "../types";

interface InteractiveMapProps {
  plan: TripPlan;
  darkMode: boolean;
}

type FilterCategory = "ALL" | "ATTRACTION" | "HOTEL" | "FOOD" | "SERVICES";

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ plan, darkMode }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("ALL");

  const centerLat = plan.coordinates?.lat || 26.9124;
  const centerLng = plan.coordinates?.lng || 75.7873;

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Clean existing map instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Initialize Leaflet Map
    const map = L.map(mapContainerRef.current, {
      center: [centerLat, centerLng],
      zoom: 12,
      zoomControl: true,
    });

    mapInstanceRef.current = map;

    // Tile Layer: OpenStreetMap or CartoDB Voyager
    const tileUrl = darkMode
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

    L.tileLayer(tileUrl, {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors & CartoDB',
      maxZoom: 19,
    }).addTo(map);

    const markersGroup = L.featureGroup();
    const routeCoords: [number, number][] = [];

    // 1. Add Start Location Marker if available
    const startCoord: [number, number] = [centerLat - 0.05, centerLng - 0.05];
    routeCoords.push(startCoord);

    const startIcon = L.divIcon({
      className: "custom-map-pin",
      html: `<div style="background-color: #2563eb; color: white; padding: 6px; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">📍</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    });

    const startMarker = L.marker(startCoord, { icon: startIcon }).bindPopup(`
      <div style="font-family: system-ui; padding: 4px;">
        <strong style="color: #2563eb;">Start Location</strong>
        <p style="margin: 4px 0 0; font-size: 12px;">${plan.startLocation}</p>
      </div>
    `);
    markersGroup.addLayer(startMarker);

    // 2. Add Attractions Markers
    if (activeFilter === "ALL" || activeFilter === "ATTRACTION") {
      plan.attractions?.forEach((attr, idx) => {
        if (attr.location?.lat && attr.location?.lng) {
          const latLng: [number, number] = [attr.location.lat, attr.location.lng];
          routeCoords.push(latLng);

          const icon = L.divIcon({
            className: "custom-map-pin",
            html: `<div style="background-color: #f97316; color: white; padding: 6px; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 2px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3); font-size: 12px;">${idx + 1}</div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15],
          });

          const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            attr.name + " " + plan.destinationState
          )}`;

          const popupContent = `
            <div style="font-family: system-ui; min-width: 180px; padding: 4px;">
              <strong style="color: #ea580c; font-size: 14px;">${attr.name}</strong>
              <p style="margin: 4px 0; font-size: 11px; color: #64748b;">${attr.category} • ⭐ ${attr.rating}</p>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Hours:</strong> ${attr.openingHours}</p>
              <p style="margin: 4px 0; font-size: 12px;"><strong>Entry:</strong> ${attr.entryFee}</p>
              <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; margin-top: 6px; color: #2563eb; text-decoration: none; font-size: 11px; font-weight: bold;">
                Open in Google Maps ↗
              </a>
            </div>
          `;

          const marker = L.marker(latLng, { icon }).bindPopup(popupContent);
          markersGroup.addLayer(marker);
        }
      });
    }

    // 3. Add Hotels Markers
    if (activeFilter === "ALL" || activeFilter === "HOTEL") {
      plan.hotels?.forEach((hotel) => {
        if (hotel.location?.lat && hotel.location?.lng) {
          const latLng: [number, number] = [hotel.location.lat, hotel.location.lng];

          const icon = L.divIcon({
            className: "custom-map-pin",
            html: `<div style="background-color: #9333ea; color: white; padding: 6px; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; border: 2px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3); font-size: 12px;">🏨</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          });

          const popupContent = `
            <div style="font-family: system-ui; min-width: 180px; padding: 4px;">
              <strong style="color: #9333ea; font-size: 13px;">${hotel.name}</strong>
              <p style="margin: 4px 0; font-size: 11px; color: #64748b;">${hotel.category} • ⭐ ${hotel.rating}</p>
              <p style="margin: 4px 0; font-size: 12px; font-weight: bold; color: #16a34a;">${hotel.pricePerNight}</p>
            </div>
          `;

          const marker = L.marker(latLng, { icon }).bindPopup(popupContent);
          markersGroup.addLayer(marker);
        }
      });
    }

    // 4. Add Route Polyline
    if (routeCoords.length > 1) {
      const polyline = L.polyline(routeCoords, {
        color: "#f97316",
        weight: 4,
        opacity: 0.8,
        dashArray: "8, 8",
      }).addTo(map);
    }

    markersGroup.addTo(map);

    // Fit Bounds
    if (markersGroup.getLayers().length > 0) {
      map.fitBounds(markersGroup.getBounds().pad(0.2));
    }
  }, [plan, darkMode, activeFilter]);

  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    plan.startLocation
  )}&destination=${encodeURIComponent(
    plan.destinationCity || plan.destinationState
  )}`;

  return (
    <div className="space-y-4">
      {/* Map Control Header / Layer Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-700 dark:text-slate-300">
          <Layers className="w-4 h-4 text-orange-500" />
          <span>Map Layer Filters:</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveFilter("ALL")}
            className={`px-3 py-1 rounded-xl text-xs font-bold border transition-all ${
              activeFilter === "ALL"
                ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
            }`}
          >
            All Pins
          </button>
          <button
            onClick={() => setActiveFilter("ATTRACTION")}
            className={`px-3 py-1 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1 ${
              activeFilter === "ATTRACTION"
                ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
            }`}
          >
            <Landmark className="w-3.5 h-3.5" />
            <span>Attractions</span>
          </button>
          <button
            onClick={() => setActiveFilter("HOTEL")}
            className={`px-3 py-1 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1 ${
              activeFilter === "HOTEL"
                ? "bg-purple-600 text-white border-purple-600 shadow-sm"
                : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
            }`}
          >
            <Bed className="w-3.5 h-3.5" />
            <span>Hotels</span>
          </button>
        </div>

        {/* External Google Maps Button */}
        <a
          href={googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl shadow-sm flex items-center space-x-1.5 transition-all"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Open Live Route on Google Maps</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Map Canvas Container */}
      <div className="relative w-full h-[450px] sm:h-[520px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl">
        <div ref={mapContainerRef} className="w-full h-full z-10" />

        {/* Floating Route Summary Card */}
        <div className="absolute bottom-4 left-4 right-4 sm:right-auto z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 p-4 rounded-2xl shadow-xl max-w-md">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
              <Compass className="w-5 h-5 animate-spin" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Route: {plan.startLocation} → {plan.destinationCity || plan.destinationState}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Mode: {plan.localTransportOptions?.recommendation || "Mixed Local Transit & Cabs"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
