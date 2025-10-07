import { MapPin } from "lucide-react";

const serviceAreas = [
  "Newark",
  "Jersey City",
  "Elizabeth",
  "Edison",
  "Paterson",
  "Clifton",
  "Woodbridge",
  "New Brunswick",
  "Perth Amboy",
  "Union",
];

export const ServiceAreasMap = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map */}
          <div className="relative h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48330.54842947828!2d-74.07771474999999!3d40.728157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c250d225bfafdd%3A0x249f013a2cd25d9!2sJersey%20City%2C%20NJ!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Service Areas Map"
            />
          </div>

          {/* Service Areas List */}
          <div>
            <div className="inline-block text-sm font-semibold text-accent mb-4">
              OUR SERVICE AREAS
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Newark NEIGHBORHOODS We Proudly Serve
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Summit Heating & Cooling proudly serves Newark and all surrounding communities throughout Northern and Central New Jersey.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {serviceAreas.map((area, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-lg bg-accent/5"
                >
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-semibold text-foreground">
                    {area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

