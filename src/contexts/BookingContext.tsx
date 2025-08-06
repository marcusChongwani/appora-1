import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';

export interface Service {
  id: string;
  title: string;
  duration: number; // Change to number for minutes
  price: number;
  description: string;
}

export interface Guest {
  id: string;
  name: string;
  services: Service[];
}

interface BookingState {
  bookingType: 'individual' | 'group';
  guests: Guest[];
  currentStep: 'services' | 'guests' | 'datetime' | 'confirmation';
  currentGuestId: string | null;
  selectedDate: Date | null;
  selectedTime: string | null;
  selectedPaymentMethodId: string | null;
}

type BookingAction = 
  | { type: 'SET_BOOKING_TYPE'; payload: 'individual' | 'group' }
  | { type: 'ADD_GUEST'; payload: Guest }
  | { type: 'UPDATE_GUEST_SERVICES'; payload: { guestId: string; services: Service[] } }
  | { type: 'REMOVE_GUEST'; payload: string }
  | { type: 'SET_CURRENT_STEP'; payload: BookingState['currentStep'] }
  | { type: 'SET_CURRENT_GUEST'; payload: string | null }
  | { type: 'SET_SELECTED_DATE'; payload: Date | null }
  | { type: 'SET_SELECTED_TIME'; payload: string | null }
  | { type: 'SET_PAYMENT_METHOD'; payload: string | null }
  | { type: 'RESET_BOOKING' };

const STORAGE_KEY = 'booking-state';

const getInitialState = (): BookingState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Convert date string back to Date object if it exists
      if (parsed.selectedDate) {
        parsed.selectedDate = new Date(parsed.selectedDate);
      }
      return parsed;
    }
  } catch (error) {
    console.error('Failed to load booking state from localStorage:', error);
  }
  
  return {
    bookingType: 'individual',
    guests: [{ id: 'me', name: 'Me', services: [] }],
    currentStep: 'services',
    currentGuestId: 'me',
    selectedDate: null,
    selectedTime: null,
    selectedPaymentMethodId: null,
  };
};

const initialState: BookingState = getInitialState();

function bookingReducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case 'SET_BOOKING_TYPE':
      return { ...state, bookingType: action.payload };
    
    case 'ADD_GUEST':
      return { 
        ...state, 
        guests: [...state.guests, action.payload] 
      };
    
    case 'UPDATE_GUEST_SERVICES':
      return {
        ...state,
        guests: state.guests.map(guest =>
          guest.id === action.payload.guestId
            ? { ...guest, services: action.payload.services }
            : guest
        ),
      };
    
    case 'REMOVE_GUEST':
      return {
        ...state,
        guests: state.guests.filter(guest => guest.id !== action.payload),
      };
    
    case 'SET_CURRENT_STEP':
      return { ...state, currentStep: action.payload };
    
    case 'SET_CURRENT_GUEST':
      return { ...state, currentGuestId: action.payload };
    
    case 'SET_SELECTED_DATE':
      return { ...state, selectedDate: action.payload };
    
    case 'SET_SELECTED_TIME':
      return { ...state, selectedTime: action.payload };
    
    case 'SET_PAYMENT_METHOD':
      return { ...state, selectedPaymentMethodId: action.payload };
    
    case 'RESET_BOOKING':
      return initialState;
    
    default:
      return state;
  }
}

interface BookingContextType {
  state: BookingState;
  dispatch: React.Dispatch<BookingAction>;
  addGuest: (name: string) => string;
  updateGuestServices: (guestId: string, services: Service[]) => void;
  removeGuest: (guestId: string) => void;
  setBookingType: (type: 'individual' | 'group') => void;
  setCurrentStep: (step: BookingState['currentStep']) => void;
  setCurrentGuest: (guestId: string | null) => void;
  setSelectedDate: (date: Date | null) => void;
  setSelectedTime: (time: string | null) => void;
  updatePaymentMethod: (paymentMethodId: string | null) => void;
  resetBooking: () => void;
  getTotalPrice: () => number;
  getTotalDuration: () => number;
  getTotalServices: () => number;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

interface BookingProviderProps {
  children: ReactNode;
}

export const BookingProvider: React.FC<BookingProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save booking state to localStorage:', error);
    }
  }, [state]);

  const addGuest = (name: string): string => {
    const guestId = `guest-${Date.now()}`;
    const newGuest: Guest = {
      id: guestId,
      name,
      services: [],
    };
    dispatch({ type: 'ADD_GUEST', payload: newGuest });
    return guestId;
  };

  const updateGuestServices = (guestId: string, services: Service[]) => {
    dispatch({ type: 'UPDATE_GUEST_SERVICES', payload: { guestId, services } });
  };

  const removeGuest = (guestId: string) => {
    dispatch({ type: 'REMOVE_GUEST', payload: guestId });
  };

  const setBookingType = (type: 'individual' | 'group') => {
    dispatch({ type: 'SET_BOOKING_TYPE', payload: type });
  };

  const setCurrentStep = (step: BookingState['currentStep']) => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: step });
  };

  const setCurrentGuest = (guestId: string | null) => {
    dispatch({ type: 'SET_CURRENT_GUEST', payload: guestId });
  };

  const setSelectedDate = (date: Date | null) => {
    dispatch({ type: 'SET_SELECTED_DATE', payload: date });
  };

  const setSelectedTime = (time: string | null) => {
    dispatch({ type: 'SET_SELECTED_TIME', payload: time });
  };

  const updatePaymentMethod = (paymentMethodId: string | null) => {
    dispatch({ type: 'SET_PAYMENT_METHOD', payload: paymentMethodId });
  };

  const resetBooking = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear booking state from localStorage:', error);
    }
    dispatch({ type: 'RESET_BOOKING' });
  };

  const getTotalPrice = (): number => {
    return state.guests.reduce((total, guest) => {
      return total + guest.services.reduce((guestTotal, service) => guestTotal + service.price, 0);
    }, 0);
  };

  const getTotalDuration = (): number => {
    return state.guests.reduce((total, guest) => {
      return total + guest.services.reduce((guestTotal, service) => guestTotal + service.duration, 0);
    }, 0);
  };

  const getTotalServices = (): number => {
    return state.guests.reduce((total, guest) => total + guest.services.length, 0);
  };

  const value: BookingContextType = {
    state,
    dispatch,
    addGuest,
    updateGuestServices,
    removeGuest,
    setBookingType,
    setCurrentStep,
    setCurrentGuest,
    setSelectedDate,
    setSelectedTime,
    updatePaymentMethod,
    resetBooking,
    getTotalPrice,
    getTotalDuration,
    getTotalServices,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};