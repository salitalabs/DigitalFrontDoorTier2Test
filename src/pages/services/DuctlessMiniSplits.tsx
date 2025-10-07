import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const DuctlessMiniSplits = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="Ductless Mini-Split Systems | Summit Heating & Cooling"
      description="Mitsubishi Diamond Dealer. Perfect for older NJ homes without ductwork. Zone control cuts bills 30%. Single-zone from $3,200. Serving Central New Jersey."
      keywords="ductless mini-split, ductless AC, Mitsubishi, zone control, Central NJ, Edison NJ, no ductwork"
      
      // Hero
      heroTitle="Ductless Mini-Split Systems"
      heroSubtitle="MITSUBISHI DIAMOND DEALER | ZONE CONTROL"
      heroDescription="Perfect for older New Jersey homes without ductwork, room additions, or multi-zone temperature control. As a Mitsubishi Diamond Dealer, we install premium ductless systems backed by industry-leading warranties."
      heroImage={heroImage}
      heroImagePosition="left"
      heroCtaText="Get Free Estimate"
      heroCtaService="Ductless Mini-Split Systems"
      
      // Service Details
      serviceTitle="Expert Ductless Installation for NJ Homes"
      serviceDescription={
        <>
          <p className="mb-4">
            Many Central NJ homes built before 1960 lack ductwork. Mini-splits provide modern comfort without expensive duct installation or losing closet space. As a Mitsubishi Diamond Dealer, we install premium systems that heat efficiently down to -13°F and cool up to 109°F—perfect for NJ's variable climate.
          </p>
          <p>
            Zone control lets you set different temperatures per room, cutting energy bills by 30% on average. Why heat or cool rooms you're not using? Our whisper-quiet systems run at just 19 dB—quieter than a library.
          </p>
        </>
      }
      benefits={[
        { text: "Mitsubishi Diamond Dealer status" },
        { text: "No ductwork required" },
        { text: "Single-zone systems from $3,200" },
        { text: "Multi-zone systems from $6,500" },
        { text: "Zone control cuts energy bills by 30%" },
        { text: "Heats and cools year-round" },
        { text: "Whisper-quiet operation (19 dB)" },
        { text: "Smart home integration available" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Home Assessment",
          description: "We evaluate your rooms, identify the best wall locations for indoor units, and determine outdoor unit placement. We also check electrical capacity."
        },
        {
          title: "Custom Zone Design",
          description: "We design a system that heats/cools only the rooms you use. No more paying to condition empty spaces—save 30% vs. central HVAC."
        },
        {
          title: "Professional Installation",
          description: "We run refrigerant lines through small 3-inch holes (not walls), mount units, and connect everything. Most single-zone installs take 4-6 hours."
        },
        {
          title: "System Training & Warranty",
          description: "We train you on remote controls, smartphone apps, and energy-saving features. All Mitsubishi systems include extended warranties."
        },
      ]}
      
      // Pricing
      showPricing={true}
      pricingTitle="Mini-Split System Pricing"
      pricingDescription={
        <div className="space-y-4">
          <p className="text-lg font-semibold">Single-Zone: $3,200 | Multi-Zone: $6,500+</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>• Single-zone (1 room): $3,200-$4,500</li>
            <li>• Multi-zone (2-3 rooms): $6,500-$9,000</li>
            <li>• Multi-zone (4-5 rooms): $10,000-$14,000</li>
            <li>• Includes: Equipment, installation, startup</li>
            <li>• Mitsubishi extended warranty included</li>
            <li>• Smart thermostat/app control</li>
            <li>• 0% APR financing for 12 months</li>
            <li>• First-year maintenance included</li>
          </ul>
        </div>
      }
      
      // FAQ
      faqs={[
        {
          question: "What's the advantage of ductless over central HVAC?",
          answer: "Ductless systems offer zone control (save 30% on energy), no ductwork installation (saves $5,000-$10,000), and no energy loss through ducts (central systems lose 20-30% of energy in ductwork)."
        },
        {
          question: "How many indoor units do I need?",
          answer: "It depends on your layout and goals. Most homeowners install 1-3 units for main living areas (living room, master bedroom, kitchen). We'll design a system based on your usage patterns—not oversell units you don't need."
        },
        {
          question: "Can mini-splits heat in winter?",
          answer: "Yes! Mitsubishi Hyper-Heat systems are specifically designed for cold climates and work efficiently down to -13°F. They're more energy-efficient than baseboard heat or oil furnaces."
        },
        {
          question: "Are mini-splits noisy?",
          answer: "No—they're whisper-quiet at 19 dB (quieter than a library). Outdoor units are also quieter than traditional central AC condensers."
        },
      ]}
      
      // Related Services
      relatedServices={[
        { title: "Central AC Installation", path: "/services/central-ac", description: "Traditional central air for homes with ductwork" },
        { title: "Indoor Air Quality", path: "/services/indoor-air-quality", description: "Whole-home filtration and humidification" },
        { title: "HVAC Maintenance", path: "/services/hvac-maintenance", description: "Keep your mini-split running efficiently" },
      ]}
    />
  );
};

export default DuctlessMiniSplits;
