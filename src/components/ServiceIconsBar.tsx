import { Wrench, Home, Settings, Wind, Flame } from "lucide-react";

const services = [
  { icon: Wrench, name: "Maintenance" },
  { icon: Home, name: "Renovation" },
  { icon: Settings, name: "Installation" },
  { icon: Wind, name: "Cooling" },
  { icon: Flame, name: "Heating" },
];

export const ServiceIconsBar = () => {
  return (
    <section className="bg-white border-y border-border">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
              </div>
              <span className="text-foreground font-medium group-hover:text-accent transition-colors">
                {service.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

