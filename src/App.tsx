import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { BookingProvider } from "@/contexts/BookingContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { AuthDrawer } from "@/components/AuthDrawer";
import { useDisableSwipeBack } from "@/hooks/use-disable-swipe-back";

import Index from "./pages/Index";
import BusinessDetails from "./pages/BusinessDetails";
import BookingOptions from "./pages/BookingOptions";
import BookingServices from "./pages/BookingServices";
import BookingGuests from "./pages/BookingGuests";
import BookingDateTime from "./pages/BookingDateTime";
import BookingConfirmation from "./pages/BookingConfirmation";
import BookingSuccess from "./pages/BookingSuccess";
import Appointments from "./pages/Appointments";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import BookingPayment from "./pages/BookingPayment";

const queryClient = new QueryClient();

const App = () => {
  // Disable swipe back gesture
  useDisableSwipeBack();

  useEffect(() => {
    // Register service worker for PWA
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('SW registered: ', registration);
          })
          .catch((registrationError) => {
            console.log('SW registration failed: ', registrationError);
          });
      });
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <BookingProvider>
            <Toaster />
            <Sonner />
            <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/business/:id" element={<BusinessDetails />} />
            <Route path="/booking/options" element={<BookingOptions />} />
            <Route path="/booking/services" element={<BookingServices />} />
            <Route path="/booking/guests" element={<BookingGuests />} />
            <Route path="/booking/datetime" element={<BookingDateTime />} />
             <Route path="/booking/confirmation" element={<BookingConfirmation />} />
             <Route path="/booking/payment" element={<BookingPayment />} />
            <Route path="/booking/success" element={<BookingSuccess />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/profile" element={<Profile />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <AuthDrawer />
          </BookingProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
