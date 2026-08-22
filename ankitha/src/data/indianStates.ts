import { TripPlan } from "../types";

export interface StateInfo {
  name: string;
  type: "State" | "Union Territory";
  capital: string;
  popularCities: string[];
  lat: number;
  lng: number;
  tagline: string;
  heroImage: string;
}

export const ALL_INDIAN_STATES: StateInfo[] = [
  // 28 States
  {
    name: "Andhra Pradesh",
    type: "State",
    capital: "Amaravati",
    popularCities: ["Visakhapatnam", "Tirupati", "Vijayawada", "Kurnool", "Araku Valley"],
    lat: 15.9129,
    lng: 79.74,
    tagline: "The Sunrise State & Spiritual Capital",
    heroImage: "https://images.unsplash.com/photo-1627894483216-2138af692e32?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Arunachal Pradesh",
    type: "State",
    capital: "Itanagar",
    popularCities: ["Tawang", "Ziro", "Itanagar", "Bomdila", "Pasighat"],
    lat: 28.218,
    lng: 94.7278,
    tagline: "Land of the Dawn-Lit Mountains",
    heroImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Assam",
    type: "State",
    capital: "Dispur",
    popularCities: ["Guwahati", "Kaziranga", "Jorhat", "Silchar", "Tezpur", "Majuli"],
    lat: 26.2006,
    lng: 92.9376,
    tagline: "Awesome Assam - Land of Tea & One-Horned Rhinos",
    heroImage: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Bihar",
    type: "State",
    capital: "Patna",
    popularCities: ["Patna", "Gaya", "Nalanda", "Rajgir", "Bodhgaya", "Vaishali"],
    lat: 25.0961,
    lng: 85.3131,
    tagline: "Blissful Bihar - Cradle of Buddhism & Jainism",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Chhattisgarh",
    type: "State",
    capital: "Raipur",
    popularCities: ["Raipur", "Jagdalpur", "Bilaspur", "Chitrakote", "Bastar"],
    lat: 21.2787,
    lng: 81.8661,
    tagline: "Full of Surprises - Waterfalls & Tribal Culture",
    heroImage: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Goa",
    type: "State",
    capital: "Panaji",
    popularCities: ["Panaji", "Calangute", "Anjuna", "Margao", "Vasco da Gama", "Palolem"],
    lat: 15.2993,
    lng: 74.124,
    tagline: "A Pearl of the Orient - Sun, Sand & Portuguese Heritage",
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Gujarat",
    type: "State",
    capital: "Gandhinagar",
    popularCities: ["Ahmedabad", "Surat", "Vadodara", "Rann of Kutch", "Gir", "Dwarka", "Somnath"],
    lat: 22.2587,
    lng: 71.1924,
    tagline: "Vibrant Gujarat - White Desert & Asiatic Lions",
    heroImage: "https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Haryana",
    type: "State",
    capital: "Chandigarh",
    popularCities: ["Gurugram", "Faridabad", "Kurukshetra", "Panipat", "Panchkula"],
    lat: 29.0588,
    lng: 76.0856,
    tagline: "Pioneer in Highway Tourism & Ancient Mahabharata History",
    heroImage: "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Himachal Pradesh",
    type: "State",
    capital: "Shimla",
    popularCities: ["Shimla", "Manali", "Dharamshala", "Spiti Valley", "Kasol", "Dalhousie", "Kullu"],
    lat: 31.1048,
    lng: 77.1734,
    tagline: "Land of Gods - Snow Peaks & Pine Valleys",
    heroImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Jharkhand",
    type: "State",
    capital: "Ranchi",
    popularCities: ["Ranchi", "Jamshedpur", "Deoghar", "Dhanbad", "Netarhat"],
    lat: 23.6102,
    lng: 85.2799,
    tagline: "Nature's Hidden Gem - Waterfalls & Sacred Hills",
    heroImage: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Karnataka",
    type: "State",
    capital: "Bengaluru",
    popularCities: ["Bengaluru", "Mysuru", "Hampi", "Coorg", "Gokarna", "Chikmagalur", "Udupi"],
    lat: 15.3173,
    lng: 75.7139,
    tagline: "One State, Many Worlds - Palaces, Ruins & Coffee Hills",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Kerala",
    type: "State",
    capital: "Thiruvananthapuram",
    popularCities: ["Kochi", "Munnar", "Alleppey", "Wayanad", "Varkala", "Kovalam", "Kozhikode"],
    lat: 10.8505,
    lng: 76.2711,
    tagline: "God's Own Country - Backwaters, Ayurveda & Spice Gardens",
    heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Madhya Pradesh",
    type: "State",
    capital: "Bhopal",
    popularCities: ["Indore", "Bhopal", "Gwalior", "Khajuraho", "Ujjain", "Pachmarhi", "Bandhavgarh"],
    lat: 22.9734,
    lng: 78.6569,
    tagline: "The Heart of Incredible India - Tigers & Temples",
    heroImage: "https://images.unsplash.com/photo-1599661046289-e31897793e14?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Maharashtra",
    type: "State",
    capital: "Mumbai",
    popularCities: ["Mumbai", "Pune", "Nashik", "Aurangabad (Chhatrapati Sambhajinagar)", "Mahabaleshwar", "Lonavala", "Nagpur"],
    lat: 19.7515,
    lng: 75.7139,
    tagline: "Unlimited Maharashtra - Forts, Caves & Bustling Metros",
    heroImage: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Manipur",
    type: "State",
    capital: "Imphal",
    popularCities: ["Imphal", "Loktai Lake", "Ukhrul", "Churachandpur"],
    lat: 24.6637,
    lng: 93.9063,
    tagline: "Jewel of India - Floating Islands & Loktak Lake",
    heroImage: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Meghalaya",
    type: "State",
    capital: "Shillong",
    popularCities: ["Shillong", "Cherrapunji (Sohra)", "Dawki", "Mawlynnong", "Jowai"],
    lat: 25.467,
    lng: 91.3662,
    tagline: "Abode of Clouds - Living Root Bridges & Crystal Rivers",
    heroImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Mizoram",
    type: "State",
    capital: "Aizawl",
    popularCities: ["Aizawl", "Lunglei", "Champhai", "Reiek"],
    lat: 23.1645,
    lng: 92.9376,
    tagline: "Land of Rolling Hills & Warm Hospitality",
    heroImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Nagaland",
    type: "State",
    capital: "Kohima",
    popularCities: ["Kohima", "Dimapur", "Mokokchung", "Mon", "Dzukou Valley"],
    lat: 26.1584,
    lng: 94.5624,
    tagline: "Land of Festivals - Hornbill & Tribal Heritage",
    heroImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Odisha",
    type: "State",
    capital: "Bhubaneswar",
    popularCities: ["Puri", "Bhubaneswar", "Cuttack", "Konark", "Chilika Lake", "Gopalpur"],
    lat: 20.9517,
    lng: 85.0985,
    tagline: "India's Best Kept Secret - Sun Temple & Pristine Beaches",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Punjab",
    type: "State",
    capital: "Chandigarh",
    popularCities: ["Amritsar", "Ludhiana", "Jalandhar", "Patiala", "Pathankot"],
    lat: 31.1471,
    lng: 75.3412,
    tagline: "Land of Five Rivers - Golden Temple & Rich Heritage",
    heroImage: "https://images.unsplash.com/photo-1588096344316-f7093425316d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Rajasthan",
    type: "State",
    capital: "Jaipur",
    popularCities: ["Jaipur", "Udaipur", "Jodhpur", "Jaisalmer", "Pushkar", "Bikaner", "Mount Abu"],
    lat: 27.0238,
    lng: 74.2179,
    tagline: "The Land of Kings - Forts, Palaces & Golden Dunes",
    heroImage: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sikkim",
    type: "State",
    capital: "Gangtok",
    popularCities: ["Gangtok", "Pelling", "Lachen", "Lachung", "Namchi", "Yuksom"],
    lat: 27.533,
    lng: 88.5122,
    tagline: "Small but Beautiful - Kangchenjunga Peak & Organic Valleys",
    heroImage: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Tamil Nadu",
    type: "State",
    capital: "Chennai",
    popularCities: ["Chennai", "Madurai", "Ooty", "Kodaikanal", "Rameswaram", "Kanyakumari", "Thanjavur"],
    lat: 11.1271,
    lng: 78.6569,
    tagline: "Enchanting Tamil Nadu - Dravidian Temples & Hill Stations",
    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Telangana",
    type: "State",
    capital: "Hyderabad",
    popularCities: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar"],
    lat: 18.1124,
    lng: 79.0193,
    tagline: "It All Happens Here - Charminar & Tech Capital",
    heroImage: "https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Tripura",
    type: "State",
    capital: "Agartala",
    popularCities: ["Agartala", "Udaipur", "Unakoti", "Dharmanagar"],
    lat: 23.9408,
    lng: 91.9882,
    tagline: "Palaces in the Hills & Rock Sculptures",
    heroImage: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Uttar Pradesh",
    type: "State",
    capital: "Lucknow",
    popularCities: ["Agra", "Varanasi", "Lucknow", "Ayodhya", "Mathura", "Prayagraj", "Noida"],
    lat: 26.8467,
    lng: 80.9462,
    tagline: "Amazing Heritage - Taj Mahal & Sacred Ganges Ghats",
    heroImage: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Uttarakhand",
    type: "State",
    capital: "Dehradun",
    popularCities: ["Rishikesh", "Haridwar", "Nainital", "Mussoorie", "Kedarnath", "Badrinath", "Auli"],
    lat: 30.0668,
    lng: 79.0193,
    tagline: "Simply Heaven - Yoga Capital & Himalayan Char Dham",
    heroImage: "https://images.unsplash.com/photo-1600100397608-f010e423b971?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "West Bengal",
    type: "State",
    capital: "Kolkata",
    popularCities: ["Kolkata", "Darjeeling", "Siliguri", "Digha", "Sundarbans", "Kalimpong"],
    lat: 22.9868,
    lng: 87.855,
    tagline: "Beautiful Bengal - Tea Gardens, Sweet Culture & Royal Bengal Tigers",
    heroImage: "https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=800&q=80",
  },

  // 8 Union Territories
  {
    name: "Andaman and Nicobar Islands",
    type: "Union Territory",
    capital: "Port Blair",
    popularCities: ["Port Blair", "Havelock Island (Swaraj Dweep)", "Neil Island (Shaheed Dweep)"],
    lat: 11.7401,
    lng: 92.6586,
    tagline: "Emerald Isles - Coral Reefs & Pristine White Beaches",
    heroImage: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Chandigarh",
    type: "Union Territory",
    capital: "Chandigarh",
    popularCities: ["Chandigarh"],
    lat: 30.7333,
    lng: 76.7794,
    tagline: "The City Beautiful - Rock Garden & Le Corbusier Architecture",
    heroImage: "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Dadra and Nagar Haveli and Daman and Diu",
    type: "Union Territory",
    capital: "Daman",
    popularCities: ["Daman", "Diu", "Silvassa"],
    lat: 20.3974,
    lng: 72.8328,
    tagline: "Portuguese Coastal Charm & Serene Beaches",
    heroImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Delhi",
    type: "Union Territory",
    capital: "New Delhi",
    popularCities: ["New Delhi", "Old Delhi", "Connaught Place", "South Delhi"],
    lat: 28.6139,
    lng: 77.209,
    tagline: "Capital City - Centuries of Empire, Monuments & Street Food",
    heroImage: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Jammu and Kashmir",
    type: "Union Territory",
    capital: "Srinagar (Summer), Jammu (Winter)",
    popularCities: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg", "Jammu", "Katari (Vaishno Devi)"],
    lat: 33.7782,
    lng: 76.5762,
    tagline: "Paradise on Earth - Dal Lake Houseboats & Snow Slopes",
    heroImage: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Ladakh",
    type: "Union Territory",
    capital: "Leh",
    popularCities: ["Leh", "Nubra Valley", "Pangong Lake", "Kargil", "Zanskar Valley"],
    lat: 34.1526,
    lng: 77.5771,
    tagline: "Land of High Passes - Cold Deserts & Turquoise Lakes",
    heroImage: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Lakshadweep",
    type: "Union Territory",
    capital: "Kavaratti",
    popularCities: ["Agatti Island", "Kavaratti", "Bangaram Island", "Minicoy"],
    lat: 10.5667,
    lng: 72.6417,
    tagline: "Tropical Turquoise Lagoons & Scuba Paradise",
    heroImage: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Puducherry",
    type: "Union Territory",
    capital: "Puducherry",
    popularCities: ["Pondicherry (White Town)", "Auroville", "Karaikal"],
    lat: 11.9416,
    lng: 79.8083,
    tagline: "The French Riviera of the East - French Quarters & Auroville",
    heroImage: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
  },
];

export const PRESET_TRIPS: TripPlan[] = [
  {
    id: "preset-1",
    tripTitle: "Royal Rajasthan Heritage & Golden Sand Dunes",
    summary: "Immerse yourself in centuries of royal splendour, grand hill forts, lake palaces, vibrant bazaars, and sunset camel safaris across Jaipur and Jaisalmer.",
    startLocation: "Delhi",
    destinationState: "Rajasthan",
    destinationCity: "Jaipur & Jaisalmer",
    coordinates: { lat: 26.9124, lng: 75.7873 },
    bestTimeToVisit: {
      months: "October to March",
      peakSeason: "November - February",
      reason: "Cool pleasant temperatures perfect for fort exploring and desert camping."
    },
    weatherForecast: {
      averageTemp: "22°C - 28°C",
      rainProbability: "5%",
      humidity: "40%",
      recommendation: "Ideal sunny weather with chilly evenings.",
      conditionIcon: "sun"
    },
    attractions: [
      {
        id: "attr-raj-1",
        name: "Amber Fort & Palace",
        category: "Heritage Fort",
        rating: 4.9,
        openingHours: "08:00 AM - 05:30 PM",
        entryFee: "₹100 (Indians), ₹500 (Foreigners)",
        description: "Majestic hilltop fort built from yellow and pink sandstone featuring Sheesh Mahal (Mirror Palace) overlooking Maota Lake.",
        imageUrl: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
        location: { lat: 26.9855, lng: 75.8513 }
      },
      {
        id: "attr-raj-2",
        name: "Hawa Mahal (Palace of Winds)",
        category: "Architectural Marvel",
        rating: 4.7,
        openingHours: "09:00 AM - 05:00 PM",
        entryFee: "₹50 (Indians), ₹200 (Foreigners)",
        description: "Five-story pink lattice-window palace designed for royal women to observe street festivals secretly.",
        imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897793e14?auto=format&fit=crop&w=800&q=80",
        location: { lat: 26.9239, lng: 75.8267 }
      },
      {
        id: "attr-raj-3",
        name: "Jaisalmer Fort (Sonar Qila)",
        category: "Living Fort",
        rating: 4.8,
        openingHours: "24/7 (Free Walk)",
        entryFee: "Free Entry",
        description: "One of the world's few living forts where thousands of residents, bazaars, and Jain temples still thrive inside golden ramparts.",
        imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897793e14?auto=format&fit=crop&w=800&q=80",
        location: { lat: 26.9124, lng: 70.9126 }
      }
    ],
    hiddenGems: [
      {
        name: "Panna Meena ka Kund Stepwell",
        location: "Amer, Jaipur",
        whySpecial: "8th-century geometric symmetrical stepwell hidden near Amber Fort, ideal for photography away from heavy crowds.",
        bestTimeOfDay: "Early Morning (07:30 AM)"
      },
      {
        name: "Kuldhara Abandoned Village",
        location: "Near Jaisalmer",
        whySpecial: "Mystical 13th-century abandoned Paliwal Brahmin village with fascinating folklore and haunting stone houses.",
        bestTimeOfDay: "Late Afternoon"
      }
    ],
    culturalInfo: {
      traditions: ["Ghoomar folk dance", "Kalbelia snake-charmer dance", "Puppet shows (Kathputli)"],
      festivals: ["Desert Festival Jaisalmer (Feb)", "Teej Festival Jaipur (Aug)", "Pushkar Camel Fair (Nov)"],
      languagesSpoken: ["Rajasthani", "Hindi", "English"],
      traditionalDress: "Women wear vibrant Ghagra Choli with Odhni; Men wear Safa (Turbans) & Angrakha.",
      customsAndEtiquette: ["Greet locals with 'Khamma Ghani' (Warm Rajasthani greeting)", "Remove shoes at temples"],
      culturalDos: ["Try local street food from famous halwais", "Negotiate politely in handicraft bazaars"],
      culturalDonts: ["Don't photograph locals without courteous permission", "Don't touch sacred idols in Jain temples"]
    },
    localDelicacies: [
      {
        name: "Dal Baati Churma",
        type: "Vegetarian",
        priceRange: "₹250 - ₹500",
        description: "Hard wheat balls baked over cow dung cakes, dipped in pure ghee, served with spicy lentil curry and sweet Churma.",
        recommendedRestaurants: ["LMB (Laxmi Misthan Bhandar), Jaipur", "Rawat Misthan Bhandar"]
      },
      {
        name: "Laal Maas",
        type: "Non-Vegetarian",
        priceRange: "₹450 - ₹800",
        description: "Fiery mutton curry slow-cooked with garlic, yogurt, and authentic Mathania red chillies.",
        recommendedRestaurants: ["1135 AD, Amer Fort", "Handi Restaurant, Jaipur"]
      },
      {
        name: "Ghevar & Pyaz Kachori",
        type: "Vegetarian",
        priceRange: "₹50 - ₹150",
        description: "Honeycomb disc sweet soaked in sugar syrup, paired with crisp onion-stuffed fried pastry.",
        recommendedRestaurants: ["Rawat Sweets, Station Road, Jaipur"]
      }
    ],
    hotels: [
      {
        id: "h-raj-1",
        name: "Shahpura House Heritage Hotel",
        category: "Heritage Boutique",
        pricePerNight: "₹4,500/night",
        rating: 4.8,
        distanceFromAttractions: "2.5 km from City Palace",
        amenities: ["Rooftop Pool", "Free Breakfast", "Rajasthani Folk Show", "Free WiFi"],
        location: { lat: 26.9200, lng: 75.7900 }
      },
      {
        id: "h-raj-2",
        name: "Suryagarh Jaisalmer Resort",
        category: "Luxury",
        pricePerNight: "₹14,000/night",
        rating: 4.9,
        distanceFromAttractions: "12 km from Jaisalmer Fort",
        amenities: ["Desert Spa", "Camel Safaris", "Fine Dining", "Courtyard Concerts"],
        location: { lat: 26.9000, lng: 70.8500 }
      }
    ],
    dailyItinerary: [
      {
        day: 1,
        title: "Jaipur - Pink City Heritage & Palaces",
        morning: {
          time: "08:30 AM - 12:30 PM",
          breakfast: "Fresh Pyaaz Kachori & Masala Chai at Rawat",
          placesToVisit: ["Amber Fort", "Sheesh Mahal"],
          activities: "Guided heritage walking tour & elephant/car ride to Amber Fort hilltop.",
          travelRoute: "C-Scheme to Amer Road via Jal Mahal view point"
        },
        afternoon: {
          time: "01:00 PM - 04:30 PM",
          lunch: "Traditional Thali at Laxmi Misthan Bhandar",
          nearbyAttractions: ["City Palace Jaipur", "Jantar Mantar (UNESCO Observatory)"],
          shopping: "Bapu Bazaar & Johari Bazaar for blue pottery and Bandhani sarees"
        },
        evening: {
          time: "05:00 PM - 08:00 PM",
          sunsetPoint: "Nahargarh Fort Watchtower overlooking Pink City skyline",
          events: "Sunset illumination view with cold beverage at Padao rooftop cafe",
          streetFood: "Golgappas and Kulfi at Raja Park"
        },
        night: {
          time: "08:30 PM onwards",
          dinner: "Royal dining experience at 1135 AD Amber",
          hotelCheckin: "Check in at Shahpura House Heritage Hotel",
          restRecommendations: "Relax in courtyard with puppet performance"
        }
      },
      {
        day: 2,
        title: "Jaisalmer - Golden Fort & Desert Night Stars",
        morning: {
          time: "08:00 AM - 12:00 PM",
          breakfast: "Makhaniya Lassi & Mirchi Bada in Jaisalmer Fort alleyways",
          placesToVisit: ["Jaisalmer Living Fort", "Patwon Ki Haveli"],
          activities: "Explore yellow sandstone carved havelis and Jain temples inside fort.",
          travelRoute: "Jaipur to Jaisalmer express highway / overnight train"
        },
        afternoon: {
          time: "12:30 PM - 03:30 PM",
          lunch: "Ker Sangri & Bajra Roti at Trio Restaurant",
          nearbyAttractions: ["Gadisar Lake"],
          shopping: "Embroidery leather bags and camel bone handicrafts"
        },
        evening: {
          time: "04:30 PM - 08:30 PM",
          sunsetPoint: "Sam Sand Dunes",
          events: "Sunset Camel Safari, Jeep Dune Bashing & Kalbelia Folk Dance performance around campfire",
          streetFood: "Hot Rajasthani Malpua under desert stars"
        },
        night: {
          time: "09:00 PM onwards",
          dinner: "Campfire Barbecue & Buffet in luxury desert tented camp",
          hotelCheckin: "Overnight luxury tent stay at Desert Camp Jaisalmer",
          restRecommendations: "Stargazing over dark desert skies"
        }
      }
    ],
    budgetBreakdown: {
      accommodation: "₹9,000",
      foodAndDining: "₹3,500",
      entryTickets: "₹1,200",
      localTransport: "₹4,000",
      shoppingAndSouvenirs: "₹2,000",
      emergencyFund: "₹1,500",
      totalCostPerPerson: "₹21,200",
      savingsTips: [
        "Buy the Jaipur Composite Ticket covering 8 monuments for big discounts.",
        "Use auto-rickshaws with agreed fares or Ola/Uber cabs inside Jaipur."
      ]
    },
    localTransportOptions: {
      available: ["Jaipur Metro", "Auto Rickshaw", "Tourist Private Cabs", "Desert Jeeps", "State Bus"],
      recommendation: "Private Cabs for intercity & Sam Dunes; Metro/Auto for Jaipur City Markets.",
      parkingAndFuel: "Ample parking at Amber Fort & Nahargarh. IndianOil petrol pumps every 10km.",
      evStationsCount: "28+ EV Chargers in Jaipur & 6 in Jaisalmer"
    },
    aiInsights: {
      bestPhotoSpots: ["Hawa Mahal facing cafe across street", "Panna Meena stepwell", "Sam Sand Dunes sunset"],
      leastCrowdedTimes: "08:00 AM at Amber Fort before tour buses arrive",
      familyTips: "Spacious family suites in heritage havelis; gentle camel walks for kids.",
      soloTips: "Zostel Jaipur & Jaisalmer offer amazing rooftop social vibe & group tours.",
      safetyScore: 94
    },
    emergencyInfo: {
      hospitals: ["SMS Hospital Jaipur - +91 141-2560291", "Jaisalmer District Hospital"],
      policeStations: ["Tourist Police Station Jaipur - 100", "Jaisalmer Fort Kotwali"],
      touristHelpline: "1363 (24x7 Multi-lingual Govt Helpline)",
      nationalEmergency: "112"
    },
    packingChecklist: [
      "Light cotton shirts for day, warm jacket for chilly desert night",
      "Sunglasses & wide-brim hat",
      "Comfortable walking shoes with grip",
      "Sunscreen SPF 50 & lip balm",
      "Physical cash for small bazaar vendors"
    ],
    preDepartureChecklist: [
      "Confirm Rajasthan Tourism (RTDC) desert safari booking",
      "Keep digital copy of Government Photo ID",
      "Charge camera & extra power bank for desert camp night"
    ]
  },
  {
    id: "preset-2",
    tripTitle: "Kerala Backwaters, Misty Spice Hills & Ayurvedic Wellness",
    summary: "Sail through tranquil palm-fringed backwaters on a luxury houseboat, sip fresh Ceylon cardamom tea in Munnar, and rejuvenate with authentic Kerala Ayurveda.",
    startLocation: "Bengaluru",
    destinationState: "Kerala",
    destinationCity: "Alleppey & Munnar & Kochi",
    coordinates: { lat: 9.4981, lng: 76.3388 },
    bestTimeToVisit: {
      months: "September to March",
      peakSeason: "November - February",
      reason: "Pleasant tropical weather, lush green waterfalls, ideal houseboat cruising conditions."
    },
    weatherForecast: {
      averageTemp: "24°C - 31°C",
      rainProbability: "15%",
      humidity: "75%",
      recommendation: "Tropical breeze with clear blue skies.",
      conditionIcon: "sun"
    },
    attractions: [
      {
        id: "attr-ker-1",
        name: "Alleppey Backwater Houseboat Cruise",
        category: "Backwater Experience",
        rating: 4.9,
        openingHours: "Day Cruise / Overnight Houseboat",
        entryFee: "Included in Houseboat Stay",
        description: "Glide past lotus lakes, paddy fields, village churches, and coconut lagoons on traditional wooden Kettuvallam.",
        imageUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
        location: { lat: 9.4981, lng: 76.3388 }
      },
      {
        id: "attr-ker-2",
        name: "Munnar Tea Gardens & Lockhart Estate",
        category: "Nature & Hills",
        rating: 4.8,
        openingHours: "09:00 AM - 05:00 PM",
        entryFee: "₹100 for Tea Factory Tour",
        description: "Endless rolling emerald tea plantations carpeted across Western Ghats mist with fresh tea tasting.",
        imageUrl: "https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?auto=format&fit=crop&w=800&q=80",
        location: { lat: 10.0889, lng: 77.0595 }
      },
      {
        id: "attr-ker-3",
        name: "Fort Kochi Chinese Fishing Nets & Heritage Stroll",
        category: "Heritage & Beach",
        rating: 4.7,
        openingHours: "Open 24/7",
        entryFee: "Free Walk",
        description: "Historic colonial seaside town featuring 14th-century cantilevered Chinese fishing nets, Dutch palaces, and Jew Town antique shops.",
        imageUrl: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80",
        location: { lat: 9.9656, lng: 76.2421 }
      }
    ],
    hiddenGems: [
      {
        name: "Marari Quiet White Sand Beach",
        location: "Mararikulam, near Alleppey",
        whySpecial: "Pristine fishing village beach with soft white sand, calm water, and zero commercial noise.",
        bestTimeOfDay: "Sunset (05:30 PM)"
      },
      {
        name: "Kolukkumalai Tea Estate",
        location: "Munnar border",
        whySpecial: "The world's highest elevated tea plantation accessible by 4x4 Jeep with surreal sunrise above cloud beds.",
        bestTimeOfDay: "Dawn (05:00 AM)"
      }
    ],
    culturalInfo: {
      traditions: ["Kathakali classical dance drama", "Kalaripayattu martial art", "Theyyam ritual performance"],
      festivals: ["Onam Grand Harvest Festival (Aug-Sept)", "Thrissur Pooram Elephant Pageant (April)"],
      languagesSpoken: ["Malayalam", "English", "Hindi"],
      traditionalDress: "Women wear Kasavu Saree (White with gold border); Men wear Mundu / Veshti.",
      customsAndEtiquette: ["Sadya meals are traditionally served on fresh banana leaves with right hand only"],
      culturalDos: ["Try authentic Ayurvedic Abhyanga massage at certified centers", "Respect local fishing communities"],
      culturalDonts: ["Don't litter in backwater canals", "Don't step on banana leaf food mats"]
    },
    localDelicacies: [
      {
        name: "Kerala Sadhya",
        type: "Vegetarian",
        priceRange: "₹300 - ₹600",
        description: "26+ traditional dishes served on banana leaf including Avial, Thoran, Payasam, and Red Matta Rice.",
        recommendedRestaurants: ["Grand Pavilion, Kochi", "Mothers Veg Plaza, Trivandrum"]
      },
      {
        name: "Karimeen Pollichathu",
        type: "Non-Vegetarian",
        priceRange: "₹450 - ₹800",
        description: "Pearlspot backwater fish marinated in spicy coconut gravy, wrapped in banana leaf and pan roasted.",
        recommendedRestaurants: ["Karimpumkala Restaurant, Kottayam", "Casino Hotel Kochi"]
      },
      {
        name: "Appam with Ishtu (Stew)",
        type: "Vegetarian",
        priceRange: "₹150 - ₹300",
        description: "Lacy fluffy rice pancakes served with aromatic coconut milk vegetable or chicken stew.",
        recommendedRestaurants: ["Kashi Art Cafe, Fort Kochi"]
      }
    ],
    hotels: [
      {
        id: "h-ker-1",
        name: "Spice Routes Luxury Houseboat",
        category: "Houseboat Resort",
        pricePerNight: "₹11,000/night",
        rating: 4.9,
        distanceFromAttractions: "On Alleppey Lake Waters",
        amenities: ["AC Bedrooms", "Private Chef", "Sadhya Meal", "Sun Deck"],
        location: { lat: 9.4981, lng: 76.3388 }
      },
      {
        id: "h-ker-2",
        name: "Blanket Hotel & Spa Munnar",
        category: "Luxury Waterfall Resort",
        pricePerNight: "₹8,500/night",
        rating: 4.8,
        distanceFromAttractions: "Facing Attukad Waterfall",
        amenities: ["Ayurveda Center", "Infinity Pool", "Tea Garden Walks"],
        location: { lat: 10.0500, lng: 77.0400 }
      }
    ],
    dailyItinerary: [
      {
        day: 1,
        title: "Kochi Heritage & Kathakali Night",
        morning: {
          time: "09:00 AM - 01:00 PM",
          breakfast: "Puttu & Kadala Curry at Fort Kochi street cafe",
          placesToVisit: ["Fort Kochi Beach", "St. Francis Church", "Jew Town Synagogue"],
          activities: "Heritage walk admiring Portuguese & Dutch architecture.",
          travelRoute: "Cochin International Airport to Fort Kochi via Volvo AC Bus"
        },
        afternoon: {
          time: "01:30 PM - 04:30 PM",
          lunch: "Karimeen Pollichathu & Appam at seaside restaurant",
          nearbyAttractions: ["Mattancherry Palace (Dutch Palace)"],
          shopping: "Antique spices, Kerala brass oil lamps, and handloom cottons in Jew Town"
        },
        evening: {
          time: "05:00 PM - 08:00 PM",
          sunsetPoint: "Fort Kochi Promenade facing Chinese Fishing Nets",
          events: "Live Kathakali green room makeup demonstation and facial expression show at Kerala Kathakali Centre",
          streetFood: "Freshly fried banana chips and tender coconut water"
        },
        night: {
          time: "08:30 PM onwards",
          dinner: "Seafood barbecue at Kashi Art Cafe",
          hotelCheckin: "Check in at Fort Kochi Heritage Hotel",
          restRecommendations: "Enjoy fresh sea breeze"
        }
      }
    ],
    budgetBreakdown: {
      accommodation: "₹12,000",
      foodAndDining: "₹4,000",
      entryTickets: "₹800",
      localTransport: "₹3,500",
      shoppingAndSouvenirs: "₹2,500",
      emergencyFund: "₹1,500",
      totalCostPerPerson: "₹24,300",
      savingsTips: [
        "Book day cruise canoes instead of full overnight houseboats for 60% savings.",
        "Use KSRTC SWIFT AC buses for Munnar mountain transit."
      ]
    },
    localTransportOptions: {
      available: ["Water Metro Kochi", "KSRTC Buses", "Private Cabs", "Auto Rickshaw", "Shikara Boats"],
      recommendation: "Water Metro in Kochi; Private Cabs for Munnar winding hills.",
      parkingAndFuel: "Ample parking in Fort Kochi & Munnar tea factories.",
      evStationsCount: "32+ EV Stations across Ernakulam & Alleppey"
    },
    aiInsights: {
      bestPhotoSpots: ["Chinese Fishing Nets at golden hour", "Tea plantations in Lockhart Munnar", "Marari beach palms"],
      leastCrowdedTimes: "06:30 AM morning canoe ride in backwaters",
      familyTips: "Houseboats have safety railings & life jackets; kids love coconut harvesting demos.",
      soloTips: "Fort Kochi is super safe with vibrant backpacker hostels like Hosteller Kochi.",
      safetyScore: 96
    },
    emergencyInfo: {
      hospitals: ["Aster Medcity Kochi - +91 484-6699999", "General Hospital Ernakulam"],
      policeStations: ["Fort Kochi Police Station - 100", "Coastal Police Station Alleppey"],
      touristHelpline: "1363 / +91 471-2321132",
      nationalEmergency: "112"
    },
    packingChecklist: [
      "Breathable linen & cotton clothes",
      "Insect repellent cream",
      "Monsoon rain poncho / light umbrella",
      "Flip flops for water & comfortable sneakers for Munnar trek",
      "Waterproof phone pouch for boat ride"
    ],
    preDepartureChecklist: [
      "Confirm houseboat check-in time (usually 12:00 PM)",
      "Book Kathakali show tickets 1 day prior",
      "Keep cash for local boat rowers tip"
    ]
  }
];
