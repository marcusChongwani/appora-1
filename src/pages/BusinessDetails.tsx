import { BusinessHeader } from "@/components/BusinessHeader";
import { BusinessInfo } from "@/components/BusinessInfo";
import { ServiceSection } from "@/components/ServiceSection";
import { OpeningHours } from "@/components/OpeningHours";
import { BookingFooter } from "@/components/BookingFooter";
import { useNavigate } from "react-router-dom";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { businessConfig } from "@/data/businessConfig";
export default function BusinessDetails() {
  const navigate = useNavigate();
  const handleBookService = (serviceId: string) => {
    console.log("Booking service:", serviceId);
    navigate('/booking/options');
  };
  const handleBookNow = () => {
    navigate('/booking/options');
  };
  return <div className="min-h-screen bg-background">
      <div className="relative">
        <BusinessHeader 
          businessName={businessConfig.name} 
          onBack={() => window.history.back()} 
          onShare={() => console.log("Share clicked")} 
          onFavorite={() => console.log("Favorite clicked")} 
          variant="transparent" 
        />
        
        {/* Full-width image carousel */}
        <div className="relative">
          <Carousel className="w-full">
            <CarouselContent>
              {businessConfig.photos.map((photo) => (
                <CarouselItem key={photo.id}>
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="aspect-[4/3] w-full object-cover rounded-none"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          
          {/* Page indicator */}
          <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded-full text-sm">
            1/{businessConfig.photos.length}
          </div>
        </div>
      </div>

      <div className=" pb-24 space-y-6 px-[16px]">
        <BusinessInfo 
          businessName={businessConfig.name}
          rating={businessConfig.rating}
          reviewCount={businessConfig.reviewCount}
          address={businessConfig.address}
          status={businessConfig.status}
          nextOpenTime={businessConfig.nextOpenTime}
        />

        <ServiceSection 
          serviceCategories={businessConfig.serviceCategories} 
          onServiceSelect={handleBookService}
          isBusinessDetailsPage={true}
        />

        <OpeningHours hours={businessConfig.openingHours} />
      </div>

      <BookingFooter servicesCount={businessConfig.totalServicesCount} onBookNow={handleBookNow} />
    </div>;
}