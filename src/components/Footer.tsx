import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 border-t-4 border-accent/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold mb-2 text-white">Summit Heating & Cooling</div>
            <p className="text-sm text-accent font-semibold mb-3">
              Comfort You Can Count On Since 2008
            </p>
            <p className="text-xs text-white/80 mb-2">
              NJ License: HVACR-12345
            </p>
            <p className="text-xs text-white/80 mb-2">
              Fully Insured - $2M Liability
            </p>
            <div className="text-xs text-white/70 space-y-1 mt-4">
              <div className="font-semibold text-white/90">Certifications:</div>
              <div>✓ NATE Certified Technicians</div>
              <div>✓ PSE&G Approved Contractor</div>
              <div>✓ Mitsubishi Diamond Dealer</div>
              <div>✓ BBB A+ Rating</div>
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <div className="text-xl font-bold mb-4 text-white">Service Areas</div>
            <div className="text-sm text-white/70 space-y-2">
              <div className="font-semibold text-white/90">Primary Counties:</div>
              <div>Middlesex • Union • Somerset</div>
              <div className="font-semibold text-white/90 mt-3">Also Serving:</div>
              <div>Essex • Morris</div>
              <div>Monmouth • Bergen</div>
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <div className="text-xl font-bold mb-4 text-white">Contact Us</div>
            <div className="flex flex-col gap-3 text-sm">
              <a 
                href="tel:+17325550123"
                className="flex items-center gap-2 hover:text-accent transition-colors justify-center md:justify-start group"
              >
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="font-bold">(732) 555-0123</span>
              </a>
              <a 
                href="mailto:info@joshhvac.com"
                className="flex items-center gap-2 hover:text-accent transition-colors justify-center md:justify-start group"
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform flex-shrink-0" />
                <span>info@joshhvac.com</span>
              </a>
              <div className="flex items-start gap-2 text-white/70">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>123 Main Street<br />Edison, NJ 08817</span>
              </div>
            </div>
          </div>
          
          <div className="text-center md:text-left">
            <div className="text-xl font-bold mb-4 text-white">Office Hours</div>
            <div className="flex flex-col gap-2 text-sm text-white/70">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white/90">Mon-Fri:</div>
                  <div>7:00 AM - 6:00 PM</div>
                  <div className="font-semibold text-white/90 mt-2">Saturday:</div>
                  <div>8:00 AM - 4:00 PM</div>
                  <div className="font-bold text-accent mt-3">24/7 Emergency Service</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-sm md:text-base text-white/70">
            &copy; {new Date().getFullYear()} Summit Heating & Cooling. All rights reserved.
          </p>
          <p className="text-xs md:text-sm text-white/60 mt-2">
            Serving Central New Jersey since 2008 | PSE&G Rebate Experts
          </p>
        </div>
      </div>
    </footer>
  );
};
