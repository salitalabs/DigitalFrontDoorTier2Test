import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-hvac.jpg";

export const CTABanner = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Get The Best Heating & Air Conditioning Services
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            24/7 emergency service, expert installations, and reliable maintenance. Contact us today for a free consultation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="xl"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-xl text-lg"
              asChild
            >
              <a href="tel:+19085551234">
                <Phone className="mr-2 h-5 w-5" />
                Get Estimate
              </a>
            </Button>

            <Button
              size="xl"
              variant="outline"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm"
              asChild
            >
              <a href="#services">View Services</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

