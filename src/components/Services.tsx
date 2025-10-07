import { Link } from "react-router-dom";
import { Flame, Wind, Wrench, Clock, Shield, Droplets, Sparkles, Thermometer, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Clock,
    title: "24/7 Emergency HVAC Service",
    description: "45-minute average arrival time in Middlesex County. No overtime charges for maintenance plan members. Available around the clock for urgent heating and cooling needs.",
    link: "/services/emergency-hvac",
    priority: "high",
  },
  {
    icon: Flame,
    title: "Oil-to-Gas Conversions",
    description: "PSE&G rebate experts handling 120+ conversions annually. Save $3,000+ with rebates. We handle all paperwork for a hassle-free 3-day turnaround.",
    link: "/services/oil-to-gas-conversion",
    priority: "high",
  },
  {
    icon: Thermometer,
    title: "High-Efficiency Furnace Installation",
    description: "96%+ AFUE systems with PSE&G rebates up to $1,200. 10-year parts/labor warranty. Starting at $4,200 after rebates for optimal home comfort.",
    link: "/services/high-efficiency-furnace",
    priority: "high",
  },
  {
    icon: Wind,
    title: "Central AC Installation & Repair",
    description: "Same-day service during heat emergencies. 16+ SEER systems with PSE&G rebates up to $800. Repair starting at $149 or new installation from $3,800.",
    link: "/services/central-ac",
    priority: "high",
  },
  {
    icon: Shield,
    title: "Ductless Mini-Split Systems",
    description: "Perfect for older NJ homes without ductwork. Zone control cuts bills 30%. Mitsubishi Diamond Dealer. Single-zone from $3,200.",
    link: "/services/ductless-mini-splits",
    priority: "medium",
  },
  {
    icon: Droplets,
    title: "Boiler Services",
    description: "Cast iron & high-efficiency models for steam & hot water systems. NJ old home boiler expertise. Service from $149, installation from $5,500.",
    link: "/services/boiler-services",
    priority: "medium",
  },
  {
    icon: Wrench,
    title: "HVAC Maintenance & Tune-Ups",
    description: "Spring/fall seasonal plans extend equipment life 5+ years. $189 single visit or $349 annual plan covering both seasons with priority emergency service.",
    link: "/services/hvac-maintenance",
    priority: "low",
  },
  {
    icon: Sparkles,
    title: "Indoor Air Quality Solutions",
    description: "UV lights, whole-home humidifiers, HEPA filtration for allergy and asthma relief. Address NJ allergen/mold concerns. Starting at $800.",
    link: "/services/indoor-air-quality",
    priority: "low",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Professional HVAC Services in Central New Jersey
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comprehensive heating, cooling, and ventilation solutions for homes and businesses throughout Middlesex, Union, and Somerset Counties
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link 
              key={index}
              to={service.link}
              className="block"
            >
              <Card 
                className="transition-all duration-300 hover:shadow-lift hover:-translate-y-2 border-border/50 bg-white group cursor-pointer h-full"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-base mb-6">
                    {service.description}
                  </p>
                  <div className="inline-flex items-center gap-1 font-semibold text-accent group-hover:text-accent/80 transition-colors">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
