import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

interface CancellationDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export default function CancellationDrawer({ 
  open, 
  onOpenChange, 
  onConfirm 
}: CancellationDrawerProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className="text-center">
          <DrawerTitle>Cancel booking?</DrawerTitle>
          <DrawerDescription>
            Are you sure you want to leave? All your selections will be lost.
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="flex flex-col gap-2">
          <Button 
            variant="destructive" 
            onClick={onConfirm}
            className="w-full"
          >
            Yes, I do
          </Button>
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)}
            className="w-full"
          >
            No
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}