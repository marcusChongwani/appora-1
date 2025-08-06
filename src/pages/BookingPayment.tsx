import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "@/contexts/BookingContext";
import { businessConfig, getPaymentMethodById, calculatePaymentAmount } from "@/data/businessConfig";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Smartphone, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function BookingPayment() {
  const navigate = useNavigate();
  const { state, getTotalPrice } = useBooking();
  const { toast } = useToast();
  
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedProvider, setSelectedProvider] = useState<"mtn" | "airtel">("mtn");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const totalAmount = getTotalPrice();
  const paymentMethod = getPaymentMethodById(state.selectedPaymentMethodId || "");
  const paymentAmount = paymentMethod ? calculatePaymentAmount(totalAmount, paymentMethod) : 0;

  const handlePayment = async () => {
    if (!phoneNumber) {
      toast({
        title: "Phone number required",
        description: "Please enter your mobile money phone number",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulate random success/failure for demo
      const isSuccess = Math.random() > 0.3; // 70% success rate
      
      if (isSuccess) {
        toast({
          title: "Payment successful!",
          description: "Your booking has been confirmed.",
        });
        // Don't reset booking state here - let success page handle it
        navigate('/booking/success');
      } else {
        throw new Error("Payment failed");
      }
    } catch (error) {
      toast({
        title: "Payment failed",
        description: "Please try again or contact support if the problem persists.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBack = () => {
    navigate('/booking/confirmation');
  };

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digits
    const cleaned = value.replace(/\D/g, '');
    // Format as +260 XX XXX XXXX
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 6) return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
    if (cleaned.length <= 9) return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 10)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 border-b border-border/50">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleBack}
          className="p-2"
          disabled={isProcessing}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-semibold text-foreground">Payment</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Payment Summary */}
        <Card className="p-4">
          <h3 className="font-medium text-foreground mb-2">Payment Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment method:</span>
              <span className="font-medium">{paymentMethod?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount to pay:</span>
              <span className="font-semibold text-lg">ZMW {paymentAmount}</span>
            </div>
            {paymentMethod && paymentMethod.type !== 'full_payment' && paymentMethod.type !== 'pay_at_venue' && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Remaining at venue:</span>
                <span className="text-muted-foreground">ZMW {totalAmount - paymentAmount}</span>
              </div>
            )}
          </div>
        </Card>

        {/* Mobile Money Provider Selection */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Select Mobile Money Provider</Label>
          <div className="grid grid-cols-2 gap-3">
            <Card 
              className={`p-4 cursor-pointer transition-all ${
                selectedProvider === 'mtn' 
                  ? 'ring-2 ring-primary border-primary bg-primary/5' 
                  : 'border-border/50 hover:border-border'
              }`}
              onClick={() => setSelectedProvider('mtn')}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center">
                  <Smartphone className="h-4 w-4 text-white" />
                </div>
                <span className="font-medium">MTN Mobile Money</span>
              </div>
            </Card>
            
            <Card 
              className={`p-4 cursor-pointer transition-all ${
                selectedProvider === 'airtel' 
                  ? 'ring-2 ring-primary border-primary bg-primary/5' 
                  : 'border-border/50 hover:border-border'
              }`}
              onClick={() => setSelectedProvider('airtel')}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
                  <Smartphone className="h-4 w-4 text-white" />
                </div>
                <span className="font-medium">Airtel Money</span>
              </div>
            </Card>
          </div>
        </div>

        {/* Phone Number Input */}
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm font-medium">
            {selectedProvider === 'mtn' ? 'MTN' : 'Airtel'} Phone Number
          </Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
              +260
            </span>
            <Input
              id="phone"
              type="tel"
              placeholder="XX XXX XXXX"
              value={phoneNumber}
              onChange={handlePhoneChange}
              className="pl-16"
              disabled={isProcessing}
              maxLength={12}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Enter your {selectedProvider === 'mtn' ? 'MTN Mobile Money' : 'Airtel Money'} number
          </p>
        </div>

        {/* Payment Instructions */}
        <Card className="p-4 bg-muted/30">
          <h4 className="font-medium mb-2">Payment Instructions</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Ensure you have sufficient balance in your mobile money account</li>
            <li>• You will receive a payment prompt on your phone</li>
            <li>• Enter your mobile money PIN to complete the payment</li>
            <li>• Keep your phone nearby during the payment process</li>
          </ul>
        </Card>

        {/* Pay Button */}
        <Button 
          onClick={handlePayment} 
          className="w-full"
          disabled={!phoneNumber || isProcessing}
          size="lg"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing Payment...
            </>
          ) : (
            `Pay ZMW ${paymentAmount}`
          )}
        </Button>

        {isProcessing && (
          <Card className="p-4 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-3">
              <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
              <div>
                <p className="font-medium text-blue-900">Processing your payment</p>
                <p className="text-sm text-blue-700">Please check your phone and enter your PIN when prompted</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}