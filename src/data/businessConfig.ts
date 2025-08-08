export interface PaymentMethod {
  id: string;
  type: 'pay_at_venue' | 'deposit' | 'partial_payment' | 'full_payment';
  name: string;
  description: string;
  amount?: number; // For fixed amounts like deposits
  percentage?: number; // For percentage-based payments
  currency: string;
  isDefault?: boolean;
}

export interface Service {
  id: string;
  title: string;
  duration: number; // in minutes
  price: number;
  description: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  services: Service[];
}

export interface OpeningHour {
  day: string;
  hours: string;
  isToday?: boolean;
  isClosed?: boolean;
}

export interface BusinessPhoto {
  id: string;
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface BusinessConfig {
  id: string;
  name: string;
  description: string;
  rating: number;
  reviewCount: number;
  address: string;
  phone?: string;
  email?: string;
  website?: string;
  status: "open" | "closed";
  nextOpenTime?: string;
  photos: BusinessPhoto[];
  serviceCategories: ServiceCategory[];
  openingHours: OpeningHour[];
  paymentMethods: PaymentMethod[];
  totalServicesCount: number;
}

// Business configuration - this can be moved to a database later
export const businessConfig: BusinessConfig = {
  id: "afropologie-001",
  name: "Afropologie",
  description: "Premier African hair care and styling salon specializing in locs, protective styling, and natural hair treatments.",
  rating: 4.5,
  reviewCount: 925,
  address: "Mass Media, Lusaka",
  phone: "+260 123 456 789",
  email: "info@afropologie.com",
  status: "closed",
  nextOpenTime: "opens on Tuesday at 9:00 am",
  
  photos: [
    {
      id: "photo-1",
      url: "https://cdn.prod.website-files.com/644a9d9ce529ef8812f82a28/647fb85c69e95444243ef9bd_Henley%27s%20Gentlemen%27s%20Grooming%20-%20Barbershop%20and%20Mens%20Grooming.webp",
      alt: "Afropologie salon interior",
      isPrimary: true
    },
    {
      id: "photo-2", 
      url: "https://i0.wp.com/lawrencekstimes.com/wp-content/uploads/2024/07/20240719-Watsons-barber-shop-in-Walmart-8.jpg?resize=1012%2C633&ssl=1",
      alt: "Afropologie additional photo"
    }
  ],

  serviceCategories: [
    {
      id: "locs",
      name: "LOCS (TRADITIONAL AND SISTERLOCKS)",
      services: [
        {
          id: "1",
          title: "Sisterlocks - Re-tightening",
          duration: 120,
          price: 500,
          description: "Professional re-tightening service for sisterlocks maintenance"
        },
        {
          id: "2", 
          title: "Micro Locs - Re-tight",
          duration: 60,
          price: 400,
          description: "Regular maintenance for micro locs every 5-6 weeks"
        },
        {
          id: "3",
          title: "Traditional Locs Maintenance",
          duration: 90,
          price: 350,
          description: "Complete maintenance for traditional locs including washing and re-twisting"
        },
        {
          id: "4",
          title: "Loc Extensions",
          duration: 180,
          price: 800,
          description: "Add length and volume with professional loc extensions"
        }
      ]
    },
    {
      id: "styling",
      name: "PROTECTIVE STYLING",
      services: [
        {
          id: "5",
          title: "Two Strand Twist",
          duration: 60,
          price: 250,
          description: "Protective styling with two strand twist technique"
        },
        {
          id: "6",
          title: "Bantu Knots",
          duration: 45,
          price: 200,
          description: "Traditional African styling technique for beautiful curls"
        },
        {
          id: "7",
          title: "Flat Twists",
          duration: 75,
          price: 280,
          description: "Elegant flat twist styling for special occasions"
        },
        {
          id: "8",
          title: "Cornrows",
          duration: 120,
          price: 350,
          description: "Classic cornrow braiding for protective styling"
        }
      ]
    },
    {
      id: "treatments",
      name: "HAIR TREATMENTS",
      services: [
        {
          id: "9",
          title: "Shampooing",
          duration: 30,
          price: 140,
          description: "Professional hair wash and scalp treatment"
        },
        {
          id: "10",
          title: "Deep Conditioning",
          duration: 45,
          price: 180,
          description: "Intensive moisture treatment for healthy hair"
        },
        {
          id: "11",
          title: "Scalp Treatment",
          duration: 40,
          price: 160,
          description: "Therapeutic scalp massage and treatment"
        },
        {
          id: "12",
          title: "Hot Oil Treatment",
          duration: 35,
          price: 150,
          description: "Nourishing hot oil treatment for dry hair"
        }
      ]
    },
    {
      id: "braids",
      name: "BRAIDING SERVICES",
      services: [
        {
          id: "13",
          title: "Box Braids",
          duration: 240,
          price: 600,
          description: "Classic box braids in various sizes"
        },
        {
          id: "14",
          title: "Senegalese Twists",
          duration: 180,
          price: 450,
          description: "Elegant Senegalese twist protective style"
        },
        {
          id: "15",
          title: "French Braids",
          duration: 60,
          price: 200,
          description: "Traditional French braiding technique"
        },
        {
          id: "16",
          title: "Ghana Braids",
          duration: 150,
          price: 400,
          description: "Intricate Ghana braiding with feed-in technique"
        }
      ]
    }
  ],

  openingHours: [
    {
      day: "Monday",
      hours: "Closed",
      isClosed: true
    },
    {
      day: "Tuesday", 
      hours: "9:00 am - 6:00 pm",
      isToday: true
    },
    {
      day: "Wednesday",
      hours: "9:00 am - 6:00 pm"
    },
    {
      day: "Thursday",
      hours: "9:00 am - 6:00 pm"
    },
    {
      day: "Friday",
      hours: "9:00 am - 6:00 pm"
    },
    {
      day: "Saturday",
      hours: "9:00 am - 6:00 pm"
    },
    {
      day: "Sunday",
      hours: "10:30 am - 4:00 pm"
    }
  ],

  paymentMethods: [
    {
      id: "pay_at_venue",
      type: "pay_at_venue",
      name: "Pay at Venue",
      description: "Pay when you arrive for your appointment",
      currency: "ZMW",
      isDefault: false
    },
    {
      id: "deposit_100",
      type: "deposit",
      name: "Non-refundable Deposit",
      description: "Pay a non-refundable deposit to secure your booking",
      amount: 100,
      currency: "ZMW"
    },
    {
      id: "partial_50_percent",
      type: "partial_payment",
      name: "50% Upfront Payment",
      description: "Pay 50% now, remaining balance at venue",
      percentage: 50,
      currency: "ZMW",
      isDefault: true
    },
    {
      id: "full_payment",
      type: "full_payment",
      name: "Full Payment",
      description: "Pay the complete service fee upfront",
      percentage: 100,
      currency: "ZMW",
      isDefault: false
    }
  ],

  totalServicesCount: 141
};

// Helper functions to work with business data
export const getServiceById = (serviceId: string): Service | undefined => {
  for (const category of businessConfig.serviceCategories) {
    const service = category.services.find(s => s.id === serviceId);
    if (service) return service;
  }
  return undefined;
};

export const getPaymentMethodById = (paymentMethodId: string): PaymentMethod | undefined => {
  return businessConfig.paymentMethods.find(pm => pm.id === paymentMethodId);
};

export const calculatePaymentAmount = (totalAmount: number, paymentMethod: PaymentMethod): number => {
  switch (paymentMethod.type) {
    case 'deposit':
      return paymentMethod.amount || 0;
    case 'partial_payment':
      return Math.round(totalAmount * (paymentMethod.percentage || 50) / 100);
    case 'full_payment':
      return totalAmount;
    case 'pay_at_venue':
    default:
      return 0;
  }
};

export const getPaymentDescription = (totalAmount: number, paymentMethod: PaymentMethod): string => {
  const amount = calculatePaymentAmount(totalAmount, paymentMethod);
  
  switch (paymentMethod.type) {
    case 'deposit':
      return `${paymentMethod.currency} ${amount} non-refundable deposit`;
    case 'partial_payment':
      return `${paymentMethod.currency} ${amount} (${paymentMethod.percentage}% upfront)`;
    case 'full_payment':
      return `${paymentMethod.currency} ${amount} (full payment)`;
    case 'pay_at_venue':
    default:
      return 'Pay at venue';
  }
};