import { create } from 'zustand';
import { AppState, User, Destination, Homestay, Product, Booking, CartItem, TripPlan } from '../types';

interface AppStore extends AppState {
  // User actions
  setUser: (user: User) => void;
  logout: () => void;
  
  // Data actions
  setDestinations: (destinations: Destination[]) => void;
  setHomestays: (homestays: Homestay[]) => void;
  setProducts: (products: Product[]) => void;
  
  // Favorites actions
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  
  // Cart actions
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  
  // Booking actions
  addBooking: (booking: Booking) => void;
  updateBooking: (bookingId: string, updates: Partial<Booking>) => void;
  cancelBooking: (bookingId: string) => void;
  
  // Trip planning actions
  setCurrentTrip: (trip: TripPlan | null) => void;
  
  // UI state actions
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAppStore = create<AppStore>((set, get) => ({
  // Initial state
  user: null,
  destinations: [],
  homestays: [],
  products: [],
  bookings: [],
  favorites: [],
  cart: [],
  currentTrip: null,
  weather: null,
  isLoading: false,
  error: null,

  // User actions
  setUser: (user) => set({ user }),
  logout: () => set({ user: null, favorites: [], cart: [], bookings: [] }),

  // Data actions
  setDestinations: (destinations) => set({ destinations }),
  setHomestays: (homestays) => set({ homestays }),
  setProducts: (products) => set({ products }),

  // Favorites actions
  toggleFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter((fav) => fav !== id)
        : [...state.favorites, id],
    })),
  isFavorite: (id) => get().favorites.includes(id),

  // Cart actions
  addToCart: (product, quantity = 1) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }
      return {
        cart: [...state.cart, { product, quantity }],
      };
    }),

  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId),
    })),

  updateCartQuantity: (productId, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    })),

  clearCart: () => set({ cart: [] }),

  getCartTotal: () => {
    const { cart } = get();
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  },

  getCartItemCount: () => {
    const { cart } = get();
    return cart.reduce((count, item) => count + item.quantity, 0);
  },

  // Booking actions
  addBooking: (booking) =>
    set((state) => ({
      bookings: [...state.bookings, booking],
    })),

  updateBooking: (bookingId, updates) =>
    set((state) => ({
      bookings: state.bookings.map((booking) =>
        booking.id === bookingId ? { ...booking, ...updates } : booking
      ),
    })),

  cancelBooking: (bookingId) =>
    set((state) => ({
      bookings: state.bookings.map((booking) =>
        booking.id === bookingId
          ? { ...booking, status: 'cancelled' as const }
          : booking
      ),
    })),

  // Trip planning actions
  setCurrentTrip: (trip) => set({ currentTrip: trip }),

  // UI state actions
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));
