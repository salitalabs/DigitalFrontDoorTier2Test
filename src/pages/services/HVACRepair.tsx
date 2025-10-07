import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const HVACRepair = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="24/7 HVAC Repair Services in Newark, NJ"
      description="Fast, reliable HVAC repair services in Newark and surrounding areas. 24/7 emergency repairs available. Certified technicians fix all brands. Call now!"
      keywords="HVAC repair, furnace repair, AC repair, heating repair, emergency HVAC, Newark NJ, HVAC service"
      
      // Hero
      heroTitle="Fast & Reliable HVAC Repair"
      heroSubtitle="HVAC REPAIR SERVICES"
      heroDescription="Is your heating or cooling system acting up? Our expert technicians diagnose and fix HVAC problems quickly. Same-day service available!"
      heroImage={heroImage}
      heroCtaService="HVAC Repair"
      
      // Service Details
      serviceTitle="Expert HVAC Repair Services"
      serviceDescription={
        <>
          <p className="mb-4">
            Don't suffer through uncomfortable temperatures! Our certified technicians have the experience and tools to diagnose and repair any HVAC issue quickly and effectively.
          </p>
          <p>
            We service all brands and models, from modern high-efficiency systems to older units. Most repairs are completed the same day, getting your comfort back fast.
          </p>
        </>
      }
      benefits={[
        { text: "Same-day service available" },
        { text: "24/7 emergency repairs" },
        { text: "Certified expert technicians" },
        { text: "All brands and models serviced" },
        { text: "Upfront, honest pricing" },
        { text: "Guaranteed workmanship" },
        { text: "Fully stocked service vehicles" },
        { text: "No overtime charges" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Schedule Service",
          description: "Call us or book online for same-day or next-day service"
        },
        {
          title: "Diagnosis",
          description: "Our technician diagnoses the problem and explains options"
        },
        {
          title: "Approval",
          description: "You approve the repair and price before we start work"
        },
        {
          title: "Repair & Test",
          description: "We complete the repair and test your system thoroughly"
        },
      ]}
      
      // Pricing
      pricingDescription={
        <p>
          We offer upfront pricing with no hidden fees. Most common repairs range from $150-$500. Emergency service is available 24/7 with no overtime charges. Call for a free diagnostic estimate!
        </p>
      }
      
      // FAQ
      faqs={[
        {
          question: "How quickly can you get here?",
          answer: "We offer same-day service for most repair calls. Emergency repairs are available 24/7, typically with arrival within 2-3 hours."
        },
        {
          question: "What if you can't fix it?",
          answer: "In rare cases where a system is beyond economical repair, we'll provide honest recommendations and options including replacement with competitive pricing."
        },
        {
          question: "Do you service all brands?",
          answer: "Yes! Our technicians are trained to service and repair all major HVAC brands including Carrier, Trane, Lennox, Rheem, Goodman, York, and more."
        },
        {
          question: "What's your warranty on repairs?",
          answer: "All repairs come with our workmanship guarantee. Parts are covered by manufacturer warranties, typically 1-10 years depending on the component."
        },
        {
          question: "Should I repair or replace my system?",
          answer: "If your system is under 10 years old and the repair costs less than 50% of replacement, repair is usually the best option. We'll give you honest recommendations."
        },
      ]}
      
      // Related Services
      relatedServices={[
        {
          title: "HVAC Maintenance",
          path: "/services/hvac-maintenance",
          description: "Prevent future breakdowns with regular maintenance"
        },
        {
          title: "Emergency HVAC",
          path: "/services/emergency-hvac",
          description: "24/7 emergency heating and cooling services"
        },
        {
          title: "HVAC Installation",
          path: "/services/hvac-installation",
          description: "Replace your old system with a new efficient unit"
        },
      ]}
    />
  );
};

export default HVACRepair;

