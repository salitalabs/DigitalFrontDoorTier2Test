import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const IndoorAirQuality = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="Indoor Air Quality Solutions | Summit Heating & Cooling"
      description="UV lights, whole-home humidifiers, HEPA filtration for allergy and asthma relief. Address NJ allergen/mold concerns. Starting at $800."
      keywords="indoor air quality, UV lights, HEPA filtration, humidifiers, allergies, asthma, Central NJ, Edison NJ"
      
      // Hero
      heroTitle="Indoor Air Quality Solutions"
      heroSubtitle="UV LIGHTS | HUMIDIFIERS | HEPA FILTRATION"
      heroDescription="Breathe easier with professional indoor air quality solutions. From UV germicidal lights to whole-home HEPA filtration, we help New Jersey families address allergies, asthma, mold, and dry air issues."
      heroImage={heroImage}
      heroImagePosition="right"
      heroCtaText="Get Free Assessment"
      heroCtaService="Indoor Air Quality Solutions"
      
      // Service Details
      serviceTitle="Comprehensive Air Quality Improvement"
      serviceDescription={
        <>
          <p className="mb-4">
            HEPA filtration removes 99.97% of pollen, pet dander, and dust mites. Many clients report fewer allergy symptoms and better sleep within weeks. UV germicidal lights installed in your air handler kill mold spores, bacteria, and viruses before they circulate through your home.
          </p>
          <p>
            Whole-home dehumidifiers prevent mold growth in basements and crawl spaces—common in older Central NJ homes with poor ventilation. Whole-home humidifiers eliminate dry skin, static shocks, and cracked wood floors caused by furnace heat in winter.
          </p>
        </>
      }
      benefits={[
        { text: "UV germicidal lights (kill mold/bacteria)" },
        { text: "Whole-home HEPA filtration systems" },
        { text: "Whole-home humidifiers and dehumidifiers" },
        { text: "Electronic air cleaners" },
        { text: "Ventilation and fresh air systems" },
        { text: "Air quality testing available" },
        { text: "Starting at $800 per solution" },
        { text: "Maintenance plans available" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Indoor Air Quality Assessment",
          description: "We evaluate your home's air quality concerns (allergies, dry air, musty odors, dust buildup) and inspect your current HVAC system and filtration."
        },
        {
          title: "Customized Solution Recommendation",
          description: "We recommend the right combination of UV lights, filtration, or humidification based on your specific issues—not a one-size-fits-all approach."
        },
        {
          title: "Professional Installation",
          description: "We install systems directly into your HVAC ductwork for whole-home coverage. Most installations take 2-4 hours with minimal disruption."
        },
        {
          title: "Testing & Maintenance Plan",
          description: "We test air quality improvements and set up maintenance reminders for filter changes, UV bulb replacement, and system cleaning."
        },
      ]}
      
      // Pricing
      showPricing={true}
      pricingTitle="Indoor Air Quality Pricing"
      pricingDescription={
        <div className="space-y-4">
          <p className="text-lg font-semibold">Starting at $800 per solution</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>• UV germicidal light: $800-$1,200</li>
            <li>• Whole-home HEPA filtration: $1,200-$2,500</li>
            <li>• Whole-home humidifier: $1,000-$1,800</li>
            <li>• Whole-home dehumidifier: $1,500-$2,500</li>
            <li>• Electronic air cleaner: $1,200-$2,000</li>
            <li>• Air quality testing: $150 (credited toward install)</li>
            <li>• Includes: Equipment, installation, startup</li>
            <li>• Annual maintenance: $89/system per year</li>
          </ul>
        </div>
      }
      
      // FAQ
      faqs={[
        {
          question: "Will an air purifier help with my allergies?",
          answer: "Whole-home HEPA filtration is far more effective than portable units. It captures 99.97% of allergens as air circulates through your HVAC system—not just in one room. Most allergy sufferers notice improvement within 2-4 weeks."
        },
        {
          question: "Do UV lights really kill mold and bacteria?",
          answer: "Yes. UV-C germicidal lights destroy the DNA of mold spores, bacteria, and viruses. The CDC and hospitals use UV technology for air sterilization. We install them inside your air handler where they work 24/7."
        },
        {
          question: "Can I just change my HVAC filter more often?",
          answer: "Standard 1-inch filters only catch large particles (dust, lint). They don't remove pollen, mold spores, or bacteria. Whole-home systems use 4-6 inch MERV 13-16 filters or HEPA filtration for true air purification."
        },
        {
          question: "How often do UV lights need to be replaced?",
          answer: "UV bulbs lose effectiveness after 12-18 months and should be replaced annually. We offer maintenance plans that include UV bulb replacement and filter changes."
        },
      ]}
      
      // Related Services
      relatedServices={[
        { title: "HVAC Maintenance Plans", path: "/services/hvac-maintenance", description: "Include filter changes and IAQ system checkups" },
        { title: "Ductless Mini-Splits", path: "/services/ductless-mini-splits", description: "Many include built-in air filtration" },
        { title: "High-Efficiency Furnaces", path: "/services/high-efficiency-furnace", description: "Modern systems work better with IAQ upgrades" },
      ]}
    />
  );
};

export default IndoorAirQuality;
