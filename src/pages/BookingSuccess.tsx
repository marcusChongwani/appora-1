import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Calendar, Clock, MapPin, Phone, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "@/contexts/BookingContext";
import { useAuth } from "@/contexts/AuthContext";
import { businessConfig, getPaymentMethodById, calculatePaymentAmount } from "@/data/businessConfig";
import { saveBooking, type StoredBooking } from "@/utils/bookingStorage";

export default function BookingSuccess() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { state, resetBooking, getTotalPrice, getTotalDuration, getTotalServices } = useBooking();

  const selectedPaymentMethod = state.selectedPaymentMethodId 
    ? getPaymentMethodById(state.selectedPaymentMethodId)
    : businessConfig.paymentMethods.find(pm => pm.isDefault);
  
  const totalAmount = getTotalPrice();
  const paymentAmount = selectedPaymentMethod 
    ? calculatePaymentAmount(totalAmount, selectedPaymentMethod)
    : 0;

  // Save booking to localStorage and clear booking state when component mounts
  useEffect(() => {
    console.log('BookingSuccess mounted with state:', state);
    console.log('Guests:', state.guests);
    console.log('Selected date:', state.selectedDate);
    console.log('Selected time:', state.selectedTime);
    
    // Only save and reset if we have booking data, to avoid issues on direct navigation
    if (state.guests.length > 0 && state.guests[0].services.length > 0 && state.selectedDate && state.selectedTime) {
      console.log('Saving booking to localStorage...');
      
      // Create booking object
      const booking: StoredBooking = {
        id: `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: user?.id,
        userEmail: user?.email,
        userName: user ? `${user.firstName} ${user.lastName}` : undefined,
        businessName: businessConfig.name,
        businessImage: businessConfig.photos[0]?.url || "/lovable-uploads/b7ca91c6-9179-4f11-b0d0-ebb16958a58d.png",
        businessAddress: businessConfig.address,
        businessPhone: businessConfig.phone,
        date: state.selectedDate.toISOString().split('T')[0], // YYYY-MM-DD
        time: state.selectedTime,
        duration: getTotalDuration(),
        totalPrice: getTotalPrice(),
        services: state.guests.flatMap(guest => guest.services),
        guests: state.guests.map(guest => ({ id: guest.id, name: guest.name })),
        paymentMethod: {
          id: selectedPaymentMethod?.id || 'pay_at_venue',
          name: selectedPaymentMethod?.name || 'Pay at venue',
          type: selectedPaymentMethod?.type || 'pay_at_venue'
        },
        paidAmount: paymentAmount,
        remainingAmount: totalAmount - paymentAmount,
        status: 'upcoming',
        createdAt: new Date().toISOString()
      };
      
      console.log('Booking object created:', booking);
      
      // Save booking to localStorage
      saveBooking(booking);
      console.log('Booking saved to localStorage');
      
      // Check what's in localStorage after saving
      const savedBookings = localStorage.getItem('lovable_bookings');
      console.log('All bookings in localStorage after save:', savedBookings);
      
      // Clear booking state after a short delay
      const timer = setTimeout(() => {
        console.log('Clearing booking state...');
        resetBooking();
      }, 3000); // Increased delay to give more time to debug
      
      return () => clearTimeout(timer);
    } else {
      console.log('Not saving booking - missing required data');
    }
  }, [resetBooking, state, selectedPaymentMethod, getTotalDuration, getTotalPrice, paymentAmount, totalAmount]);

  const handleBackToHome = () => {
    resetBooking(); // Ensure state is cleared
    navigate('/');
  };


  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative">
        <img 
          src={businessConfig.photos[0]?.url || "/lovable-uploads/b7ca91c6-9179-4f11-b0d0-ebb16958a58d.png"} 
          alt={businessConfig.name} 
          className="w-full h-64 object-cover" 
        />
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-3xl font-bold text-white mb-3">{businessConfig.name}</h1>
          <div className="inline-flex items-center bg-green-600/90 text-white px-4 py-2 rounded-full">
            <CheckCircle className="w-5 h-5 mr-2" />
            <span className="font-medium">Booking Confirmed</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Appointment Time */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-1">
            {state.selectedDate 
              ? state.selectedDate.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })
              : 'Date not selected'
            } at {state.selectedTime || 'Time not selected'}
          </h2>
          <p className="text-muted-foreground">
            {Math.floor(getTotalDuration() / 60)} hrs, {getTotalDuration() % 60} mins duration
          </p>
        </div>

        {/* Action Items */}
        <div className="space-y-4">
          <Card className="p-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-foreground">Add to calendar</h3>
                <p className="text-sm text-muted-foreground">Set yourself a reminder</p>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-foreground">Getting there</h3>
                <p className="text-sm text-muted-foreground">{businessConfig.address}</p>
              </div>
            </div>
          </Card>

          {businessConfig.phone && (
            <Card className="p-4">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">Contact salon</h3>
                  <p className="text-sm text-muted-foreground">{businessConfig.phone}</p>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Overview */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">Booking Overview</h3>
          
          <Card className="p-4 space-y-4">
            {state.guests.map((guest) =>
              guest.services.map((service) => (
                <div key={`${guest.id}-${service.id}`} className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-foreground">{service.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {Math.floor(service.duration / 60)} hrs, {service.duration % 60} mins
                    </p>
                    {state.bookingType === 'group' && (
                      <p className="text-xs text-muted-foreground">for {guest.name}</p>
                    )}
                  </div>
                  <span className="font-semibold text-foreground">ZMW {service.price}</span>
                </div>
              ))
            )}
            
            <hr className="border-border" />
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-lg font-bold text-foreground">Total</span>
                <span className="text-lg font-bold text-foreground">ZMW {totalAmount}</span>
              </div>
              
              {selectedPaymentMethod && (
                <>
                  <div className="flex justify-between text-green-600">
                    <span>Paid ({selectedPaymentMethod.name})</span>
                    <span>ZMW {paymentAmount}</span>
                  </div>
                  {paymentAmount < totalAmount && (
                    <div className="flex justify-between text-muted-foreground">
                      <span>Remaining at venue</span>
                      <span>ZMW {totalAmount - paymentAmount}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </Card>
        </div>

        {/* Cancellation Policy */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-foreground">Cancellation policy</h3>
          <p className="text-muted-foreground">
            Please avoid cancelling within <span className="font-semibold text-foreground">24 hours</span> of your appointment time
          </p>
        </div>

        {/* Back to Home Button */}
        <div className="pb-6">
          <Button onClick={handleBackToHome} className="w-full" size="lg">
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}