export interface StoredBooking {
  id: string;
  userId?: string;
  userEmail?: string;
  userName?: string;
  businessName: string;
  businessImage: string;
  businessAddress: string;
  businessPhone?: string;
  date: string; // ISO date string
  time: string;
  duration: number; // in minutes
  totalPrice: number;
  services: Array<{
    id: string;
    title: string;
    duration: number;
    price: number;
  }>;
  guests: Array<{
    id: string;
    name: string;
  }>;
  paymentMethod: {
    id: string;
    name: string;
    type: string;
  };
  paidAmount: number;
  remainingAmount: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  createdAt: string; // ISO date string
}

const BOOKINGS_STORAGE_KEY = 'lovable_bookings';

export const saveBooking = (booking: StoredBooking): void => {
  try {
    const existingBookings = getBookings();
    const updatedBookings = [...existingBookings, booking];
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updatedBookings));
  } catch (error) {
    console.error('Failed to save booking:', error);
  }
};

export const getBookings = (): StoredBooking[] => {
  try {
    const stored = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to get bookings:', error);
    return [];
  }
};

export const getUpcomingBookings = (): StoredBooking[] => {
  const bookings = getBookings();
  const now = new Date();
  
  return bookings
    .filter(booking => {
      const bookingDateTime = new Date(`${booking.date}T${booking.time}`);
      return bookingDateTime > now && booking.status === 'upcoming';
    })
    .sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`);
      const dateB = new Date(`${b.date}T${b.time}`);
      return dateA.getTime() - dateB.getTime();
    });
};

export const getPastBookings = (): StoredBooking[] => {
  const bookings = getBookings();
  const now = new Date();
  
  return bookings
    .filter(booking => {
      const bookingDateTime = new Date(`${booking.date}T${booking.time}`);
      return bookingDateTime <= now || booking.status === 'completed';
    })
    .sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`);
      const dateB = new Date(`${b.date}T${b.time}`);
      return dateB.getTime() - dateA.getTime(); // Most recent first
    });
};

export const updateBookingStatus = (bookingId: string, status: StoredBooking['status']): void => {
  try {
    const bookings = getBookings();
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId ? { ...booking, status } : booking
    );
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updatedBookings));
  } catch (error) {
    console.error('Failed to update booking status:', error);
  }
};

export const formatBookingTime = (date: string, time: string): string => {
  const bookingDate = new Date(`${date}T${time}`);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const bookingDay = new Date(bookingDate.getFullYear(), bookingDate.getMonth(), bookingDate.getDate());
  
  const diffTime = bookingDay.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  const timeStr = bookingDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
  
  if (diffDays === 0) {
    return `Today at ${timeStr}`;
  } else if (diffDays === 1) {
    return `Tomorrow at ${timeStr}`;
  } else if (diffDays === -1) {
    return `Yesterday at ${timeStr}`;
  } else if (diffDays > 1 && diffDays <= 7) {
    const dayName = bookingDate.toLocaleDateString('en-US', { weekday: 'long' });
    return `${dayName} at ${timeStr}`;
  } else {
    const dateStr = bookingDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
    return `${dateStr} at ${timeStr}`;
  }
};

export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins} min${mins !== 1 ? 's' : ''}`;
  } else if (mins === 0) {
    return `${hours} hr${hours !== 1 ? 's' : ''}`;
  } else {
    return `${hours} hr${hours !== 1 ? 's' : ''}, ${mins} min${mins !== 1 ? 's' : ''}`;
  }
};