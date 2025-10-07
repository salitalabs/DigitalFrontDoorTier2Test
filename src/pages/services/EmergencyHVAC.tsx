import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const EmergencyHVAC = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="24/7 Emergency HVAC Services in Newark, NJ"
      description="Emergency HVAC repair services available 24/7 in Newark and surrounding areas. No heat? AC failure? We respond fast! Call now for immediate assistance."
      keywords="emergency HVAC, 24/7 HVAC, emergency heating, emergency AC, furnace emergency, Newark NJ"
      
      // Hero
      heroTitle="24/7 Emergency HVAC Service"
      heroSubtitle="EMERGENCY HVAC REPAIR"
      heroDescription="No heat in winter? AC failure in summer? We're available 24/7 for emergency HVAC repairs. Fast response, expert service!"
      heroImage={heroImage}
      heroImagePosition="right"
      heroCtaText="Call Now: (908) 555-1234"
      heroCtaService="Emergency HVAC Service"
      
      // Service Details
      serviceTitle="Fast Emergency HVAC Response"
      serviceDescription={
        <>
          <p className="mb-4">
            HVAC emergencies don't wait for business hours. When your heating fails on the coldest night or your AC breaks during a heat wave, you need help fast. That's why we're available 24/7/365 for emergency HVAC service.
          </p>
          <p>
            Our emergency response team is standing by with fully stocked service vehicles, ready to diagnose and repair your system quickly. We respond typically within 2-3 hours, even on nights, weekends, and holidays.
          </p>
        </>
      }
      benefits={[
        { text: "Available 24 hours a day, 7 days a week" },
        { text: "Fast 2-3 hour response time" },
        { text: "No overtime or holiday surcharges" },
        { text: "Fully stocked service vehicles" },
        { text: "Expert emergency diagnostics" },
        { text: "Upfront pricing before work begins" },
        { text: "All major brands serviced" },
        { text: "Guaranteed emergency repairs" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Call Anytime",
          description: "Call our 24/7 emergency line immediately"
        },
        {
          title: "Fast Response",
          description: "Technician dispatched within minutes"
        },
        {
          title: "Quick Diagnosis",
          description: "Expert identifies and explains the problem"
        },
        {
          title: "Immediate Repair",
          description: "Your system restored quickly and safely"
        },
      ]}
      
      // Pricing
      showPricing={false}
      
      // FAQ
      faqs={[
        {
          question: "What qualifies as an HVAC emergency?",
          answer: "No heat in winter, no AC in extreme heat, gas leaks, carbon monoxide alarms, strange burning smells, or complete system failures are all emergencies requiring immediate attention."
        },
        {
          question: "How fast can you get here?",
          answer: "We typically arrive within 2-3 hours for emergency calls, often faster. Our technicians are on call 24/7 and ready to respond immediately."
        },
        {
          question: "Do you charge extra for emergency service?",
          answer: "No! We believe emergency service shouldn't come with premium pricing. We charge the same rates 24/7 with no overtime or holiday surcharges."
        },
        {
          question: "What if the repair is expensive?",
          answer: "We always provide upfront pricing before starting work. If a major repair is needed, we'll discuss all options including repair costs vs. replacement."
        },
        {
          question: "Can you fix any brand?",
          answer: "Yes! Our emergency technicians are trained and equipped to service all major HVAC brands including Carrier, Trane, Lennox, Rheem, Goodman, and York."
        },
      ]}
      
      // Related Services
      relatedServices={[
        {
          title: "HVAC Repair",
          path: "/services/hvac-repair",
          description: "Scheduled HVAC repair services during business hours"
        },
        {
          title: "HVAC Maintenance",
          path: "/services/hvac-maintenance",
          description: "Prevent emergencies with regular maintenance"
        },
        {
          title: "HVAC Installation",
          path: "/services/hvac-installation",
          description: "Replace your failing system with a new reliable unit"
        },
      ]}
    />
  );
};

export default EmergencyHVAC;

