import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const CentralAC = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="Central AC Installation & Repair | Summit Heating & Cooling"
      description="Same-day AC service during heat emergencies. 16+ SEER systems with PSE&G rebates up to $800. Repair from $149 or new installation from $3,800."
      keywords="central AC, AC installation, AC repair, air conditioning, PSE&G rebates, Central NJ, Edison NJ, same-day service"
      
      // Hero
      heroTitle="Central AC Installation & Repair"
      heroSubtitle="SAME-DAY SERVICE | 16+ SEER SYSTEMS"
      heroDescription="Beat the heat with fast AC repairs or energy-efficient new installations. Our technicians respond quickly during heat emergencies and install premium cooling systems backed by extended warranties."
      heroImage={heroImage}
      heroImagePosition="right"
      heroCtaText="Request Service"
      heroCtaService="Central AC Installation & Repair"
      
      // Service Details
      serviceTitle="Fast AC Service & Energy-Efficient Installations"
      serviceDescription={
        <>
          <p className="mb-4">
            AC failures spike during heat waves. We prioritize emergency calls and arrive within 45 minutes in Middlesex County on average. For new installations, 16+ SEER systems can cut cooling costs by 30-40% compared to older units. The average Central NJ home saves $400-$700 annually.
          </p>
          <p>
            We handle PSE&G rebate paperwork (up to $800) and offer 0% APR financing to make upgrades affordable. We'll never push a new system if a repair makes sense. If your AC is under 10 years old, we'll fix it right.
          </p>
        </>
      }
      benefits={[
        { text: "Same-day service during heat emergencies" },
        { text: "16+ SEER high-efficiency AC systems" },
        { text: "PSE&G rebates up to $800 per installation" },
        { text: "AC repair starting at $149 diagnostic" },
        { text: "New installations from $3,800" },
        { text: "0% APR financing for 12 months" },
        { text: "All major brands serviced and installed" },
        { text: "5-year labor warranty on new installs" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Emergency Diagnosis or Free Estimate",
          description: "For repairs: We diagnose the issue and provide upfront pricing. For new systems: We assess your home's cooling needs and calculate PSE&G rebates."
        },
        {
          title: "Transparent Pricing & Options",
          description: "No surprises. We present repair vs. replacement options with honest recommendations based on your AC's age and condition."
        },
        {
          title: "Fast Installation or Repair",
          description: "Most repairs completed same-day. New AC installations take 6-8 hours. We work efficiently to restore your comfort quickly."
        },
        {
          title: "System Testing & Warranty",
          description: "We test airflow, refrigerant levels, and thermostat calibration. All work is backed by our satisfaction guarantee."
        },
      ]}
      
      // Pricing
      showPricing={true}
      pricingTitle="AC Service Pricing"
      pricingDescription={
        <div className="space-y-4">
          <p className="text-lg font-semibold">Repair: $149-$600 | New Installation: Starting at $3,800 (after rebates)</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>• $149 diagnostic fee (waived with repair)</li>
            <li>• Most repairs: $200-$600 depending on parts</li>
            <li>• New 16 SEER AC system: Starting at $3,800</li>
            <li>• High-efficiency 18+ SEER: Starting at $4,800</li>
            <li>• Includes: Installation, startup, rebate paperwork</li>
            <li>• 5-year labor warranty on new installs</li>
            <li>• First-year maintenance included</li>
            <li>• Emergency service: No overtime fees for members</li>
          </ul>
        </div>
      }
      
      // FAQ
      faqs={[
        {
          question: "Should I repair or replace my AC?",
          answer: "If your AC is under 10 years old and repair costs less than $1,000, repair usually makes sense. If it's 12+ years old, costs over $1,500 to repair, or uses R-22 refrigerant, replacement is more cost-effective long-term."
        },
        {
          question: "How long does AC installation take?",
          answer: "Most AC installations take 6-8 hours (same day). We remove your old unit, install the new system, test everything, and clean up. Complex ductwork modifications may require 2 days."
        },
        {
          question: "What size AC do I need?",
          answer: "AC sizing depends on square footage, insulation, window area, and sun exposure. We perform a Manual J calculation to determine the right size—not guesswork like some competitors."
        },
        {
          question: "Do you offer emergency AC service?",
          answer: "Yes, 24/7. We respond to heat emergencies within 45 minutes (average) in Middlesex County. No overtime fees for maintenance plan members."
        },
      ]}
      
      // Related Services
      relatedServices={[
        { title: "Emergency HVAC Service", path: "/services/emergency-hvac", description: "24/7 urgent AC repairs when you need us most" },
        { title: "HVAC Maintenance Plans", path: "/services/hvac-maintenance", description: "Annual tune-ups prevent summer breakdowns" },
        { title: "Ductless Mini-Splits", path: "/services/ductless-mini-splits", description: "No ductwork? Consider ductless AC" },
      ]}
    />
  );
};

export default CentralAC;
