import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface BusinessCardProps {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  location: string;
  category: string;
  image: string;
}

export const BusinessCard = ({ 
  id, 
  name, 
  rating, 
  reviewCount, 
  location, 
  category, 
  image 
}: BusinessCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      className=" cursor-pointer transition-all duration-200  active:scale-95"
      onClick={() => navigate(`/business/${id}`)}
    >
      <div className="aspect-[4/3]  rounded-md">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover  rounded-md"
        />
      </div>
      <div className="">
        <h3 className="font-semibold text-md text-foreground truncate">{name}</h3>
        <div className="flex items-center gap-1 mt-1">
          <MapPin className="w-3 h-3 text-muted-foreground" />
          <span className="text-xs text-muted-foreground truncate">{location}</span>
        </div>
        <Badge variant="secondary" className="mt-2 text-xs">
          {category}
        </Badge>
      </div>
    </div>
  );
};