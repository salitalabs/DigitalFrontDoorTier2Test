import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Flame, Wind, Wrench, Clock, Snowflake, Wrench as Tool, ArrowRight, Phone } from "lucide-react";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: Wind,
      title: "HVAC Installation",
      path: "/services/hvac-installation",
      description: "Get a new energy-efficient HVAC system installed by certified professionals. We handle everything from system selection to installation and testing.",
      features: ["Expert System Sizing", "All Major Brands", "Professional Installation", "Warranty Registration"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Wrench,
      title: "HVAC Repair",
      path: "/services/hvac-repair",
      description: "Fast, reliable HVAC repair services. Our expert technicians diagnose and fix HVAC problems quickly. Same-day service available!",
      features: ["Same-Day Service", "All Brands Serviced", "Upfront Pricing", "Guaranteed Work"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Tool,
      title: "HVAC Maintenance",
      path: "/services/hvac-maintenance",
      description: "Keep your HVAC system running efficiently with regular professional maintenance. Prevent breakdowns and extend system life.",
      features: ["Twice-Yearly Service", "Priority Scheduling", "Discounted Repairs", "Detailed Reports"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Flame,
      title: "Oil to Gas Conversion",
      path: "/services/oil-to-gas-conversion",
      description: "Convert your old oil heating system to clean, efficient natural gas. Save hundreds on heating bills every year!",
      features: ["30-50% Savings", "Cleaner Energy", "Expert Installation", "Rebates Available"],
      color: "from-amber-500 to-yellow-500"
    },
    {
      icon: Snowflake,
      title: "AC Installation",
      path: "/services/ac-installation",
      description: "Stay cool all summer with a new energy-efficient air conditioning system. Expert installation by certified technicians.",
      features: ["Energy Efficient", "Top Brands", "Expert Sizing", "Fast Installation"],
      color: "from-sky-500 to-blue-500"
    },
    {
      icon: Clock,
      title: "Emergency HVAC",
      path: "/services/emergency-hvac",
      description: "24/7 emergency HVAC repair services. No heat? AC failure? We respond fast! Available day or night.",
      features: ["24/7 Availability", "2-3 Hour Response", "No Overtime Charges", "Expert Service"],
      color: "from-red-600 to-rose-600"
    },
  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>HVAC Services | Summit Heating & Cooling - Newark, NJ</title>
        <meta name="description" content="Comprehensive HVAC services in Newark and Central NJ. Installation, repair, maintenance, emergency service, and more. Call (908) 555-1234 for a free quote!" />
      </Helmet>

      <EmergencyBanner />
      <Navigation />
      
      <div className="pt-[100px]">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-primary to-primary/80 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Comprehensive HVAC Services
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Expert heating, cooling, and ventilation solutions for Newark and Central New Jersey
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="tel:+19085551234" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call: (908) 555-1234
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white hover:bg-white hover:text-primary" asChild>
                <a href="#services">View All Services</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                All HVAC Services Under One Roof
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From routine maintenance to emergency repairs, we're your complete HVAC solution
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {services.map((service, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-2xl transition-all duration-300 group">
                  {/* Gradient Header */}
                  <div className={`bg-gradient-to-r ${service.color} p-6 text-white`}>
                    <service.icon className="w-12 h-12 mb-4" />
                    <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <p className="text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    
                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    {/* CTA */}
                    <Link to={service.path}>
                      <Button variant="link" className="p-0 h-auto font-semibold text-accent hover:text-accent/80 group-hover:gap-2 transition-all">
                        Learn More <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                Why Choose Summit Heating & Cooling?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">28+</div>
                  <div className="text-foreground font-semibold">Years of Experience</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">290+</div>
                  <div className="text-foreground font-semibold">Happy Customers</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-accent mb-2">24/7</div>
                  <div className="text-foreground font-semibold">Emergency Service</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-accent to-accent/90 text-accent-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Contact us today for a free consultation and quote. We're here to help with all your HVAC needs!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg" asChild>
                <a href="tel:+19085551234" className="flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  Call: (908) 555-1234
                </a>
              </Button>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg" asChild>
                <a href="/#contact">Get Free Quote</a>
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
      
      <BackToTop />
    </div>
  );
};

export default Services;

