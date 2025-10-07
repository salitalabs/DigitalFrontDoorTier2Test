import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const BoilerServices = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="Boiler Installation & Repair | Summit Heating & Cooling"
      description="NJ old home boiler experts. Cast iron & high-efficiency models. Steam & hot water systems. Service from $149, installation from $5,500."
      keywords="boiler installation, boiler repair, steam boiler, hot water boiler, Central NJ, Edison NJ, oil boiler, gas boiler"
      
      // Hero
      heroTitle="Boiler Services (Oil, Gas, Propane)"
      heroSubtitle="CAST IRON & HIGH-EFFICIENCY MODELS"
      heroDescription="Specializing in boiler service for older New Jersey homes. Our technicians have decades of experience with cast iron, high-efficiency, steam, and hot water boiler systems. Available 24/7 for emergency boiler repairs."
      heroImage={heroImage}
      heroImagePosition="left"
      heroCtaText="Request Service"
      heroCtaService="Boiler Services"
      
      // Service Details
      serviceTitle="Old Home Boiler Expertise"
      serviceDescription={
        <>
          <p className="mb-4">
            Central NJ is full of pre-1960 homes with steam radiators and hot water baseboard. We specialize in these older systems—not just modern forced air. Boiler failures in winter are dangerous. We respond fast to restore heat, especially for families with young children or elderly residents.
          </p>
          <p>
            We'll explain the trade-offs: Cast iron boilers last 30+ years but are less efficient. High-efficiency models (90%+ AFUE) save 20-30% on fuel but cost more upfront. We give honest recommendations—not sales pitches.
          </p>
        </>
      }
      benefits={[
        { text: "24/7 emergency boiler repair" },
        { text: "Cast iron and high-efficiency models" },
        { text: "Steam and hot water systems" },
        { text: "Oil, gas, and propane boilers" },
        { text: "Service/repair starting at $149" },
        { text: "New installation from $5,500" },
        { text: "Boiler replacement in 1-2 days" },
        { text: "All major brands serviced" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Diagnosis or In-Home Assessment",
          description: "For repairs: We diagnose heating loss, leaks, or efficiency issues. For replacements: We calculate heat load and recommend the right-sized boiler for your home."
        },
        {
          title: "Transparent Options & Pricing",
          description: "We present repair vs. replacement options with honest recommendations. If your boiler is 20+ years old, replacement often makes more financial sense."
        },
        {
          title: "Professional Installation or Repair",
          description: "Repairs completed same-day when possible. New boiler installations take 1-2 days including removal of your old unit, piping updates, and system testing."
        },
        {
          title: "System Testing & Training",
          description: "We test all zones, check for leaks, balance radiators, and train you on thermostat settings and system operation."
        },
      ]}
      
      // Pricing
      showPricing={true}
      pricingTitle="Boiler Service Pricing"
      pricingDescription={
        <div className="space-y-4">
          <p className="text-lg font-semibold">Service/Repair: $149+ | New Installation: From $5,500</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>• $149 diagnostic fee (waived with repair)</li>
            <li>• Common repairs: $200-$800 (parts + labor)</li>
            <li>• Cast iron boiler replacement: $5,500-$8,000</li>
            <li>• High-efficiency boiler: $7,000-$10,000</li>
            <li>• Includes: Removal, installation, piping, testing</li>
            <li>• Oil-to-gas conversions: See dedicated page</li>
            <li>• 5-year labor warranty on new installs</li>
            <li>• Emergency service available 24/7</li>
          </ul>
        </div>
      }
      
      // FAQ
      faqs={[
        {
          question: "Should I repair or replace my boiler?",
          answer: "If your boiler is under 15 years old and repair costs less than $1,200, repair usually makes sense. If it's 20+ years old, inefficient, or requires frequent repairs, replacement is more cost-effective."
        },
        {
          question: "What's the difference between steam and hot water boilers?",
          answer: "Steam boilers heat water to create steam for radiators (common in pre-1950 homes). Hot water boilers circulate heated water through baseboard or radiators (common in 1950-1990 homes). We service both."
        },
        {
          question: "How long does boiler installation take?",
          answer: "Most boiler replacements take 1-2 days. We remove your old boiler, install the new unit, update piping/zone valves if needed, and test all zones before we leave."
        },
        {
          question: "Can you convert my oil boiler to gas?",
          answer: "Yes—but that's a specialized service. See our Oil-to-Gas Conversion page for details. It typically takes 2-3 days and qualifies for PSE&G rebates up to $3,000."
        },
      ]}
      
      // Related Services
      relatedServices={[
        { title: "Oil-to-Gas Conversions", path: "/services/oil-to-gas-conversion", description: "Convert your oil boiler to natural gas" },
        { title: "Emergency HVAC Service", path: "/services/emergency-hvac", description: "24/7 urgent boiler repairs" },
        { title: "HVAC Maintenance", path: "/services/hvac-maintenance", description: "Annual boiler tune-ups prevent breakdowns" },
      ]}
    />
  );
};

export default BoilerServices;
