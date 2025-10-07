import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-hvac.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-[650px] md:min-h-[700px] flex items-center">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/70" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4 py-24 md:py-32">
        <div className="max-w-3xl animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-tight drop-shadow-lg">
            Summit Heating & Cooling
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white/95 mb-7 leading-tight drop-shadow-md">
            New Jersey's Trusted HVAC Experts
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
            24/7 Emergency Service • Expert Oil to Gas Conversions • Serving NJ Families Since 1995
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button 
              variant="hero" 
              size="xl"
              asChild
              className="text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <a href="tel:+19085551234">
                <Phone className="mr-2 h-5 w-5" />
                Call Now: (908) 555-1234
              </a>
            </Button>
            
            <Button 
              variant="outline" 
              size="xl"
              className="bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white backdrop-blur-sm hover:scale-105 transition-all duration-300"
              asChild
            >
              <a href="#services">
                Our Services
              </a>
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-6 text-white/90">
            <div className="flex items-center gap-2 group">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm md:text-base font-medium group-hover:text-white transition-colors">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2 group">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm md:text-base font-medium group-hover:text-white transition-colors">Same-Day Service Available</span>
            </div>
            <div className="flex items-center gap-2 group">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm md:text-base font-medium group-hover:text-white transition-colors">100% Satisfaction Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
