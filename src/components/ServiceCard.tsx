import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import { useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
} from "@/components/ui/drawer";

interface ServiceCardProps {
  title: string;
  duration: string;
  price: string;
  description?: string;
  isSelected?: boolean;
  onToggle?: () => void;
  onBook?: () => void;
}

export const ServiceCard = ({
  title,
  duration,
  price,
  description,
  isSelected,
  onToggle,
  onBook
}: ServiceCardProps) => {
  const [showDrawer, setShowDrawer] = useState(false);

  const handleBook = () => {
    if (onBook) {
      onBook();
    }
  };

  const handleInfoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDrawer(true);
  };

  return (
    <>
      <div 
        className="relative bg-card border border-border rounded-xl p-4 transition-all hover:shadow-sm cursor-pointer h-[140px] flex flex-col"
        onClick={onToggle}
      >
        {/* Info button */}
        <button 
          onClick={handleInfoClick}
          className="absolute top-3 right-3 w-6 h-6 bg-muted/50 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
        >
          <Info className="w-3.5 h-3.5" />
        </button>

        <div className="pr-8 flex-1 flex flex-col">
          <h3 className="text-foreground font-medium text-base mb-2 line-clamp-2 leading-tight">
            {title}
          </h3>
          
          <p className="text-muted-foreground text-sm mb-auto">
            {duration}
          </p>
          
          <p className="absolute bottom-0 bg-gray-200 rounded-tr-md rounded-bl-md p-1 left-0 text-foreground font-semibold text-sm">
            K{price}
          </p>
        </div>

        {/* Selection indicator */}
        {onToggle && (
          <div className={`absolute bottom-3 right-3 w-5 h-5 rounded-full border-2 transition-all ${
            isSelected 
              ? 'bg-foreground border-foreground' 
              : 'border-muted-foreground/30'
          }`}>
            {isSelected && (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-2 h-2 bg-background rounded-full" />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Service Details Drawer */}
      <Drawer open={showDrawer} onOpenChange={setShowDrawer}>
        <DrawerContent>
          <DrawerHeader className="text-left">
            <DrawerTitle className="text-xl font-semibold">{title}</DrawerTitle>
            <DrawerDescription className="text-muted-foreground">
              {duration}
            </DrawerDescription>
          </DrawerHeader>
          
          <div className="px-4 pb-4">
            {description && (
              <p className="text-foreground text-sm mb-4 leading-relaxed">
                {description}
              </p>
            )}
            
            <p className="text-foreground font-semibold text-xl mb-6">
              K{price}
            </p>
          </div>

          <DrawerFooter>
            {onBook ? (
              <Button 
                onClick={handleBook} 
                className="w-full bg-foreground text-background hover:bg-foreground/90"
              >
                Book Now
              </Button>
            ) : (
              <Link 
                to="/booking/options"
                className="inline-flex items-center justify-center w-full rounded-lg text-sm font-medium h-10 bg-foreground text-background hover:bg-foreground/90 transition-colors"
              >
                Book Now
              </Link>
            )}
            <Button 
              variant="outline" 
              onClick={() => setShowDrawer(false)}
              className="w-full"
            >
              Close
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
};