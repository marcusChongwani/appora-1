import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { ArrowLeft, X, Calendar as CalendarIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { format, addDays, isAfter, isToday } from "date-fns";
import { useBooking } from "@/contexts/BookingContext";
import { useAuth } from "@/contexts/AuthContext";

const timeSlots = [
  "9:00 am",
  "10:00 am", 
  "10:15 am",
  "10:30 am",
  "10:45 am",
  "11:00 am",
  "11:15 am",
  "11:30 am",
  "11:45 am",
  "12:00 pm",
  "12:15 pm",
  "12:30 pm"
];

export default function BookingDateTime() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated, setShowAuthDrawer } = useAuth();
  const { 
    state, 
    resetBooking, 
    setSelectedDate, 
    setSelectedTime, 
    getTotalPrice, 
    getTotalDuration, 
    getTotalServices 
  } = useBooking();
  
  const { selectedDate, selectedTime } = state;
  const bookingType = searchParams.get('type') || 'individual';

  const handleBackOrClose = () => {
    resetBooking();
    navigate('/');
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setSelectedTime(null); // Reset time selection when date changes
    }
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleContinue = () => {
    if (!isAuthenticated) {
      setShowAuthDrawer(true);
      return;
    }
    navigate('/booking/confirmation');
  };

  const isDateFullyBooked = (date: Date) => {
    // Example: Make Monday fully booked for demo
    return date.getDay() === 1;
  };

  const getAvailableTimeSlots = (date: Date) => {
    if (isDateFullyBooked(date)) return [];
    // For demo, return different slots based on day
    return timeSlots.slice(0, Math.floor(Math.random() * 8) + 4);
  };

  const availableSlots = selectedDate ? getAvailableTimeSlots(selectedDate) : [];
  const isFullyBooked = selectedDate ? isDateFullyBooked(selectedDate) : false;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <button onClick={handleBackOrClose} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <button onClick={handleBackOrClose} className="p-2 -mr-2">
          <X className="w-6 h-6 text-foreground" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h1 className="text-2xl font-semibold text-foreground mb-8">
          Select date & time
        </h1>

        {/* Calendar Section */}
        <div className="mb-8">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
            <Calendar
              mode="single"
              selected={selectedDate || undefined}
              onSelect={handleDateSelect}
              disabled={(date) => 
                date < new Date() || 
                (!isToday(date) && !isAfter(date, new Date()))
              }
              className="w-full pointer-events-auto"
              classNames={{
                months: "flex w-full flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                month: "space-y-4 w-full flex flex-col",
                caption: "flex justify-center pt-1 relative items-center",
                caption_label: "text-lg font-semibold text-foreground",
                table: "w-full border-collapse space-y-1",
                head_row: "flex w-full",
                head_cell: "text-muted-foreground rounded-md w-full font-medium text-sm flex-1 text-center",
                row: "flex w-full mt-2",
                cell: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 flex-1",
                day: "h-12 w-full p-0 font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground rounded-lg transition-colors",
                day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                day_today: "bg-accent text-accent-foreground",
                day_outside: "text-muted-foreground opacity-50",
                day_disabled: "text-muted-foreground opacity-50",
                day_hidden: "invisible",
              }}
            />
          </div>
        </div>

        {/* Time Slots Section */}
        {selectedDate && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Available times for {format(selectedDate, "EEEE, MMMM d")}
            </h3>
            
            {isFullyBooked ? (
              <div className="text-center py-12 bg-card border border-border rounded-2xl">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <CalendarIcon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Fully booked on this date
                </h3>
                <p className="text-muted-foreground mb-8">
                  Available from {format(addDays(selectedDate, 1), "EEE, d MMM")}
                </p>
                
                <div className="space-y-3 max-w-sm mx-auto">
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setSelectedDate(addDays(selectedDate, 1))}
                  >
                    Go to next available date
                  </Button>
                  <Button variant="outline" className="w-full">
                    Join waitlist
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {availableSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    className={`p-4 text-center border border-border rounded-xl transition-colors ${
                      selectedTime === time
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card hover:bg-accent/50'
                    }`}
                  >
                    <span className="font-medium">{time}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Continue Button */}
      {selectedTime && selectedDate && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-glass border-t border-border p-4">
          <div className="flex justify-between items-center mb-3">
            <div>
              <p className="text-lg font-semibold text-foreground">ZMK {getTotalPrice()}</p>
              <p className="text-sm text-muted-foreground">
                {format(selectedDate, "EEE, MMM d")} at {selectedTime} • {getTotalServices()} service{getTotalServices() !== 1 ? 's' : ''} • {Math.floor(getTotalDuration() / 60)} hrs, {getTotalDuration() % 60} mins
              </p>
            </div>
            <Button 
              onClick={handleContinue}
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 px-8"
            >
              Continue
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}