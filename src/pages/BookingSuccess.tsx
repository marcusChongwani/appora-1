import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin, Settings, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function BookingSuccess() {
  const navigate = useNavigate();
  const handleBack = () => {
    navigate('/');
  };
  return <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative">
        <img src="/lovable-uploads/b7ca91c6-9179-4f11-b0d0-ebb16958a58d.png" alt="Crown Your Mane" className="w-full h-64 object-cover" />
        <div className="absolute top-4 left-4">
          <button onClick={handleBack} className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-3xl font-bold text-white mb-3">Crown Your Mane</h1>
          <div className="inline-flex items-center bg-primary/90 text-primary-foreground px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            <span className="font-medium">Confirmed</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Appointment Time */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-1">Today at 9:00 am</h2>
          <p className="text-muted-foreground">2 hrs, 30 mins duration</p>
        </div>

        {/* Action Items */}
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 rounded-xl bg-card/50 px-0 py-0">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-foreground">Add to calendar</h3>
              <p className="text-sm text-muted-foreground">Set yourself a reminder</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 p-4 rounded-xl bg-card/50 px-0 py-0">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-foreground">Getting there</h3>
              <p className="text-sm text-muted-foreground">19 Cedar Road, Lusaka Central, Lusaka, Lusaka Province</p>
            </div>
          </div>

          

          
        </div>

        {/* Overview */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">Overview</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-medium text-foreground">Two Strand Twists</h4>
                <p className="text-sm text-muted-foreground">2 hrs, 30 mins Midi Twists</p>
              </div>
              <span className="font-semibold text-foreground">ZMK 200</span>
            </div>
            
            <hr className="border-border" />
            
            <div className="flex justify-between">
              <span className="text-lg font-bold text-foreground">Total</span>
              <span className="text-lg font-bold text-foreground">ZMK 200</span>
            </div>
          </div>
        </div>

        {/* Cancellation Policy */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-foreground">Cancellation policy</h3>
          <p className="text-muted-foreground">
            Please avoid cancelling within <span className="font-semibold text-foreground">24 hours</span> of your appointment time
          </p>
        </div>
      </div>
    </div>;
}