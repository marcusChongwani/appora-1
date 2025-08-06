import { Button } from "@/components/ui/button";
import { ArrowLeft, X, Plus, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "@/contexts/BookingContext";
import { businessConfig, getPaymentMethodById, calculatePaymentAmount, getPaymentDescription } from "@/data/businessConfig";
import { useToast } from "@/hooks/use-toast";

export default function BookingConfirmation() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { state, getTotalPrice, getTotalDuration, getTotalServices, resetBooking } = useBooking();
  
  const totalAmount = getTotalPrice();
  const selectedPaymentMethod = state.selectedPaymentMethodId 
    ? getPaymentMethodById(state.selectedPaymentMethodId)
    : businessConfig.paymentMethods.find(pm => pm.isDefault);
  
  const paymentAmount = selectedPaymentMethod 
    ? calculatePaymentAmount(totalAmount, selectedPaymentMethod)
    : 0;
  
  const remainingAmount = totalAmount - paymentAmount;

  const handleBack = () => {
    navigate(-1);
  };

  const handleConfirmBooking = () => {
    // Check if payment is required (not pay at venue)
    const paymentMethod = getPaymentMethodById(state.selectedPaymentMethodId || "");
    console.log("Selected payment method ID:", state.selectedPaymentMethodId);
    console.log("Found payment method:", paymentMethod);
    const requiresPayment = paymentMethod && paymentMethod.type !== 'pay_at_venue';
    console.log("Requires payment:", requiresPayment);
    
    if (requiresPayment) {
      console.log("Navigating to payment page");
      navigate('/booking/payment');
    } else {
      console.log("Navigating directly to success (pay at venue)");
      // For pay at venue, book directly
      toast({
        title: "Booking confirmed!",
        description: "Your appointment has been successfully booked.",
      });
      resetBooking();
      navigate('/booking/success');
    }
  };

  // Determine button text based on payment method
  const requiresPayment = selectedPaymentMethod && selectedPaymentMethod.type !== 'pay_at_venue';
  const buttonText = requiresPayment ? 'Pay & Confirm' : 'Confirm';

  return (
    <div className=" bg-background pb-24">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <button onClick={handleBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="text-xl font-semibold text-foreground">
          Review and confirm
        </h1>
        <button 
          onClick={() => {
            resetBooking();
            navigate('/');
          }}
          className="p-2 -mr-2"
        >
          <X className="w-6 h-6 text-foreground" />
        </button>
      </div>

      {/* Content */}
      <div className="px-4 space-y-6">
        {/* Business Info */}
        <div className="flex items-center space-x-3">
          <img 
            src={businessConfig.photos[0]?.url} 
            alt={businessConfig.name}
            className="w-14 h-14 rounded-xl object-cover"
          />
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">{businessConfig.name}</h3>
            <p className="text-sm text-muted-foreground">{businessConfig.address}</p>
          </div>
        </div>

        {/* Date & Time */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <span className="text-sm">📅</span>
            </div>
            <span className="text-foreground">
              {state.selectedDate 
                ? state.selectedDate.toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    day: 'numeric', 
                    month: 'short', 
                    year: 'numeric' 
                  })
                : 'Date not selected'
              }
            </span>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
              <span className="text-sm">🕘</span>
            </div>
            <span className="text-foreground">
              {state.selectedTime 
                ? `${state.selectedTime} (${Math.floor(getTotalDuration() / 60)} hrs, ${getTotalDuration() % 60} mins duration)`
                : 'Time not selected'
              }
            </span>
          </div>
        </div>

        {/* Service Details */}
        <div className="space-y-4">
        <hr className="border-border mb-4" />
          <span className="font-bold text-foreground">Overview</span>
          {state.guests.map((guest) =>
            guest.services.map((service, index) => (
              <div key={`${guest.id}-${service.id}`} className="flex justify-between">
                <div>
                  <h4 className="font-medium text-foreground">{service.title}</h4>
                  <p className="text-sm text-muted-foreground">{Math.floor(service.duration / 60)} hrs, {service.duration % 60} mins</p>
                  {state.bookingType === 'group' && (
                    <p className="text-xs text-muted-foreground">for {guest.name}</p>
                  )}
                </div>
                <span className="font-medium text-foreground">ZMK {service.price}</span>
              </div>
            ))
          )}
          
          <hr className="border-border" />
          
          {/* Total */}
          <div className="space-y-2">
            <div className="flex justify-between text-lg font-semibold">
              <span className="text-foreground">Total</span>
              <span className="text-foreground">ZMW {totalAmount}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Pay now</span>
              <span>ZMW {paymentAmount}</span>
            </div>
            {remainingAmount > 0 && (
              <div className="flex justify-between text-muted-foreground">
                <span>Pay at venue</span>
                <span>ZMW {remainingAmount}</span>
              </div>
            )}
          </div>
          
          <hr className="border-border" />
        </div>

       

        {/* Payment Method */}
        <div className="space-y-4">
          <h4 className="text-foreground font-medium">Payment method</h4>
          <div className="flex items-center space-x-3 p-4 border border-border rounded-xl">
            <div className="w-10 h-8 bg-muted rounded flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <span className="text-foreground">
              {selectedPaymentMethod?.name || 'Pay at venue'}
            </span>
          </div>
        </div>

        {/* Important Info */}
        <div className="space-y-2 pb-10">
          <h4 className="text-foreground font-medium">Important info</h4>
          <p className="text-sm text-muted-foreground">CANCELLATIONS AND RESCHEDULING</p>
        </div>
      </div>

      {/* Bottom Summary & Confirm */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-sm border-t border-border p-4">
        <div className="flex justify-between items-center mb-3">
          <div>
            <p className="text-lg font-semibold text-foreground">ZMK {getTotalPrice()}</p>
            <p className="text-sm text-muted-foreground">{getTotalServices()} service{getTotalServices() !== 1 ? 's' : ''} • {Math.floor(getTotalDuration() / 60)} hrs, {getTotalDuration() % 60} mins</p>
          </div>
          <Button 
            onClick={handleConfirmBooking}
            size="lg"
            className="bg-foreground text-background hover:bg-foreground/90 px-8"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  );
}