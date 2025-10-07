import { Helmet } from "react-helmet-async";
import { MapPin, Phone, Clock } from "lucide-react";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ServiceAreas = () => {
  const primaryCounties = [
    { 
      county: "Middlesex County", 
      description: "Home base in Edison. Serving all cities including New Brunswick, Woodbridge, Perth Amboy, Sayreville, Old Bridge, and more.",
      cities: ["Edison (HQ)", "New Brunswick", "Woodbridge", "Perth Amboy", "Sayreville", "Old Bridge", "East Brunswick", "South Brunswick"]
    },
    { 
      county: "Union County", 
      description: "Fast service throughout Union County including Elizabeth, Linden, Rahway, Westfield, and surrounding towns.",
      cities: ["Elizabeth", "Linden", "Rahway", "Westfield", "Plainfield", "Scotch Plains", "Summit", "Clark"]
    },
    { 
      county: "Somerset County", 
      description: "Trusted HVAC partner throughout Somerset County. Covering Somerville, Bridgewater, Franklin Township, and more.",
      cities: ["Somerville", "Bridgewater", "Franklin Township", "Bound Brook", "Manville", "Hillsborough", "Warren"]
    },
  ];

  const additionalCounties = [
    {
      county: "Essex County",
      cities: ["Newark", "East Orange", "Irvington", "Bloomfield", "Montclair", "Orange", "West Orange", "Belleville"]
    },
    {
      county: "Morris County",
      cities: ["Morristown", "Dover", "Madison", "Parsippany", "Roxbury", "Randolph", "Hanover", "East Hanover"]
    },
    {
      county: "Monmouth County",
      cities: ["Freehold", "Long Branch", "Asbury Park", "Red Bank", "Marlboro", "Howell", "Manalapan", "Middletown"]
    },
    {
      county: "Bergen County",
      cities: ["Hackensack", "Paramus", "Teaneck", "Fort Lee", "Fair Lawn", "Garfield", "Lodi", "Rutherford"]
    },
  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Service Areas | Summit Heating & Cooling - Central New Jersey Counties</title>
        <meta name="description" content="Serving Middlesex, Union, and Somerset Counties (primary). Also serving Essex, Morris, Monmouth, and Bergen Counties. HQ in Edison, NJ." />
      </Helmet>

      <EmergencyBanner />
      <Navigation />
      
      <div className="pt-[100px]">
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-blue-50 to-gray-100 py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Service Areas
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Proudly Serving Middlesex, Union, Somerset, and Surrounding Counties Throughout Central New Jersey
            </p>
          </div>
        </section>

        {/* Map & Primary Areas */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Map */}
              <div className="relative h-[500px] bg-gray-200 rounded-2xl overflow-hidden shadow-xl sticky top-24">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d97023.06647343939!2d-74.41981!3d40.51872!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3c7006245b507%3A0x8034f8c0e534b7e0!2sEdison%2C%20NJ!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Service Areas Map - Edison, NJ"
                />
              </div>

              {/* Primary Counties */}
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
                  Primary Service Counties
                </h2>
                <div className="space-y-6">
                  {primaryCounties.map((area, index) => (
                    <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-accent" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-foreground mb-2">{area.county}</h3>
                          <p className="text-muted-foreground mb-3">{area.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {area.cities.map((city, i) => (
                              <span key={i} className="text-sm px-3 py-1 bg-accent/10 text-accent rounded-full">
                                {city}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Counties */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
                Additional Counties We Serve
              </h2>
              <p className="text-lg text-muted-foreground text-center mb-12">
                In addition to our primary service counties, we proudly serve the following areas throughout Northern and Central New Jersey:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {additionalCounties.map((area, index) => (
                  <Card key={index} className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-accent" />
                      {area.county}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {area.cities.map((city, i) => (
                        <span key={i} className="text-sm px-3 py-1 bg-accent/10 text-foreground rounded-full">
                          {city}
                        </span>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Coverage Details */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
                Comprehensive Coverage
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="p-6 text-center">
                  <Clock className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Fast Response</h3>
                  <p className="text-muted-foreground">
                    Same-day service available throughout our service area
                  </p>
                </Card>
                <Card className="p-6 text-center">
                  <Phone className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">24/7 Emergency</h3>
                  <p className="text-muted-foreground">
                    Emergency HVAC service available day or night
                  </p>
                </Card>
                <Card className="p-6 text-center">
                  <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Local Experts</h3>
                  <p className="text-muted-foreground">
                    28+ years serving Northern and Central NJ
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Not Sure If We Serve Your Area?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Give us a call! We're always expanding our service area and may be able to help.
            </p>
            <Button size="lg" variant="secondary" className="text-lg" asChild>
              <a href="tel:+19085551234" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call: (908) 555-1234
              </a>
            </Button>
          </div>
        </section>

        <Footer />
      </div>
      
      <BackToTop />
    </div>
  );
};

export default ServiceAreas;

