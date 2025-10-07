import { Star } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import heroImage from "@/assets/hero-hvac.jpg";

export const HeroNew = () => {
  return (
    <section className="relative min-h-[700px] md:min-h-[800px] bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Column - Content */}
          <div className="relative z-10 space-y-6">
            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground">
                4.9 (290+ reviews)
              </span>
            </div>

            {/* Tagline */}
            <div className="inline-flex items-center gap-2 text-sm font-medium text-accent">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              COMFORT YOU CAN COUNT ON SINCE 2008
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Central New Jersey's Trusted HVAC Experts
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Third-generation HVAC specialists serving 3,500+ homes across Middlesex, Union, and Somerset Counties. PSE&G rebate experts. Owner on every estimate.
            </p>

            {/* Photo Card */}
            <div className="relative">
              <div
                className="w-full h-64 md:h-80 bg-cover bg-center rounded-2xl shadow-xl"
                style={{ backgroundImage: `url(${heroImage})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent rounded-2xl" />
              </div>

              {/* Decorative stripes */}
              <div className="absolute -left-4 top-8 flex flex-col gap-2">
                <div className="w-12 h-1 bg-accent rounded-full" />
                <div className="w-8 h-1 bg-accent rounded-full" />
                <div className="w-6 h-1 bg-accent rounded-full" />
              </div>
            </div>

          </div>

          {/* Right Column - Form Card */}
          <div className="relative z-10">
            <div className="bg-white rounded-2xl shadow-2xl p-8 relative overflow-hidden">
              {/* Decorative diagonal stripes background */}
              <div className="absolute inset-0 opacity-5">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 20px)",
                  }}
                />
              </div>

              {/* Form Content */}
              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Let Us Help You Today.
                </h2>

                <ContactForm />

                {/* Down arrow indicator */}
                <div className="flex justify-center mt-6">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-accent"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative wave at bottom */}
      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-10">
        <svg viewBox="0 0 200 200" fill="currentColor" className="text-accent">
          <path d="M0,100 Q50,50 100,100 T200,100 L200,200 L0,200 Z" />
        </svg>
      </div>
    </section>
  );
};

