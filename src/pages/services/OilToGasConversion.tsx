import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const OilToGasConversion = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="Oil to Gas Conversion Services in Newark, NJ"
      description="Convert your old oil heating system to efficient natural gas in Newark and surrounding areas. Save money on heating costs and reduce environmental impact."
      keywords="oil to gas conversion, heating conversion, natural gas, Newark NJ, furnace conversion, energy savings"
      
      // Hero
      heroTitle="Oil to Gas Conversion"
      heroSubtitle="ENERGY SAVINGS SOLUTION"
      heroDescription="Convert your old, expensive oil heating system to clean, efficient natural gas. Save hundreds on your heating bills every year!"
      heroImage={heroImage}
      heroCtaService="Oil to Gas Conversion"
      
      // Service Details
      serviceTitle="Switch to Natural Gas & Start Saving"
      serviceDescription={
        <>
          <p className="mb-4">
            If you're tired of high oil heating costs, messy deliveries, and an old, inefficient system, it's time to convert to natural gas. Natural gas is cleaner, more efficient, and significantly less expensive than heating oil.
          </p>
          <p>
            Our expert team handles the entire conversion process, from gas line installation to new equipment setup. Most homeowners see the investment pay for itself in just 3-5 years through energy savings.
          </p>
        </>
      }
      benefits={[
        { text: "Save 30-50% on annual heating costs" },
        { text: "No more oil deliveries or tank maintenance" },
        { text: "Cleaner, more environmentally friendly" },
        { text: "Increased home value" },
        { text: "More reliable heating" },
        { text: "Quieter operation" },
        { text: "Potential rebates and incentives" },
        { text: "Expert installation with full permits" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Assessment",
          description: "We evaluate your current system and gas availability"
        },
        {
          title: "Planning",
          description: "Design new system and coordinate gas line installation"
        },
        {
          title: "Installation",
          description: "Install new gas furnace and remove old oil system"
        },
        {
          title: "Testing",
          description: "Test new system and train you on operation"
        },
      ]}
      
      // Pricing
      pricingDescription={
        <p>
          Oil to gas conversion typically costs $5,000-$10,000 depending on gas line distance and new equipment selected. With annual savings of $1,000-$2,000, most homeowners recover their investment in 3-5 years. Financing available!
        </p>
      }
      
      // FAQ
      faqs={[
        {
          question: "How much will I save?",
          answer: "Most homeowners save 30-50% on heating costs, typically $1,000-$2,000 per year depending on usage and oil prices. Natural gas prices are also more stable than oil."
        },
        {
          question: "Is natural gas available in my area?",
          answer: "Natural gas is available throughout most of Newark and surrounding areas. We'll verify availability during your free consultation."
        },
        {
          question: "What happens to my old oil tank?",
          answer: "We can help coordinate proper oil tank decommissioning or removal with licensed contractors. This is often required by local regulations."
        },
        {
          question: "How long does conversion take?",
          answer: "Most conversions are completed in 2-3 days, including gas line installation (if needed) and new furnace installation. You'll have heat throughout the process."
        },
        {
          question: "Are there rebates available?",
          answer: "Yes! Many utility companies offer rebates for converting to natural gas. We'll help you identify and apply for all available incentives."
        },
      ]}
      
      // Related Services
      relatedServices={[
        {
          title: "HVAC Installation",
          path: "/services/hvac-installation",
          description: "Complete heating and cooling system installation"
        },
        {
          title: "HVAC Maintenance",
          path: "/services/hvac-maintenance",
          description: "Keep your new gas system running efficiently"
        },
        {
          title: "HVAC Repair",
          path: "/services/hvac-repair",
          description: "Expert repair service for all heating systems"
        },
      ]}
    />
  );
};

export default OilToGasConversion;

