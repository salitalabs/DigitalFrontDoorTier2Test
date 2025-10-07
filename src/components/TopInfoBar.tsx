import { Mail, Phone } from "lucide-react";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export const TopInfoBar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[hsl(206,87%,56%)] text-white py-3">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center md:justify-start">
          {/* Contact Info */}
          <div className="flex items-center gap-6 text-sm">
            <a
              href="mailto:info@njhvacpros.com"
              className="flex items-center gap-2 hover:text-white/80 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">info@njhvacpros.com</span>
            </a>
            <a
              href="tel:+19085551234"
              className="flex items-center gap-2 hover:text-white/80 transition-colors font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>(908) 555-1234</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

