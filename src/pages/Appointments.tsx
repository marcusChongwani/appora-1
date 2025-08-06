import { ArrowLeft, Phone,Calendar, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HomeNavigation } from "@/components/HomeNavigation";
export default function Appointments() {
  const navigate = useNavigate();
  const upcomingAppointments = [{
    id: 1,
    serviceName: "Crown Your Mane",
    businessName: "Elegant Beauty Salon",
    time: "Today at 9:50 am",
    duration: "2 hrs, 30 mins",
    price: "ZMK 200",
    serviceType: "Two Strand Twists",
    status: "In progress",
    image: "https://i.ytimg.com/vi/ODg3tsAJzws/maxresdefault.jpg"
  }];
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
            <Badge
              variant="secondary"
              className="w-6 h-6 flex items-center justify-center rounded-full bg-primary text-primary-foreground p-0"
              style={{ minWidth: "1.5rem", minHeight: "1.5rem" }}
            >
              1
            </Badge>
          </div>

          {upcomingAppointments.map(appointment => <Card key={appointment.id} className="overflow-hidden">
              <div className="relative">
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={appointment.image} alt={appointment.serviceName} className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-4 text-white w-full">
                    <div className="text-sm opacity-90 mb-1">{appointment.status}</div>
                    <h3 className="text-xl font-bold">{appointment.serviceName}</h3>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="text-lg font-semibold mb-2">{appointment.time}</div>
                <div className="text-muted-foreground text-sm mb-4">
                  {appointment.duration} • {appointment.price} • {appointment.serviceType}
                </div>
                
                <div className="flex items-center justify-center">
                  
                    <Phone className="w-5 h-5 text-primary" />
                 
                  <Button variant="outline" className="border-none ">Call Business</Button>
                </div>
              </div>
            </Card>)}
        </div>

        {/* Past Section */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Past</h2>
          <div className="text-center py-8">
            <p className="text-muted-foreground">You have no past activity</p>
          </div>
        </div>
      </div>

      <HomeNavigation />
    </div>;
}