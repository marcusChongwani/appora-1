import { Card } from "@/components/ui/card";

interface OpeningHour {
  day: string;
  hours: string;
  isToday?: boolean;
  isClosed?: boolean;
}

interface OpeningHoursProps {
  hours: OpeningHour[];
}

export const OpeningHours = ({ hours }: OpeningHoursProps) => {
  return (
    <Card className="glass border-border/50 p-4">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Opening times
      </h2>
      
      <div className="space-y-3">
        {hours.map((hour, index) => (
          <div 
            key={index}
            className={`flex items-center justify-between py-1 ${
              hour.isToday ? 'font-medium' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <div 
                className={`w-3 h-3 rounded-full ${
                  hour.isClosed 
                    ? 'bg-muted-foreground/30' 
                    : hour.isToday 
                      ? 'bg-green-500' 
                      : 'bg-green-500'
                }`} 
              />
              <span className={`text-sm ${
                hour.isToday ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {hour.day}
              </span>
            </div>
            
            <span className={`text-sm ${
              hour.isClosed 
                ? 'text-muted-foreground' 
                : hour.isToday 
                  ? 'text-foreground font-medium' 
                  : 'text-foreground'
            }`}>
              {hour.hours}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};