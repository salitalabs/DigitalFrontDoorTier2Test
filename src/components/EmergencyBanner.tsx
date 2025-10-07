import { useState } from "react";
import { X, Phone, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const EmergencyBanner = () => {
  const [isVisible, setIsVisible] = useState(true); // Always show on page load
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  const handleDismiss = () => {
    setIsAnimatingOut(true);
    // Wait for animation to complete before hiding
    setTimeout(() => {
      setIsVisible(false);
      // Dispatch custom event to notify other components
      window.dispatchEvent(new Event("emergency-banner-dismissed"));
    }, 300); // Match transition duration
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 bg-navy text-white py-3 px-4 shadow-lg transition-all duration-300 ${
      isAnimatingOut ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'
    }`}>
      <div className="container mx-auto">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-accent" />
            <span className="font-bold text-sm sm:text-base whitespace-nowrap">
              🚨 24/7 Emergency Services • 45-Min Avg Arrival • Call Now for Urgent Support
            </span>
          </div>
          
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button
              variant="default"
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold shadow-md whitespace-nowrap"
              asChild
            >
              <a href="tel:+17325550123" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                (732) 555-0123
              </a>
            </Button>
            
            <button
              onClick={handleDismiss}
              className="text-white/80 hover:text-white transition-colors p-1 flex-shrink-0"
              aria-label="Dismiss banner"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

