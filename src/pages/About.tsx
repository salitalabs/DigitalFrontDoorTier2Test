import { Helmet } from "react-helmet-async";
import { Star, Award, Users, Clock, Shield, CheckCircle } from "lucide-react";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { Card } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Integrity First",
      description: "Honest assessments, transparent pricing, and ethical service every time."
    },
    {
      icon: Award,
      title: "Expert Technicians",
      description: "Certified professionals with ongoing training in the latest HVAC technology."
    },
    {
      icon: Clock,
      title: "Reliable Service",
      description: "On-time arrivals, fast response, and 24/7 emergency availability."
    },
    {
      icon: Users,
      title: "Customer Focused",
      description: "Your comfort and satisfaction are our top priorities, always."
    },
  ];

  const achievements = [
    "Since 2008 - 17+ Years of Service",
    "3,500+ Homes Served Across Central NJ",
    "NATE Certified Technicians (All Staff)",
    "Mitsubishi Diamond Dealer",
    "PSE&G Approved Contractor & Rebate Partner",
    "BBB A+ Rating Since 2010",
    "NJ State Licensed (HVACR-12345)",
    "Fully Insured - $2M Liability",
    "120+ Oil-to-Gas Conversions Annually",
    "12+ Years Average Technician Experience",
  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>About Us | Summit Heating & Cooling - Central New Jersey HVAC Experts</title>
        <meta name="description" content="Third-generation HVAC specialists serving Central NJ since 2008. PSE&G rebate experts, 12+ person team, owner on every estimate. 3,500+ homes served." />
      </Helmet>

      <EmergencyBanner />
      <Navigation />
      
      <div className="pt-[100px]">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary to-primary/80 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                About Summit Heating & Cooling
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90">
                Comfort You Can Count On Since 2008
              </p>
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-lg font-semibold">
                  4.9/5 (290+ reviews)
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
                Our Story
              </h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-6 text-lg leading-relaxed">
                  Summit Heating & Cooling was founded in 2008 by Mike DiMartino, a third-generation HVAC technician whose grandfather started repairing boilers in Newark in 1962. Today, we're Central New Jersey's trusted partner for heating, cooling, and oil-to-gas conversions—serving over 3,500 homes across Middlesex, Union, and Somerset Counties.
                </p>
                <p className="mb-6 text-lg leading-relaxed">
                  What started as a two-truck operation has grown into a 12-person team, but we've never lost our family-first values. Every estimate is handled by an owner, every technician averages 12+ years of experience, and every customer gets our personal cell phone numbers for after-hours emergencies.
                </p>
                <p className="text-lg leading-relaxed">
                  We're proud PSE&G partners, helping homeowners navigate rebate programs and save thousands on energy upgrades. When you call Josh's HVAC, you're not getting a call center—you're getting neighbors who care about keeping your family comfortable.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                Why Customers Trust Us
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <span className="text-lg text-foreground font-medium">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-accent to-accent/90 text-accent-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Experience the Josh's HVAC Difference
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join hundreds of satisfied customers who trust us with their home comfort needs.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:+17325550123"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-colors"
              >
                Call Us: (732) 555-0123
              </a>
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 bg-white text-accent px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/90 transition-colors"
              >
                Get Free Quote
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </div>
      
      <BackToTop />
    </div>
  );
};

export default About;

