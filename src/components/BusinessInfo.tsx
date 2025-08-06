import { Star, MapPin, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
interface BusinessInfoProps {
  businessName: string;
  rating: number;
  reviewCount: number;
  address: string;
  status: "open" | "closed";
  nextOpenTime?: string;
  imageUrl?: string;
}
export const BusinessInfo = ({
  businessName,
  rating,
  reviewCount,
  address,
  status,
  nextOpenTime,
  imageUrl
}: BusinessInfoProps) => {
  return <div className="relative">
      {/* Hero Image */}
      

      {/* Business Details */}
      <div className="px-0 mt-4 bg-zinc-50/[0.03] py-2">
        <h1 className="text-xl font-bold text-foreground mb-2">
          {businessName}
        </h1>
        
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-sm">{rating}</span>
            <span className="text-sm text-muted-foreground">({reviewCount})</span>
          </div>
        </div>

        <div className="flex items-start gap-2 mb-3">
          
          <span className="text-sm text-muted-foreground">{address}</span>
        </div>

        <div className="flex items-center gap-2">
          
          <span className={`text-sm font-medium ${status === 'open' ? 'text-green-600' : 'text-red-600'}`}>
            {status === 'open' ? 'Open' : 'Closed'}
          </span>
          {nextOpenTime && <span className="text-sm text-muted-foreground">
              - {nextOpenTime}
            </span>}
        </div>
      </div>
    </div>;
};