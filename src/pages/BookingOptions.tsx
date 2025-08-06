import { Button } from "@/components/ui/button";
import { ArrowLeft, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useBooking } from "@/contexts/BookingContext";
import CancellationDrawer from "@/components/CancellationDrawer";

export default function BookingOptions() {
  const navigate = useNavigate();
  const { state, resetBooking } = useBooking();
  const [showCancellationDrawer, setShowCancellationDrawer] = useState(false);

  // Check for existing booking data on mount
  useEffect(() => {
    const hasExistingServices = state.guests.some(guest => guest.services.length > 0);
    if (hasExistingServices) {
      setShowCancellationDrawer(true);
    }
  }, [state.guests]);

  const handleBackOrClose = () => {
    const hasExistingServices = state.guests.some(guest => guest.services.length > 0);
    if (hasExistingServices) {
      setShowCancellationDrawer(true);
    } else {
      navigate(-1);
    }
  };

  const handleCancelConfirm = () => {
    resetBooking();
    setShowCancellationDrawer(false);
  };

  const handleIndividualBooking = () => {
    navigate('/booking/services?type=individual&guest=me');
  };

  const handleGroupBooking = () => {
    navigate('/booking/services?type=group&guest=me');
  };

  return (
    <div className="min-h-screen bg-background">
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
      <div className="p-4 ">
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Choose an option
        </h1>

        <div className="space-y-4 mt-8">
          <h2 className="text-lg font-medium text-foreground ">Book</h2>
          
          {/* Individual Appointment */}
          <button
            onClick={handleIndividualBooking}
            className="w-full p-6 border border-border rounded-2xl bg-background hover:bg-accent/50 transition-colors text-left"
          >
            <h3 className="font-medium text-foreground mb-1">
              Book an appointment
            </h3>
            <p className="text-sm text-muted-foreground">
              Schedule services for yourself
            </p>
          </button>

          {/* Group Appointment */}
          <button
            onClick={handleGroupBooking}
            className="w-full p-6 border border-border rounded-2xl bg-background hover:bg-accent/50 transition-colors text-left"
          >
            <h3 className="font-medium text-foreground mb-1">
              Group appointment
            </h3>
            <p className="text-sm text-muted-foreground">
              For yourself and others
            </p>
          </button>
        </div>
      </div>

      <CancellationDrawer
        open={showCancellationDrawer}
        onOpenChange={setShowCancellationDrawer}
        onConfirm={handleCancelConfirm}
      />
    </div>
  );
}