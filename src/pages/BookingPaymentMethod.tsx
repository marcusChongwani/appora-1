import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "@/contexts/BookingContext";
import { businessConfig, PaymentMethod, calculatePaymentAmount, getPaymentDescription } from "@/data/businessConfig";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ArrowLeft } from "lucide-react";
import { BookingFooter } from "@/components/BookingFooter";

export default function BookingPaymentMethod() {
  const navigate = useNavigate();
  const { state, updatePaymentMethod, getTotalPrice } = useBooking();
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<string>(
    state.selectedPaymentMethodId || businessConfig.paymentMethods.find(pm => pm.isDefault)?.id || ''
  );

  const totalAmount = getTotalPrice();

  const handlePaymentMethodSelect = (paymentMethodId: string) => {
    setSelectedPaymentMethodId(paymentMethodId);
    updatePaymentMethod(paymentMethodId);
  };

  const handleContinue = () => {
    if (selectedPaymentMethodId) {
      navigate('/booking/confirmation');
    }
  };

  const handleBack = () => {
    navigate('/booking/datetime');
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
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-semibold text-foreground">Payment Method</h1>
      </div>

      {/* Payment Methods */}
      <div className="p-4 space-y-4">
        <div className="space-y-3">
          {businessConfig.paymentMethods.map((paymentMethod: PaymentMethod) => {
            const isSelected = selectedPaymentMethodId === paymentMethod.id;
            const paymentAmount = calculatePaymentAmount(totalAmount, paymentMethod);
            const paymentDesc = getPaymentDescription(totalAmount, paymentMethod);

            return (
              <Card
                key={paymentMethod.id}
                className={`p-4 cursor-pointer transition-all ${
                  isSelected 
                    ? 'ring-2 ring-primary border-primary bg-primary/5' 
                    : 'border-border/50 hover:border-border'
                }`}
                onClick={() => handlePaymentMethodSelect(paymentMethod.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected 
                          ? 'border-primary bg-primary' 
                          : 'border-muted-foreground/30'
                      }`}>
                        {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
                      </div>
                      <h3 className="font-medium text-foreground">{paymentMethod.name}</h3>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3 ml-8">
                      {paymentMethod.description}
                    </p>

                    <div className="ml-8">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Amount to pay now:</span>
                        <span className="font-medium text-foreground">
                          {paymentAmount > 0 ? paymentDesc : 'ZMW 0'}
                        </span>
                      </div>
                      
                      {paymentMethod.type !== 'pay_at_venue' && paymentMethod.type !== 'full_payment' && (
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-sm text-muted-foreground">Remaining at venue:</span>
                          <span className="text-sm text-muted-foreground">
                            ZMW {totalAmount - paymentAmount}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="pt-4">
          <Card className="p-4 bg-muted/30">
            <h3 className="font-medium text-foreground mb-2">Total Service Cost</h3>
            <div className="text-2xl font-bold text-foreground">ZMW {totalAmount}</div>
          </Card>
        </div>
      </div>

      <BookingFooter
        servicesCount={state.guests.reduce((total, guest) => total + guest.services.length, 0)}
        onBookNow={handleContinue}
      />
    </div>
  );
}