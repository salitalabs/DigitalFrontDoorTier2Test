import { ChevronLeft, ChevronRight } from "lucide-react";

const partners = [
  "Carrier",
  "Trane",
  "Lennox",
  "Rheem",
  "Goodman",
  "York",
];

export const PartnerLogos = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            We're Proud To Partner With The Best
          </h2>
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            className="w-10 h-10 rounded-full border border-border hover:bg-accent hover:border-accent hover:text-white transition-all flex items-center justify-center"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-12 flex-1 max-w-4xl">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="text-2xl font-bold text-muted-foreground hover:text-accent transition-colors cursor-pointer"
              >
                {partner}
              </div>
            ))}
          </div>

          <button
            className="w-10 h-10 rounded-full border border-border hover:bg-accent hover:border-accent hover:text-white transition-all flex items-center justify-center"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

