import { Shield, Clock, Award, DollarSign, ThumbsUp, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const guarantees = [
  {
    icon: ThumbsUp,
    title: "100% Satisfaction Guaranteed",
    description: "If you're not completely satisfied with our service, we'll make it right or provide a full refund. Your comfort is our priority.",
  },
  {
    icon: Clock,
    title: "On-Time Service Promise",
    description: "We value your time. We arrive within our scheduled window or your service call is free. No waiting around all day.",
  },
  {
    icon: DollarSign,
    title: "Upfront Pricing",
    description: "No surprises. We provide clear, written estimates before any work begins. What we quote is what you pay.",
  },
  {
    icon: Shield,
    title: "Workmanship Warranty",
    description: "All our work is backed by a comprehensive warranty. If anything goes wrong, we'll fix it at no additional cost.",
  },
  {
    icon: Award,
    title: "Licensed & Insured",
    description: "Fully licensed, bonded, and insured for your protection. Background-checked technicians you can trust in your home.",
  },
  {
    icon: CheckCircle,
    title: "Quality Parts Guarantee",
    description: "We use only top-quality parts from trusted manufacturers, backed by manufacturer warranties for your peace of mind.",
  },
];

export const ServiceGuarantee = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-accent/5 via-background to-accent/5 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-navy rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
            <Shield className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Service Guarantee
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We stand behind our work with industry-leading guarantees. Your satisfaction and peace of mind are our top priorities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {guarantees.map((guarantee, index) => (
            <Card
              key={index}
              className="transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-border/50 bg-white/80 backdrop-blur-sm"
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                  <guarantee.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {guarantee.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {guarantee.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust badge section */}
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border-2 border-accent/20 shadow-lg">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Why Choose Summit Heating & Cooling?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center max-w-xl mx-auto">
              <div>
                <div className="text-4xl font-bold text-accent mb-2">28+</div>
                <div className="text-sm font-semibold text-foreground">Years of Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">24/7</div>
                <div className="text-sm font-semibold text-foreground">Emergency Service</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

