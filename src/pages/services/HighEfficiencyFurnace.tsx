import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const HighEfficiencyFurnace = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="High-Efficiency Furnace Installation | Summit Heating & Cooling"
      description="96%+ AFUE high-efficiency furnace installation with PSE&G rebates up to $1,200. 10-year warranty. Serving Central New Jersey since 2008."
      keywords="high-efficiency furnace, furnace installation, AFUE, PSE&G rebates, Central NJ, Edison NJ, energy savings"
      
      // Hero
      heroTitle="High-Efficiency Furnace Installation"
      heroSubtitle="96%+ AFUE SYSTEMS | PSE&G REBATES UP TO $1,200"
      heroDescription="Upgrade to a high-efficiency furnace and save up to 40% on heating costs. Our NATE-certified technicians install premium systems with extended warranties and help you maximize PSE&G rebates."
      heroImage={heroImage}
      heroImagePosition="right"
      heroCtaText="Get Free Estimate"
      heroCtaService="High-Efficiency Furnace Installation"
      
      // Service Details
      serviceTitle="Premium Furnace Installation with Maximum Rebates"
      serviceDescription={
        <>
          <p className="mb-4">
            Upgrade to a 96%+ AFUE high-efficiency furnace and start saving on your heating bills immediately. These modern systems use significantly less gas than older models, with the average Central NJ homeowner saving $600-$1,200 annually.
          </p>
          <p>
            We're PSE&G rebate experts with a 100% approval rate. Most customers receive $800-$1,200 back within 6 weeks, and we handle all the paperwork for you. Our 10-year parts and labor warranty far exceeds industry standards.
          </p>
        </>
      }
      benefits={[
        { text: "96%+ AFUE high-efficiency gas furnaces" },
        { text: "PSE&G rebates up to $1,200 per installation" },
        { text: "10-year parts and labor warranty included" },
        { text: "0% APR financing for 12 months available" },
        { text: "Same-day installation (most homes)" },
        { text: "Smart thermostat installation included" },
        { text: "Free energy savings assessment" },
        { text: "All major brands: Carrier, Trane, Lennox, Rheem" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Free In-Home Assessment",
          description: "We evaluate your home's heating needs, existing ductwork, and calculate your exact PSE&G rebate eligibility. No pushy sales—just honest recommendations."
        },
        {
          title: "Custom System Design",
          description: "We recommend the right-sized system for your home (not oversized like competitors do). You'll get a detailed quote with rebates already factored in."
        },
        {
          title: "Professional Installation",
          description: "Our team completes most installations in 6-8 hours. We protect your floors, remove your old furnace, and test everything before we leave."
        },
        {
          title: "Rebate Paperwork Handled",
          description: "We submit all PSE&G paperwork for you and follow up to ensure you receive your rebate check (typically 4-6 weeks)."
        },
      ]}
      
      // Pricing
      showPricing={true}
      pricingTitle="Transparent Furnace Pricing"
      pricingDescription={
        <div className="space-y-4">
          <p className="text-lg font-semibold">Starting at $4,200 after PSE&G rebates</p>
          <p className="text-muted-foreground">Complete high-efficiency furnace installation including:</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>• 96%+ AFUE gas furnace (Carrier, Trane, or Lennox)</li>
            <li>• Professional installation with code compliance</li>
            <li>• Smart thermostat (Google Nest or Honeywell)</li>
            <li>• 10-year parts & labor warranty</li>
            <li>• Old furnace removal and disposal</li>
            <li>• PSE&G rebate application ($1,200 value)</li>
            <li>• First-year annual maintenance included</li>
            <li>• 0% financing available (12-month terms)</li>
          </ul>
        </div>
      }
      
      // FAQ
      faqs={[
        {
          question: "What size furnace do I need for my home?",
          answer: "Furnace sizing depends on your home's square footage, insulation, windows, and layout. We perform a Manual J load calculation (industry standard) to ensure proper sizing. Oversized furnaces waste energy and wear out faster."
        },
        {
          question: "How long does installation take?",
          answer: "Most furnace installations take 6-8 hours (same day). Complex jobs requiring ductwork modifications or oil-to-gas conversions take 2-3 days. We'll give you an exact timeline during your free estimate."
        },
        {
          question: "Do I really need to replace my old furnace?",
          answer: "If your furnace is 15+ years old, repairs frequently cost over $500, or your heating bills keep rising, replacement is usually more cost-effective. We'll give you honest advice—not a sales pitch."
        },
        {
          question: "What's the difference between 80% and 96% AFUE?",
          answer: "AFUE measures efficiency. An 80% AFUE furnace wastes 20 cents of every dollar on heat loss. A 96% furnace wastes only 4 cents. The upgrade pays for itself in 3-5 years through energy savings."
        },
      ]}
      
      // Related Services
      relatedServices={[
        { title: "Oil-to-Gas Conversions", path: "/services/oil-to-gas-conversion", description: "Switch from oil to natural gas and save even more" },
        { title: "HVAC Maintenance Plans", path: "/services/hvac-maintenance", description: "Extend your furnace life with annual tune-ups" },
        { title: "Indoor Air Quality", path: "/services/indoor-air-quality", description: "Maximize efficiency with smart home integration" },
      ]}
    />
  );
};

export default HighEfficiencyFurnace;
