import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasEmergencyBanner, setHasEmergencyBanner] = useState(true); // Banner always shows on load
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Listen for banner dismissal
    const handleBannerDismissed = () => {
      setHasEmergencyBanner(false);
    };
    
    window.addEventListener("emergency-banner-dismissed", handleBannerDismissed);
    return () => {
      window.removeEventListener("emergency-banner-dismissed", handleBannerDismissed);
    };
  }, []);

  useEffect(() => {
    // Cleanup timeout on unmount
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleServicesMouseEnter = () => {
    // Clear any pending close timeout
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsServicesOpen(true);
  };

  const handleServicesMouseLeave = () => {
    // Add delay before closing
    closeTimeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 300); // 300ms delay
  };

  const scrollToSection = (id: string) => {
    // If not on homepage, navigate to homepage first
    if (!isHomePage) {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  };

  const navLinks = [
    { name: "About", path: "/about" },
    { name: "Service Areas", path: "/service-areas" },
    { name: "FAQ", id: "faq" },
    { name: "Contact Us", id: "contact" },
  ];

  const serviceLinks = [
    { name: "Emergency HVAC Service", path: "/services/emergency-hvac" },
    { name: "Oil-to-Gas Conversions", path: "/services/oil-to-gas-conversion" },
    { name: "High-Efficiency Furnace Installation", path: "/services/high-efficiency-furnace" },
    { name: "Central AC Installation & Repair", path: "/services/central-ac" },
    { name: "Ductless Mini-Split Systems", path: "/services/ductless-mini-splits" },
    { name: "Boiler Services", path: "/services/boiler-services" },
    { name: "HVAC Maintenance & Tune-Ups", path: "/services/hvac-maintenance" },
    { name: "Indoor Air Quality Solutions", path: "/services/indoor-air-quality" },
  ];

  return (
    <>
      <nav
        className={`fixed ${hasEmergencyBanner ? 'top-[52px]' : 'top-0'} left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-md py-3"
            : "bg-white/95 backdrop-blur-sm py-4"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="text-xl md:text-2xl font-bold text-navy hover:text-navy/80 transition-colors"
            >
              Summit Heating & Cooling
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <Link
                to="/"
                className="text-foreground hover:text-accent font-medium transition-colors"
              >
                Home
              </Link>
              
              {/* Services Dropdown */}
              <div 
                className="relative"
                onMouseEnter={handleServicesMouseEnter}
                onMouseLeave={handleServicesMouseLeave}
              >
                <Link
                  to="/services"
                  className="text-foreground hover:text-accent font-medium transition-colors flex items-center gap-1"
                  onClick={() => setIsServicesOpen(false)}
                >
                  Services <ChevronDown className="w-4 h-4" />
                </Link>
                
                {isServicesOpen && (
                  <div 
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-border/20 py-2 animate-in fade-in slide-in-from-top-2 duration-200"
                    onMouseEnter={handleServicesMouseEnter}
                    onMouseLeave={handleServicesMouseLeave}
                  >
                    {serviceLinks.map((service) => (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="block px-4 py-2 text-foreground hover:bg-accent/10 hover:text-accent transition-colors"
                        onClick={() => setIsServicesOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              {navLinks.map((link) => (
                link.path ? (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-foreground hover:text-accent font-medium transition-colors"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id!)}
                    className="text-foreground hover:text-accent font-medium transition-colors"
                  >
                    {link.name}
                  </button>
                )
              ))}
            </div>

            {/* Phone CTA - Only show when emergency banner is dismissed */}
            {!hasEmergencyBanner && (
              <div className="hidden md:flex items-center gap-4 animate-in fade-in slide-in-from-top-2 duration-500">
                <Button variant="default" size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold" asChild>
                  <a href="tel:+17325550123" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    CALL US: (732) 555-0123
                  </a>
                </Button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-foreground p-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className={`absolute ${hasEmergencyBanner ? 'top-[124px]' : 'top-[72px]'} left-0 right-0 bg-white shadow-lg animate-in slide-in-from-top duration-300 max-h-[80vh] overflow-y-auto`}>
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col gap-4">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-left text-lg font-medium text-foreground hover:text-accent transition-colors py-2 border-b border-border/30"
                >
                  Home
                </Link>
                
                {/* Services Submenu */}
                <div className="border-b border-border/30 pb-2">
                  <Link
                    to="/services"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-bold text-foreground mb-2 block hover:text-accent"
                  >
                    All Services
                  </Link>
                  {serviceLinks.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block pl-4 py-2 text-base text-foreground hover:text-accent transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
                
                {navLinks.map((link) => (
                  link.path ? (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-left text-lg font-medium text-foreground hover:text-accent transition-colors py-2 border-b border-border/30"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <button
                      key={link.id}
                      onClick={() => scrollToSection(link.id!)}
                      className="text-left text-lg font-medium text-foreground hover:text-accent transition-colors py-2 border-b border-border/30"
                    >
                      {link.name}
                    </button>
                  )
                ))}
                {/* Only show phone in mobile menu when emergency banner is dismissed */}
                {!hasEmergencyBanner && (
                  <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                    <Button variant="default" size="lg" className="mt-4 bg-accent hover:bg-accent/90 text-accent-foreground font-bold" asChild>
                      <a href="tel:+17325550123" className="flex items-center justify-center gap-2">
                        <Phone className="w-5 h-5" />
                        CALL US: (732) 555-0123
                      </a>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

