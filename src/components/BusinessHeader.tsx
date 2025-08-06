import { ArrowLeft, Share, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BusinessHeaderProps {
  businessName: string;
  onBack?: () => void;
  onShare?: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
  variant?: "default" | "transparent";
}

export const BusinessHeader = ({ 
  businessName, 
  onBack, 
  onShare, 
  onFavorite, 
  isFavorite = false,
  variant = "default"
}: BusinessHeaderProps) => {
  const isTransparent = variant === "transparent";
  
  return (
    <div className={`absolute top-0 left-0 right-0 z-50 px-4 py-3 ${isTransparent ? '' : 'sticky bg-background/80 backdrop-blur-glass border-b border-border'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onBack}
            className={`rounded-full ${isTransparent ? 'bg-black/20 backdrop-blur-sm text-white hover:bg-black/30' : ''}`}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          {!isTransparent && <h1 className="text-lg font-semibold truncate">{businessName}</h1>}
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onShare}
            className={`rounded-full ${isTransparent ? 'bg-black/20 backdrop-blur-sm text-white hover:bg-black/30' : ''}`}
          >
            <Share className="h-5 w-5" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onFavorite}
            className={`rounded-full ${isTransparent ? 'bg-black/20 backdrop-blur-sm text-white hover:bg-black/30' : ''}`}
          >
            <Heart 
              className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} 
            />
          </Button>
        </div>
      </div>
    </div>
  );
};