import { Button } from "@/components/ui/button";
import { ArrowLeft, X } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { ServiceCard } from "@/components/ServiceCard";
import { useBooking, Service } from "@/contexts/BookingContext";

interface ServiceCategory {
  id: string;
  name: string;
  services: Service[];
}

const serviceCategories: ServiceCategory[] = [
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
];

// Flatten all services for easy access
const availableServices: Service[] = serviceCategories.flatMap(category => category.services);

const categories = [
  { id: "all", name: "All" },
  ...serviceCategories.map(cat => ({ id: cat.id, name: cat.name }))
];

export default function BookingServices() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { state, setBookingType, setCurrentGuest, updateGuestServices, resetBooking } = useBooking();
  
  const guestId = searchParams.get('guestId') || 'me';
  const isNewGuest = searchParams.get('isNew') === 'true';
  
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");

  // Initialize booking type and current guest
  useEffect(() => {
    const type = searchParams.get('type') as 'individual' | 'group' || 'individual';
    setBookingType(type);
    setCurrentGuest(guestId);
  }, [guestId, searchParams, setBookingType, setCurrentGuest]);

  // Load existing services for this guest - separate effect to avoid infinite loop
  useEffect(() => {
    const guest = state.guests.find(g => g.id === guestId);
    if (guest) {
      setSelectedServices(guest.services.map(s => s.id));
    }
  }, [guestId]); // Only depend on guestId to avoid infinite loop

  const handleBackOrClose = () => {
    resetBooking();
    navigate('/');
  };

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const getSelectedServicesSummary = () => {
    const selected = availableServices.filter(service => selectedServices.includes(service.id));
    if (selected.length === 0) return null;
    
    const totalPrice = selected.reduce((total, service) => total + service.price, 0);
    const totalServices = selected.length;
    const totalDuration = selected.reduce((total, service) => total + service.duration, 0);
    const estimatedTime = totalServices > 1 ? `${Math.floor(totalDuration / 60)} hrs, ${totalDuration % 60} mins` : `${Math.floor(selected[0].duration / 60)} hrs, ${selected[0].duration % 60} mins`;
    
    return {
      count: totalServices,
      duration: estimatedTime,
      price: `ZMK ${totalPrice}`
    };
  };

  const handleContinue = () => {
    // Save selected services to booking state
    const selected = availableServices.filter(service => selectedServices.includes(service.id));
    updateGuestServices(guestId, selected);
    
    if (state.bookingType === 'group' && guestId === 'me') {
      // Go to guests page to add more people
      navigate('/booking/guests');
    } else if (state.bookingType === 'group' && isNewGuest) {
      // Go back to guests page after adding services for new guest
      navigate('/booking/guests');
    } else {
      // Go to date/time selection
      navigate('/booking/datetime');
    }
  };

  const summary = getSelectedServicesSummary();
  const currentGuestData = state.guests.find(g => g.id === guestId);
  const displayName = currentGuestData?.name || 'Guest';

  return (
    <div className=" bg-background pb-24">
      {/* Header */}
      <div className="flex items-center justify-between p-4 ">
        <button onClick={handleBackOrClose} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <button onClick={handleBackOrClose} className="p-2 -mr-2">
          <X className="w-6 h-6 text-foreground" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h1 className="text-2xl font-semibold text-foreground mb-6">
          Services
        </h1>

        {/* Guest Info */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-primary/40"></div>
          </div>
          <span className="text-lg font-medium text-foreground">{displayName}</span>
        </div>

        {/* Service Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                // Remove auto-scroll behavior
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ease-out transform ${
                activeCategory === category.id
                  ? 'bg-foreground text-background scale-105 shadow-lg'
                  : 'text-muted-foreground bg-transparent hover:bg-muted/50 hover:scale-102'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Services Section */}
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Select services</h2>
          
          <div className="transition-all duration-500 ease-out">
            {activeCategory === "all" ? (
              // Show all services grouped by categories
              <div className="space-y-8">
                {serviceCategories.map((category) => (
                  <div 
                    key={category.id} 
                    id={`category-${category.id}`} 
                    className="scroll-mt-4 animate-fade-in"
                  >
                    <h3 className="text-md font-medium text-foreground mb-4 uppercase tracking-wide opacity-80">
                      {category.name}
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {category.services.map((service) => (
                        <div 
                          key={service.id}
                          className="transition-all duration-300 ease-out hover:scale-105"
                        >
                          <ServiceCard
                            title={service.title}
                            duration={`${Math.floor(service.duration / 60)} hrs, ${service.duration % 60} mins`}
                            price={service.price.toString()}
                            description={service.description}
                            isSelected={selectedServices.includes(service.id)}
                            onToggle={() => toggleService(service.id)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Show services for specific category
              <div className="animate-fade-in">
                {(() => {
                  const selectedCategoryData = serviceCategories.find(cat => cat.id === activeCategory);
                  if (!selectedCategoryData) return null;
                  
                  return (
                    <div id={`category-${activeCategory}`} className="scroll-mt-4">
                      <div className="grid grid-cols-2 gap-3">
                        {selectedCategoryData.services.map((service) => (
                          <div 
                            key={service.id}
                            className="transition-all duration-300 ease-out hover:scale-105"
                          >
                            <ServiceCard
                              title={service.title}
                              duration={`${Math.floor(service.duration / 60)} hrs, ${service.duration % 60} mins`}
                              price={service.price.toString()}
                              description={service.description}
                              isSelected={selectedServices.includes(service.id)}
                              onToggle={() => toggleService(service.id)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Continue Footer */}
      {summary && createPortal(
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-glass border-t border-border p-4 z-[9999]">
          <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
            <div>
              <p className="text-sm font-medium text-foreground">
                {summary.price}
              </p>
              <p className="text-xs text-muted-foreground">
                {summary.count} service{summary.count > 1 ? 's' : ''} • {summary.duration}
              </p>
            </div>
            
            <Button 
              onClick={handleContinue}
              size="lg"
              className="min-w-[120px]  bg-foreground text-background hover:bg-foreground/90"
            >
              Continue
            </Button>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}