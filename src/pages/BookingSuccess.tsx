import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Calendar, Clock, MapPin, Phone, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "@/contexts/BookingContext";
import { businessConfig, getPaymentMethodById, calculatePaymentAmount } from "@/data/businessConfig";

export default function BookingSuccess() {
  const navigate = useNavigate();
  const { state, resetBooking, getTotalPrice, getTotalDuration, getTotalServices } = useBooking();

  // Clear booking state when component mounts (successful booking)
  useEffect(() => {
    // Only reset if we have booking data, to avoid clearing on direct navigation
    if (state.guests.length > 0 && state.guests[0].services.length > 0) {
      const timer = setTimeout(() => {
        resetBooking();
      }, 2000); // Small delay to show success state with booking details
      
      return () => clearTimeout(timer);
    }
  }, [resetBooking, state.guests]);

  const handleBackToHome = () => {
    resetBooking(); // Ensure state is cleared
    navigate('/');
  };

  const selectedPaymentMethod = state.selectedPaymentMethodId 
    ? getPaymentMethodById(state.selectedPaymentMethodId)
    : businessConfig.paymentMethods.find(pm => pm.isDefault);
  
  const totalAmount = getTotalPrice();
  const paymentAmount = selectedPaymentMethod 
    ? calculatePaymentAmount(totalAmount, selectedPaymentMethod)
    : 0;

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