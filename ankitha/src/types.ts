export type LanguageCode =
  | "English"
  | "Hindi"
  | "Kannada"
  | "Tamil"
  | "Telugu"
  | "Malayalam"
  | "Marathi"
  | "Bengali"
  | "Gujarati"
  | "Punjabi";

export type TravelType =
  | "Solo"
  | "Couple"
  | "Family"
  | "Friends"
  | "Senior Citizens"
  | "Students"
  | "Business"
  | "Honeymoon";

export type TravelVibe =
  | "Nature"
  | "Beaches"
  | "Mountains"
  | "Adventure"
  | "Wildlife"
  | "Heritage"
  | "Spiritual"
  | "Road Trip"
  | "Trekking"
  | "Photography"
  | "Luxury"
  | "Budget"
  | "Food"
  | "Shopping"
  | "Festivals"
  | "Culture"
  | "Hidden Gems"
  | "Camping"
  | "Waterfalls"
  | "Desert";

export type TransportPreference =
  | "Flight"
  | "Train"
  | "Bus"
  | "Car"
  | "Bike"
  | "Own Vehicle"
  | "Mixed";

export interface TripRequest {
  startLocation: string;
  destinationState: string;
  cityTown?: string;
  budget: string;
  durationDays: number;
  travelType: TravelType;
  vibes: TravelVibe[];
  transportPreference: TransportPreference;
  language: LanguageCode;
}

export interface LocationCoord {
  lat: number;
  lng: number;
}

export interface Attraction {
  id: string;
  name: string;
  category: string;
  rating: number;
  openingHours: string;
  entryFee: string;
  description: string;
  imageUrl: string;
  location: LocationCoord;
}

export interface HiddenGem {
  name: string;
  location: string;
  whySpecial: string;
  bestTimeOfDay: string;
}

export interface CulturalInfo {
  traditions: string[];
  festivals: string[];
  languagesSpoken: string[];
  traditionalDress: string;
  customsAndEtiquette: string[];
  culturalDos: string[];
  culturalDonts: string[];
}

export interface LocalDelicacy {
  name: string;
  type: "Vegetarian" | "Non-Vegetarian" | "Both" | string;
  priceRange: string;
  description: string;
  recommendedRestaurants: string[];
  imageUrl?: string;
}

export interface Hotel {
  id: string;
  name: string;
  category: "Budget" | "Luxury" | "Homestay" | "Resort" | string;
  pricePerNight: string;
  rating: number;
  distanceFromAttractions: string;
  amenities: string[];
  location: LocationCoord;
}

export interface DaySegmentMorning {
  time: string;
  breakfast: string;
  placesToVisit: string[];
  activities: string;
  travelRoute: string;
}

export interface DaySegmentAfternoon {
  time: string;
  lunch: string;
  nearbyAttractions: string[];
  shopping: string;
}

export interface DaySegmentEvening {
  time: string;
  sunsetPoint: string;
  events: string;
  streetFood: string;
}

export interface DaySegmentNight {
  time: string;
  dinner: string;
  hotelCheckin: string;
  restRecommendations: string;
}

export interface DailyItinerary {
  day: number;
  title: string;
  morning: DaySegmentMorning;
  afternoon: DaySegmentAfternoon;
  evening: DaySegmentEvening;
  night: DaySegmentNight;
}

export interface BudgetBreakdown {
  accommodation: string;
  foodAndDining: string;
  entryTickets: string;
  localTransport: string;
  shoppingAndSouvenirs: string;
  emergencyFund: string;
  totalCostPerPerson: string;
  savingsTips: string[];
}

export interface LocalTransportOptions {
  available: string[];
  recommendation: string;
  parkingAndFuel: string;
  evStationsCount: string;
}

export interface AIInsights {
  bestPhotoSpots: string[];
  leastCrowdedTimes: string;
  familyTips: string;
  soloTips: string;
  safetyScore: number;
}

export interface EmergencyInfo {
  hospitals: string[];
  policeStations: string[];
  touristHelpline: string;
  nationalEmergency: string;
}

export interface BestTimeToVisit {
  months: string;
  peakSeason: string;
  reason: string;
}

export interface WeatherForecast {
  averageTemp: string;
  rainProbability: string;
  humidity: string;
  recommendation: string;
  conditionIcon: "sun" | "cloud" | "rain" | "snow" | "wind" | string;
}

export interface TripPlan {
  id?: string;
  tripTitle: string;
  summary: string;
  startLocation: string;
  destinationState: string;
  destinationCity: string;
  coordinates: LocationCoord;
  bestTimeToVisit: BestTimeToVisit;
  weatherForecast: WeatherForecast;
  attractions: Attraction[];
  hiddenGems: HiddenGem[];
  culturalInfo: CulturalInfo;
  localDelicacies: LocalDelicacy[];
  hotels: Hotel[];
  dailyItinerary: DailyItinerary[];
  budgetBreakdown: BudgetBreakdown;
  localTransportOptions: LocalTransportOptions;
  aiInsights: AIInsights;
  emergencyInfo: EmergencyInfo;
  packingChecklist: string[];
  preDepartureChecklist: string[];
  createdAt?: string;
}

export interface SavedTrip {
  id: string;
  savedAt: string;
  plan: TripPlan;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}
