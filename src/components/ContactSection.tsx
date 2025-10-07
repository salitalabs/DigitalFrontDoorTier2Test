import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-navy text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Contact Summit Heating & Cooling in Newark NJ
            </h2>
            <p className="text-white/90 text-lg md:text-xl mb-10 leading-relaxed">
              Ready to improve your home comfort? Contact us for a free consultation or emergency service. We're here to help!
            </p>
            
            <div className="space-y-8 mb-10">
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/30 group-hover:scale-110 transition-all duration-300">
                  <Phone className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <div className="text-sm text-white/70 mb-2 font-medium">Call or Text</div>
                  <a 
                    href="tel:+17325550123" 
                    className="text-2xl font-bold hover:text-accent transition-colors"
                  >
                    (732) 555-0123
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/30 group-hover:scale-110 transition-all duration-300">
                  <Mail className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <div className="text-sm text-white/70 mb-2 font-medium">Email Us</div>
                  <a 
                    href="mailto:info@njhvacpros.com" 
                    className="text-2xl font-bold hover:text-accent transition-colors break-all"
                  >
                    info@njhvacpros.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/30 group-hover:scale-110 transition-all duration-300">
                  <MapPin className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <div className="text-sm text-white/70 mb-2 font-medium">Visit Us</div>
                  <a 
                    href="https://maps.google.com/?q=123+Main+Street+Newark+NJ+07102" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl font-bold hover:text-accent transition-colors"
                  >
                    123 Main Street<br />
                    Newark, NJ 07102
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/30 group-hover:scale-110 transition-all duration-300">
                  <Clock className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <div className="text-sm text-white/70 mb-2 font-medium">Hours</div>
                  <div className="text-xl font-bold">
                    24/7 Emergency Service<br />
                    <span className="text-base font-normal text-white/80">
                      Office: Mon-Fri 8am-6pm
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <Button 
              variant="cta" 
              size="xl"
              asChild
              className="shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <a href="tel:+17325550123">
                <Phone className="mr-2 h-5 w-5" />
                Call Now for Service
              </a>
            </Button>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-10 border-2 border-white/10 hover:border-white/20 transition-all duration-300">
            <h3 className="text-3xl font-bold mb-8">Service Areas</h3>
            <div className="grid grid-cols-2 gap-6 text-white/90">
              <div>
                <h4 className="font-semibold mb-2 text-accent">Northern NJ</h4>
                <ul className="space-y-1 text-sm">
                  <li>Newark</li>
                  <li>Jersey City</li>
                  <li>Paterson</li>
                  <li>Elizabeth</li>
                  <li>Clifton</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-accent">Central NJ</h4>
                <ul className="space-y-1 text-sm">
                  <li>Edison</li>
                  <li>Woodbridge</li>
                  <li>New Brunswick</li>
                  <li>Perth Amboy</li>
                  <li>Union</li>
                </ul>
              </div>
            </div>
            <p className="text-sm text-white/70 mt-6">
              And many more locations throughout New Jersey. Call us to confirm service in your area!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
