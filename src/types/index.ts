// Core types for the Jharkhand Tourism App

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  language: 'en' | 'hi' | 'sat';
  budget: 'low' | 'medium' | 'high';
  interests: string[];
  accessibility: string[];
}

export interface Destination {
  id: string;
  name: string;
  nameLocal: string;
  description: string;
  images: string[];
  location: {
    latitude: number;
    longitude: number;
    address: string;
    district: string;
  };
  category: 'waterfall' | 'temple' | 'forest' | 'historical' | 'wildlife' | 'cultural';
  rating: number;
  reviewCount: number;
  isPopular: boolean;
  bestTimeToVisit: string[];
  entryFee: number;
  timings: string;
  facilities: string[];
}

export interface Homestay {
  id: string;
  name: string;
  host: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
    district: string;
  };
  images: string[];
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  amenities: string[];
  rooms: number;
  maxGuests: number;
  description: string;
  houseRules: string[];
  availability: Date[];
}

export interface Product {
  id: string;
  name: string;
  nameLocal: string;
  description: string;
  images: string[];
  price: number;
  category: 'handicraft' | 'textile' | 'jewelry' | 'food' | 'art';
  seller: {
    name: string;
    location: string;
    rating: number;
  };
  inStock: boolean;
  isHandmade: boolean;
  culturalSignificance: string;
}

export interface TripPlan {
  id: string;
  title: string;
  duration: number; // in days
  destinations: Destination[];
  accommodations: Homestay[];
  estimatedCost: number;
  difficulty: 'easy' | 'moderate' | 'difficult';
  themes: string[];
  itinerary: DayItinerary[];
  createdAt: Date;
  isAIGenerated: boolean;
}

export interface DayItinerary {
  day: number;
  date: Date;
  activities: Activity[];
  accommodation?: Homestay;
  estimatedCost: number;
}

export interface Activity {
  id: string;
  time: string;
  title: string;
  description: string;
  location: Destination;
  duration: number; // in minutes
  cost: number;
  type: 'sightseeing' | 'cultural' | 'adventure' | 'relaxation' | 'dining' | 'shopping';
}

export interface Booking {
  id: string;
  type: 'homestay' | 'activity' | 'trip';
  item: Homestay | Activity | TripPlan;
  userId: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalCost: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: Date;
}

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: {
    date: Date;
    high: number;
    low: number;
    condition: string;
  }[];
}

export interface Emergency {
  type: 'medical' | 'police' | 'fire' | 'tourist_helpline';
  name: string;
  phone: string;
  location?: {
    latitude: number;
    longitude: number;
    address: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface AppState {
  user: User | null;
  destinations: Destination[];
  homestays: Homestay[];
  products: Product[];
  bookings: Booking[];
  favorites: string[];
  cart: CartItem[];
  currentTrip: TripPlan | null;
  weather: WeatherData | null;
  isLoading: boolean;
  error: string | null;
}
