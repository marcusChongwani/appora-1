import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar,Phone, MapPin } from "lucide-react";

interface UpcomingAppointmentProps {
  businessName: string;
  serviceName: string;
  time: string;
  duration: string;
  price: string;
  serviceType: string;
  image: string;
  hoursUntil: number;
}

export const UpcomingAppointment = ({
  businessName,
  serviceName,
  time,
  duration,
  price,
  serviceType,
  image,
  hoursUntil
}: UpcomingAppointmentProps) => {
  return (
    <Card className="overflow-hidden">
      <div className="relative">
        <div className="aspect-[16/9] overflow-hidden">
          <img 
            src={image} 
            alt={serviceName}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="p-4 text-white w-full">
            <div className="text-sm opacity-90 mb-1">In {hoursUntil} hours</div>
            <h2 className="text-xl font-bold">{serviceName}</h2>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="text-lg font-semibold mb-2">{time}</div>
        <div className="text-muted-foreground text-sm mb-4">
          {duration} • {price} • {serviceType}
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1">
            <Phone className="w-4 h-4 mr-2" />
            Call business
          </Button>
          
        </div>
      </div>
    </Card>
  );
};