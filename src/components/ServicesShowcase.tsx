import { Flame, Wind, Wrench } from "lucide-react";

const showcaseServices = [
  {
    icon: Flame,
    title: "Oil to Gas Conversion",
    description:
      "Expert oil to gas conversion services throughout New Jersey. Save money on heating costs and reduce environmental impact.",
  },
  {
    icon: Wind,
    title: "AC Installation",
    description:
      "Professional air conditioning installation in Newark and surrounding areas. Top-brand systems for optimal comfort.",
  },
  {
    icon: Wrench,
    title: "HVAC Maintenance",
    description:
      "Expert maintenance and repair services. Keep your system running smoothly with our preventive service plans.",
  },
];

export const ServicesShowcase = () => {
  return (
    <section className="py-20 bg-[hsl(253,47%,12%)] text-white relative overflow-hidden rounded-3xl mx-4 my-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Top HVAC Services in Newark NJ
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Comprehensive heating, cooling, and ventilation solutions for residential and commercial properties
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {showcaseServices.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-foreground group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-8 h-8 text-accent group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

