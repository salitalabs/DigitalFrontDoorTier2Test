import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const ACInstallation = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="Air Conditioning Installation in Newark, NJ"
      description="Professional AC installation services in Newark and surrounding areas. Get energy-efficient cooling systems installed by certified technicians. Free quotes!"
      keywords="AC installation, air conditioning installation, central air, Newark NJ, AC contractor, cooling system"
      
      // Hero
      heroTitle="Professional AC Installation"
      heroSubtitle="AIR CONDITIONING INSTALLATION"
      heroDescription="Stay cool all summer with a new energy-efficient air conditioning system. Expert installation by certified technicians with top brands."
      heroImage={heroImage}
      heroImagePosition="left"
      heroCtaService="AC Installation"
      
      // Service Details
      serviceTitle="Complete Air Conditioning Installation"
      serviceDescription={
        <>
          <p className="mb-4">
            Don't suffer through another hot New Jersey summer! We install high-efficiency air conditioning systems that keep your home comfortable while minimizing energy costs.
          </p>
          <p>
            Whether you need central air conditioning, a ductless mini-split system, or a heat pump, our expert technicians will recommend and install the perfect cooling solution for your home.
          </p>
        </>
      }
      benefits={[
        { text: "Expert system sizing and selection" },
        { text: "Certified professional installation" },
        { text: "All major brands available" },
        { text: "Energy-efficient systems that lower bills" },
        { text: "Ductwork inspection and optimization" },
        { text: "Programmable thermostat included" },
        { text: "Complete testing and balancing" },
        { text: "Manufacturer warranty registration" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Home Assessment",
          description: "We evaluate your cooling needs and home layout"
        },
        {
          title: "System Design",
          description: "We recommend the perfect AC system for your home"
        },
        {
          title: "Installation",
          description: "Our team installs your new system professionally"
        },
        {
          title: "Testing",
          description: "We test performance and train you on operation"
        },
      ]}
      
      // Pricing
      pricingDescription={
        <p>
          AC installation costs vary based on system size, efficiency rating, and installation complexity. Most residential installations range from $3,500-$8,000. We offer free quotes and financing options!
        </p>
      }
      
      // FAQ
      faqs={[
        {
          question: "What size AC system do I need?",
          answer: "System size depends on your home's square footage, insulation, sun exposure, and other factors. We perform detailed cooling load calculations to determine the perfect size."
        },
        {
          question: "Should I get central air or ductless?",
          answer: "If you have existing ductwork, central air is usually best. For homes without ducts or room additions, ductless mini-splits are an excellent option."
        },
        {
          question: "How long does installation take?",
          answer: "Most AC installations are completed in 1-2 days. Ductless systems can often be installed in one day, while systems requiring new ductwork may take 2-3 days."
        },
        {
          question: "What SEER rating should I choose?",
          answer: "Higher SEER ratings mean better efficiency and lower operating costs. We recommend at least 16 SEER for New Jersey. We'll help you balance efficiency with budget."
        },
        {
          question: "Do you offer maintenance plans?",
          answer: "Yes! We offer annual maintenance plans to keep your new AC running efficiently and catch small issues before they become expensive problems."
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
          description: "Keep your new AC running efficiently with regular maintenance"
        },
        {
          title: "HVAC Repair",
          path: "/services/hvac-repair",
          description: "Expert AC repair service when you need it"
        },
      ]}
    />
  );
};

export default ACInstallation;

