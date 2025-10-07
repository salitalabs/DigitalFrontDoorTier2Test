import { Star, Users, ThumbsUp, Calendar } from "lucide-react";

const stats = [
  {
    icon: Calendar,
    value: "17+",
    label: "Years in Business",
  },
  {
    icon: Users,
    value: "3,500+",
    label: "Homes Served",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Average Rating",
  },
  {
    icon: ThumbsUp,
    value: "100%",
    label: "Satisfaction Rate",
  },
];

const testimonials = [
  {
    text: "Outstanding service! They converted our oil furnace to gas and saved us hundreds on our heating bills. The team was professional, clean, and finished on time.",
    author: "Michael R.",
    location: "Newark, NJ",
  },
  {
    text: "Called them at 2 AM with no heat. They arrived within an hour and had us warm again by sunrise. True 24/7 service!",
    author: "Sarah L.",
    location: "Jersey City, NJ",
  },
  {
    text: "Best HVAC company in New Jersey! Fair pricing, excellent work, and they always follow up to make sure everything is running smoothly.",
    author: "David K.",
    location: "Edison, NJ",
  },
];

export const TrustSection = () => {
  return (
    <section id="trust" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Trusted by Central New Jersey
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Comfort You Can Count On Since 2008 - Serving over 3,500 homes across Middlesex, Union, and Somerset Counties
          </p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-5 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                <stat.icon className="w-10 h-10 text-accent" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-muted-foreground font-semibold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
