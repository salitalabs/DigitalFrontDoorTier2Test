import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const HVACInstallation = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="Professional HVAC Installation Services in Newark, NJ"
      description="Expert HVAC installation services in Newark and surrounding areas. Get energy-efficient heating and cooling systems installed by certified technicians. Free quotes available."
      keywords="HVAC installation, heating installation, cooling installation, Newark NJ, HVAC contractor, furnace installation, AC installation"
      
      // Hero
      heroTitle="Professional HVAC Installation"
      heroSubtitle="HVAC INSTALLATION SERVICES"
      heroDescription="Get a new energy-efficient HVAC system installed by certified professionals. We handle everything from system selection to installation and testing."
      heroImage={heroImage}
      heroImagePosition="left"
      heroCtaService="HVAC Installation"
      
      // Service Details
      serviceTitle="Complete HVAC Installation Services"
      serviceDescription={
        <>
          <p className="mb-4">
            Whether you're building a new home, replacing an old system, or upgrading to a more efficient unit, our expert technicians will ensure your new HVAC system is installed correctly and performs optimally for years to come.
          </p>
          <p>
            We work with all major brands including Carrier, Trane, Lennox, Rheem, Goodman, and York, helping you choose the perfect system for your home's size, layout, and budget.
          </p>
        </>
      }
      benefits={[
        { text: "Expert system sizing and load calculations" },
        { text: "Installation by certified HVAC technicians" },
        { text: "All major brands available" },
        { text: "Energy-efficient system recommendations" },
        { text: "Complete ductwork inspection and repair" },
        { text: "Thermostat installation and programming" },
        { text: "System testing and quality assurance" },
        { text: "Manufacturer warranty registration" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Free Consultation",
          description: "We assess your home and discuss your heating and cooling needs"
        },
        {
          title: "System Selection",
          description: "We recommend the perfect system for your home and budget"
        },
        {
          title: "Professional Installation",
          description: "Our certified technicians install your new system with precision"
        },
        {
          title: "Testing & Training",
          description: "We test everything and train you on your new system"
        },
      ]}
      
      // Pricing
      pricingDescription={
        <p>
          HVAC installation costs vary based on system size, brand, and complexity. We offer free, no-obligation quotes and work with your budget to find the best solution. Financing options available for qualified customers.
        </p>
      }
      
      // FAQ
      faqs={[
        {
          question: "How long does HVAC installation take?",
          answer: "Most residential HVAC installations take 1-2 days. Complex installations with ductwork modifications may take 2-3 days. We'll provide an accurate timeline during your consultation."
        },
        {
          question: "What size HVAC system do I need?",
          answer: "System size depends on your home's square footage, insulation, windows, and climate. We perform detailed load calculations to ensure proper sizing - never too big or too small."
        },
        {
          question: "Do you offer financing?",
          answer: "Yes, we offer flexible financing options for qualified customers, making it easier to afford a new energy-efficient HVAC system."
        },
        {
          question: "What brands do you install?",
          answer: "We install all major HVAC brands including Carrier, Trane, Lennox, Rheem, Goodman, and York. We'll help you choose the best brand for your needs and budget."
        },
        {
          question: "What's included in the installation?",
          answer: "Our installation includes complete system installation, ductwork inspection and sealing, thermostat installation, system testing, debris removal, and customer training."
        },
      ]}
      
      // Related Services
      relatedServices={[
        {
          title: "HVAC Maintenance",
          path: "/services/hvac-maintenance",
          description: "Keep your new system running efficiently with regular maintenance"
        },
        {
          title: "AC Installation",
          path: "/services/ac-installation",
          description: "Professional air conditioning installation services"
        },
        {
          title: "Oil to Gas Conversion",
          path: "/services/oil-to-gas-conversion",
          description: "Convert your old oil system to efficient natural gas"
        },
      ]}
    />
  );
};

export default HVACInstallation;
