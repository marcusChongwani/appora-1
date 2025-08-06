import { Button } from "@/components/ui/button";
import { ArrowLeft, X, Plus, MoreVertical } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "@/contexts/BookingContext";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function BookingGuests() {
  const navigate = useNavigate();
  const { state, addGuest, removeGuest, getTotalPrice, getTotalDuration, getTotalServices, resetBooking } = useBooking();

  const handleBackOrClose = () => {
    resetBooking();
    navigate('/');
  };

  const handleAddGuest = () => {
    const guestNumber = state.guests.length;
    const guestId = addGuest(`Guest ${guestNumber}`);
    
    // Navigate to services selection for the new guest
    navigate(`/booking/services?type=group&guestId=${guestId}&isNew=true`);
  };

  const handleEditGuest = (guestId: string) => {
    navigate(`/booking/services?type=group&guestId=${guestId}`);
  };

  const handleRemoveGuest = (guestId: string) => {
    if (guestId !== 'me') {
      removeGuest(guestId);
    }
  };

  const handleContinue = () => {
    navigate('/booking/datetime');
  };

  const totalPrice = `ZMK ${getTotalPrice()}`;
  const totalDuration = getTotalDuration();
  const totalServicesCount = getTotalServices();
  const formattedDuration = `${Math.floor(totalDuration / 60)} hrs, ${totalDuration % 60} mins`;

  return (
    <div className="min-h-screen bg-background pb-24">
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
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Add guests and services
        </h1>
        
        <p className="text-muted-foreground mb-8">
          Book a group appointment for up to 6 guests
        </p>

        {/* Guests List */}
        <div className="space-y-4 mb-8">
          {state.guests.map((guest) => (
            <div key={guest.id} className="flex items-center justify-between py-4 bg-background">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-primary/40"></div>
                </div>
                <div>
                  <p className="font-medium text-foreground">{guest.name}</p>
                  {guest.services.length > 0 ? (
                    <div className="text-sm text-muted-foreground">
                      {guest.services.length === 1 ? (
                        guest.services[0].title
                      ) : (
                        `${guest.services.length} services selected`
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No services selected</p>
                  )}
                </div>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-2">
                    <MoreVertical className="w-5 h-5 text-muted-foreground" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleEditGuest(guest.id)}>
                    Edit services
                  </DropdownMenuItem>
                  {guest.id !== 'me' && (
                    <DropdownMenuItem 
                      onClick={() => handleRemoveGuest(guest.id)}
                      className="text-destructive"
                    >
                      Remove guest
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))}
        </div>

        {/* Add Guest Button */}
        {state.guests.length < 6 && (
          <button
            onClick={handleAddGuest}
            className="flex items-center gap-3 p-4 border border-dashed border-border rounded-xl w-full hover:bg-accent/50 transition-colors"
          >
            <div className="w-8 h-8 rounded-full border-2 border-muted-foreground flex items-center justify-center">
              <Plus className="w-4 h-4 text-muted-foreground" />
            </div>
            <span className="text-muted-foreground font-medium">Add guest</span>
          </button>
        )}
      </div>

      {/* Continue Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-glass border-t border-border p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-foreground">
              from {totalPrice}
            </p>
            <p className="text-xs text-muted-foreground">
              {totalServicesCount} service{totalServicesCount > 1 ? 's' : ''} • {formattedDuration}
            </p>
          </div>
          
          <Button 
            onClick={handleContinue}
            size="lg"
            className="min-w-[120px] bg-foreground text-background hover:bg-foreground/90"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}