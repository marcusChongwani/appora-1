import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

interface BookingFooterProps {
  servicesCount: number;
  onBookNow?: () => void;
}

export const BookingFooter = ({ servicesCount, onBookNow }: BookingFooterProps) => {
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (servicesCount > 0) {
      setIsUpdating(true);
      const timer = setTimeout(() => setIsUpdating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [servicesCount]);

  return (
    <div className="sticky bottom-0 z-50    p-4">
      <div className="flex items-center justify-between gap-4">
        
        
        {onBookNow ? (
          <Button 
            onClick={onBookNow}
            size="lg"
            className="backdrop-blur-glass w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft"
            disabled={isUpdating}
          >
            {isUpdating ? "Saving..." : "Book now"}
          </Button>
        ) : (
          <Link to="/booking/options" className="w-full">
            <Button 
              size="lg"
              className="shadow-xl backdrop-blur-glass w-full bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={isUpdating}
            >
              {isUpdating ? "Saving..." : "Book now"}
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};