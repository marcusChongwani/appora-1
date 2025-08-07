import { useState, useEffect } from "react";
import { ArrowLeft, Phone, Calendar, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HomeNavigation } from "@/components/HomeNavigation";
import { getUpcomingBookings, getPastBookings, formatBookingTime, formatDuration, type StoredBooking } from "@/utils/bookingStorage";
import { businessConfig } from "@/data/businessConfig";
export default function Appointments() {
  const navigate = useNavigate();
  const [upcomingBookings, setUpcomingBookings] = useState<StoredBooking[]>([]);
  const [pastBookings, setPastBookings] = useState<StoredBooking[]>([]);

  // Load bookings from localStorage
  useEffect(() => {
    const loadBookings = () => {
      console.log('Loading bookings from localStorage...');
      const upcoming = getUpcomingBookings();
      const past = getPastBookings();
      console.log('Upcoming bookings:', upcoming);
      console.log('Past bookings:', past);
      console.log('Raw localStorage data:', localStorage.getItem('lovable_bookings'));
      
      setUpcomingBookings(upcoming);
      setPastBookings(past);
    };

    loadBookings();
    
    // Refresh bookings every minute to update status based on time
    const interval = setInterval(loadBookings, 60000);
    return () => clearInterval(interval);
  }, []);

  const renderBookingCard = (booking: StoredBooking) => (
    <Card key={booking.id} className="overflow-hidden">
      <div className="relative">
        <div className="aspect-[16/9] overflow-hidden">
          <img 
            src={booking.businessImage} 
            alt={booking.businessName} 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
          <div className="p-4 text-white w-full">
            <div className="text-sm opacity-90 mb-1">
              {booking.status === 'upcoming' ? 'Upcoming' : 'Completed'}
            </div>
            <h3 className="text-xl font-bold">{booking.services[0]?.title || 'Service'}</h3>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <div className="text-lg font-semibold mb-2">
          {formatBookingTime(booking.date, booking.time)}
        </div>
        <div className="text-muted-foreground text-sm mb-4">
          {formatDuration(booking.duration)} • ZMW {booking.totalPrice}
          {booking.services.length > 1 && ` • ${booking.services.length} services`}
        </div>
        
        {booking.status === 'upcoming' && (
          <div className="flex items-center justify-center">
            <Phone className="w-5 h-5 text-primary" />
            <Button variant="outline" className="border-none">
              Call Business
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
  return <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm  z-10">
        <div className="flex items-center justify-start p-4">
          <h1 className="text-xl font-bold">Appointments</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Upcoming Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-lg font-semibold">Upcoming</h2>
            {upcomingBookings.length > 0 && (
              <Badge
                variant="secondary"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-primary text-primary-foreground p-0"
                style={{ minWidth: "1.5rem", minHeight: "1.5rem" }}
              >
                {upcomingBookings.length}
              </Badge>
            )}
          </div>

          {upcomingBookings.length > 0 ? (
            <div className="space-y-4">
              {upcomingBookings.map(renderBookingCard)}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No upcoming appointments</p>
            </div>
          )}
        </div>

        {/* Past Section */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Past</h2>
          {pastBookings.length > 0 ? (
            <div className="space-y-4">
              {pastBookings.map(renderBookingCard)}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">You have no past activity</p>
            </div>
          )}
        </div>
      </div>

      <HomeNavigation />
    </div>;
}