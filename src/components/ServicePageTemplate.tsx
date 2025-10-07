import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Check, Star, Phone, ArrowRight, Award, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { ContactForm } from "@/components/ContactForm";

interface ServiceBenefit {
  text: string;
}

interface FAQ {
  question: string;
  answer: string;
}

interface RelatedService {
  title: string;
  path: string;
  description: string;
}

interface ServicePageProps {
  // SEO
  title: string;
  description: string;
  keywords: string;
  
  // Hero
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage?: string;
  heroImagePosition?: "left" | "right"; // Control image side
  heroCtaText?: string;
  heroCtaService: string; // For form pre-fill
  
  // Service Details
  serviceTitle: string;
  serviceDescription: ReactNode;
  benefits: ServiceBenefit[];
  
  // Process (optional)
  processSteps?: { title: string; description: string }[];
  
  // Pricing
  pricingTitle?: string;
  pricingDescription?: ReactNode;
  showPricing?: boolean;
  
  // FAQ
  faqs: FAQ[];
  
  // Related Services
  relatedServices: RelatedService[];
  
  // Trust Signals
  showReviews?: boolean;
  reviewCount?: string;
  rating?: string;
}

export const ServicePageTemplate = ({
  title,
  description,
  keywords,
  heroTitle,
  heroSubtitle,
  heroDescription,
  heroImage,
  heroImagePosition = "right",
  heroCtaText = "Get Free Quote",
  heroCtaService,
  serviceTitle,
  serviceDescription,
  benefits,
  processSteps,
  pricingTitle = "Transparent Pricing",
  pricingDescription,
  showPricing = true,
  faqs,
  relatedServices,
  showReviews = true,
  reviewCount = "290+",
  rating = "4.9",
}: ServicePageProps) => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>{title} | Summit Heating & Cooling</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta property="og:title" content={`${title} | Summit Heating & Cooling`} />
        <meta property="og:description" content={description} />
        <meta name="twitter:title" content={`${title} | Summit Heating & Cooling`} />
        <meta name="twitter:description" content={description} />
      </Helmet>

      <EmergencyBanner />
      <Navigation />
      
      <div className="pt-[100px]">
        {/* Hero Section - Alternating Image Side */}
        <section className="relative bg-gradient-to-br from-blue-50 to-gray-100 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${heroImagePosition === "left" ? "lg:grid-flow-col-dense" : ""}`}>
              <div className={heroImagePosition === "left" ? "lg:col-start-2" : ""}>
                <div className="inline-block text-sm font-semibold text-accent mb-4">
                  {heroSubtitle}
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  {heroTitle}
                </h1>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {heroDescription}
                </p>
                
                {showReviews && (
                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      {rating} ({reviewCount} reviews)
                    </span>
                  </div>
                )}
                
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                    <a href="#contact-form">{heroCtaText}</a>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="tel:+17325550123" className="flex items-center gap-2">
                      <Phone className="w-5 h-5" />
                      Call: (732) 555-0123
                    </a>
                  </Button>
                </div>
              </div>
              
              {heroImage && (
                <div className={`relative h-[400px] rounded-2xl overflow-hidden shadow-2xl ${heroImagePosition === "left" ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                  <img src={heroImage} alt={heroTitle} className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Service Details */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                {serviceTitle}
              </h2>
              <div className="text-lg text-muted-foreground mb-12 leading-relaxed">
                {serviceDescription}
              </div>
              
              {/* Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-accent" />
                    </div>
                    <span className="text-foreground">{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process Steps (if provided) */}
        {processSteps && processSteps.length > 0 && (
          <section className="py-20 bg-secondary/20">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Our Process
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Simple, transparent, and efficient service delivery
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                {processSteps.map((step, index) => (
                  <div key={index} className="relative">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                        {index + 1}
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Pricing Section */}
        {showPricing && (
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  {pricingTitle}
                </h2>
                <div className="text-lg text-muted-foreground mb-8">
                  {pricingDescription}
                </div>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                  <a href="#contact-form">Request Free Quote</a>
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* FAQ Section */}
        <section className="py-20 bg-secondary/20" id="faq">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                Frequently Asked Questions
              </h2>
              
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="bg-white rounded-lg border-2 border-border/50 px-6 shadow-sm"
                  >
                    <AccordionTrigger className="text-left text-lg font-semibold hover:text-accent hover:no-underline py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                Other Services You Might Need
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {relatedServices.map((service, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <Link
                      to={service.path}
                      className="text-accent hover:text-accent/80 font-semibold inline-flex items-center gap-2"
                    >
                      Learn More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Contact Form Section */}
        <section className="py-20 bg-gradient-to-br from-primary to-primary-foreground text-white" id="contact-form">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Ready to Get Started?
                </h2>
                <p className="text-lg opacity-90">
                  Fill out the form below and we'll get back to you within 24 hours with a free, no-obligation quote.
                </p>
              </div>
              
              <Card className="p-8">
                <ContactForm />
              </Card>
            </div>
          </div>
        </section>

        <Footer />
      </div>
      
      <BackToTop />
    </div>
  );
};

