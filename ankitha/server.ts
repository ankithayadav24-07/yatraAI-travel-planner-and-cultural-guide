import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini client on server
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", hasApiKey: !!apiKey });
});

// API endpoint to generate comprehensive AI Trip
app.post("/api/generate-trip", async (req, res) => {
  try {
    const {
      startLocation,
      destinationState,
      cityTown,
      budget,
      durationDays,
      travelType,
      vibes,
      transportPreference,
      language = "English",
    } = req.body;

    if (!destinationState) {
      return res.status(400).json({ error: "Destination State is required." });
    }

    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured on server.",
      });
    }

    const prompt = `You are YatraAI, India's premier AI Travel Expert & Culture Guide.
Generate a rich, highly authentic, practical, and comprehensive travel itinerary and culture guide for a trip in India with the following details:
- Starting Location: ${startLocation || "Major Metro (Delhi/Mumbai)"}
- Destination State: ${destinationState}
- City/Town/Village: ${cityTown || "Top highlight destinations in " + destinationState}
- Budget per person: ${budget}
- Trip Duration: ${durationDays} Days
- Travel Type: ${travelType}
- Preferred Travel Vibes: ${Array.isArray(vibes) ? vibes.join(", ") : vibes}
- Preferred Transportation: ${transportPreference}
- Output Language: ${language}

Provide a full JSON object strictly following this structure:
{
  "tripTitle": "A catchy luxury/experiential title for the trip",
  "summary": "Detailed 3-4 sentence inspiring overview highlighting why this itinerary is tailored for this budget and travel type.",
  "startLocation": "${startLocation || "Starting Point"}",
  "destinationState": "${destinationState}",
  "destinationCity": "Main city or town name",
  "coordinates": {
    "lat": 26.9124,
    "lng": 75.7873
  },
  "bestTimeToVisit": {
    "months": "e.g. October to March",
    "peakSeason": "e.g. November - January",
    "reason": "Why these months are ideal."
  },
  "weatherForecast": {
    "averageTemp": "22°C - 30°C",
    "rainProbability": "10%",
    "humidity": "45%",
    "recommendation": "Pleasant sunny weather, comfortable for outdoor sightseeing.",
    "conditionIcon": "sun"
  },
  "attractions": [
    {
      "id": "attr-1",
      "name": "Attraction Name",
      "category": "Heritage/Nature/Spiritual/etc",
      "rating": 4.8,
      "openingHours": "9:00 AM - 6:00 PM",
      "entryFee": "₹50 for Indians, ₹500 for Foreigners",
      "description": "Engaging description with historical and architectural significance.",
      "imageUrl": "https://images.unsplash.com/photo-1599661046289-e31897793e14?auto=format&fit=crop&w=800&q=80",
      "location": { "lat": 26.9239, "lng": 75.8267 }
    }
  ],
  "hiddenGems": [
    {
      "name": "Hidden Gem Spot Name",
      "location": "Sub-locality/Village",
      "whySpecial": "Why tourists miss it and why it is a must-visit secret spot.",
      "bestTimeOfDay": "Early Morning / Sunset"
    }
  ],
  "culturalInfo": {
    "traditions": ["Traditional craft or dance form"],
    "festivals": ["Key festival and when it occurs"],
    "languagesSpoken": ["Main regional language", "Hindi", "English"],
    "traditionalDress": "Description of local dress",
    "customsAndEtiquette": ["Dos and don'ts when visiting places"],
    "culturalDos": ["Do take off shoes before entering temples", "Do try local greetings"],
    "culturalDonts": ["Don't touch sacred objects without permission"]
  },
  "localDelicacies": [
    {
      "name": "Dish Name",
      "type": "Vegetarian or Non-Vegetarian",
      "priceRange": "₹150 - ₹300",
      "description": "Flavors, key spices, and story behind the dish",
      "recommendedRestaurants": ["Famous Eatery 1", "Historic Restaurant 2"]
    }
  ],
  "hotels": [
    {
      "id": "hotel-1",
      "name": "Hotel/Resort/Homestay Name",
      "category": "Budget / Luxury / Homestay / Resort",
      "pricePerNight": "₹2,500/night",
      "rating": 4.7,
      "distanceFromAttractions": "1.5 km from city center",
      "amenities": ["Free WiFi", "Breakfast", "AC", "Pool"],
      "location": { "lat": 26.9150, "lng": 75.8100 }
    }
  ],
  "dailyItinerary": [
    {
      "day": 1,
      "title": "Day 1 Title",
      "morning": {
        "time": "08:00 AM - 12:00 PM",
        "breakfast": "Local breakfast recommendation",
        "placesToVisit": ["Place 1"],
        "activities": "Morning sight seeing activity",
        "travelRoute": "Travel route notes"
      },
      "afternoon": {
        "time": "12:00 PM - 04:00 PM",
        "lunch": "Lunch spot and food tip",
        "nearbyAttractions": ["Place 2"],
        "shopping": "Local bazaar or craft market"
      },
      "evening": {
        "time": "04:00 PM - 08:00 PM",
        "sunsetPoint": "Famous viewpoint or ghat",
        "events": "Cultural show / Aarti / Street walk",
        "streetFood": "Must-try street food item"
      },
      "night": {
        "time": "08:00 PM onwards",
        "dinner": "Dinner spot recommendation",
        "hotelCheckin": "Hotel rest / Night vibe notes",
        "restRecommendations": "Rest & hydration tips"
      }
    }
  ],
  "budgetBreakdown": {
    "accommodation": "₹X,XXX",
    "foodAndDining": "₹X,XXX",
    "entryTickets": "₹X,XXX",
    "localTransport": "₹X,XXX",
    "shoppingAndSouvenirs": "₹X,XXX",
    "emergencyFund": "₹X,XXX",
    "totalCostPerPerson": "₹X,XXX",
    "savingsTips": ["Tip 1 to save money", "Tip 2"]
  },
  "localTransportOptions": {
    "available": ["Auto Rickshaw", "State Buses", "Private Cabs", "Metro / Local Trains", "Rental Scooters"],
    "recommendation": "Best mode of transport for this specific trip",
    "parkingAndFuel": "Availability of parking lots, petrol pumps, and EV charging stations.",
    "evStationsCount": "15+ EV Fast Chargers available in town"
  },
  "aiInsights": {
    "bestPhotoSpots": ["Spot A for sunrise", "Spot B for architecture"],
    "leastCrowdedTimes": "7:30 AM - 9:30 AM",
    "familyTips": "Stroller access, kid-friendly spots",
    "soloTips": "Safe hostels, group tours",
    "safetyScore": 92
  },
  "emergencyInfo": {
    "hospitals": ["City General Hospital - +91 1800-XXX-XXXX"],
    "policeStations": ["Central Police Station - 100 / +91 XXXX"],
    "touristHelpline": "1363 (24x7 Multi-lingual Tourist Info)",
    "nationalEmergency": "112"
  },
  "packingChecklist": [
    "Cotton clothes / light woolens",
    "Comfortable walking shoes",
    "Sunscreen & sunglasses",
    "Reusable water bottle",
    "Power bank & camera"
  ],
  "preDepartureChecklist": [
    "Confirm hotel reservations",
    "Keep physical cash (₹500/₹100 notes for small vendors)",
    "Download offline maps",
    "Charge power banks & devices"
  ]
}

Ensure all data is realistic, vibrant, culturally accurate for ${destinationState}, and accurately mapped to the specified duration (${durationDays} days).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No text returned from Gemini API");
    }

    const tripData = JSON.parse(text);
    return res.json(tripData);
  } catch (error: any) {
    console.error("Error generating trip:", error);
    res.status(500).json({
      error: "Failed to generate AI trip plan.",
      details: error?.message || "Unknown error",
    });
  }
});

// Chatbot Endpoint for AI Travel Assistant
app.post("/api/chat", async (req, res) => {
  try {
    const { message, tripContext, history = [], language = "English" } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    if (!ai) {
      return res.status(500).json({ error: "GEMINI_API_KEY is not configured on server." });
    }

    const systemInstruction = `You are "Yatra Companion", an expert AI Travel Assistant specialized in Indian Tourism, Culture, Safety, Food, Transport, and Local Customary Etiquette.
You provide helpful, friendly, culturally respectful, and precise advice for travelers exploring India.
Language context: Respond in ${language}.
Current User Trip Context: ${tripContext ? JSON.stringify(tripContext) : "Exploring general India travel"}.
Keep responses concise, informative, well-structured with bullet points when listing places or tips, and warm.`;

    const contents = [
      ...history.map((h: any) => ({
        role: h.role === "user" ? "user" : "model",
        parts: [{ text: h.text }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Error in chat endpoint:", error);
    res.status(500).json({ error: "Failed to generate chat response." });
  }
});

// AI Budget Optimizer Endpoint
app.post("/api/optimize-budget", async (req, res) => {
  try {
    const { totalBudget, durationDays, priority, destinationState } = req.body;
    if (!ai) {
      return res.status(500).json({ error: "Gemini API key missing." });
    }

    const prompt = `Optimize travel budget distribution for a ${durationDays}-day trip to ${destinationState} with total budget of ${totalBudget}.
Priority focus: ${priority} (e.g. Foodie, Luxury Stays, Budget Backpacker, Sightseeing Heavy, Shopping Enthusiast).

Return a JSON with:
{
  "optimizedAccommodation": "₹X",
  "optimizedFood": "₹X",
  "optimizedTransport": "₹X",
  "optimizedActivities": "₹X",
  "optimizedShopping": "₹X",
  "optimizedEmergency": "₹X",
  "optimizationAdvice": ["Tip 1", "Tip 2", "Tip 3"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    res.json(JSON.parse(response.text || "{}"));
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Serve Vite in development / static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
