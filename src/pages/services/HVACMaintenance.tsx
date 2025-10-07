import { ServicePageTemplate } from "@/components/ServicePageTemplate";
import heroImage from "@/assets/hero-hvac.jpg";

const HVACMaintenance = () => {
  return (
    <ServicePageTemplate
      // SEO
      title="HVAC Maintenance Services in Newark, NJ"
      description="Preventive HVAC maintenance in Newark and surrounding areas. Keep your system running efficiently and avoid costly breakdowns. Annual maintenance plans available."
      keywords="HVAC maintenance, furnace maintenance, AC tune-up, preventive maintenance, Newark NJ, HVAC service plan"
      
      // Hero
      heroTitle="HVAC Maintenance & Tune-Ups"
      heroSubtitle="PREVENTIVE MAINTENANCE"
      heroDescription="Keep your HVAC system running efficiently and reliably with regular professional maintenance. Prevent breakdowns and extend system life."
      heroImage={heroImage}
      heroImagePosition="left"
      heroCtaService="HVAC Maintenance"
      
      // Service Details
      serviceTitle="Comprehensive HVAC Maintenance"
      serviceDescription={
        <>
          <p className="mb-4">
            Regular maintenance is the key to keeping your HVAC system running efficiently, preventing costly breakdowns, and extending the life of your equipment.
          </p>
          <p>
            Our comprehensive maintenance service includes a detailed inspection, cleaning, and tune-up of your entire heating and cooling system. We catch small issues before they become expensive problems.
          </p>
        </>
      }
      benefits={[
        { text: "Prevent unexpected breakdowns" },
        { text: "Lower energy bills" },
        { text: "Extend system lifespan" },
        { text: "Maintain manufacturer warranty" },
        { text: "Improve indoor air quality" },
        { text: "Priority emergency service" },
        { text: "Discounts on repairs" },
        { text: "Detailed service reports" },
      ]}
      
      // Process
      processSteps={[
        {
          title: "Inspection",
          description: "Thorough inspection of all system components"
        },
        {
          title: "Cleaning",
          description: "Clean coils, filters, and critical components"
        },
        {
          title: "Tune-Up",
          description: "Adjust and calibrate for optimal performance"
        },
        {
          title: "Report",
          description: "Receive detailed report with recommendations"
        },
      ]}
      
      // Pricing
      pricingDescription={
        <p>
          Single maintenance visits start at $89. Annual maintenance plans start at just $189/year and include two visits (spring and fall), priority service, and discounts on repairs. Save money and protect your investment!
        </p>
      }
      
      // FAQ
      faqs={[
        {
          question: "How often should I have maintenance?",
          answer: "We recommend maintenance twice per year - once in spring before cooling season and once in fall before heating season. This ensures optimal performance year-round."
        },
        {
          question: "What's included in maintenance?",
          answer: "Our maintenance includes filter replacement, coil cleaning, electrical connections check, refrigerant level check, thermostat calibration, safety controls test, and a comprehensive system inspection."
        },
        {
          question: "Can I do maintenance myself?",
          answer: "While changing filters regularly is important, professional maintenance catches issues that aren't visible and requires specialized tools and expertise. DIY maintenance often misses critical issues."
        },
        {
          question: "What are the benefits of a maintenance plan?",
          answer: "Maintenance plan members get priority scheduling, discounted repairs, no trip charges, and the peace of mind that comes with regular professional service."
        },
        {
          question: "Is maintenance really necessary?",
          answer: "Yes! Regular maintenance prevents 95% of HVAC breakdowns, improves efficiency by up to 30%, extends system life by years, and is often required to maintain manufacturer warranties."
        },
      ]}
      
      // Related Services
      relatedServices={[
        {
          title: "HVAC Repair",
          path: "/services/hvac-repair",
          description: "Fast repair service if issues are found during maintenance"
        },
        {
          title: "HVAC Installation",
          path: "/services/hvac-installation",
          description: "Replace your aging system with a new efficient unit"
        },
        {
          title: "AC Installation",
          path: "/services/ac-installation",
          description: "Professional air conditioning installation"
        },
      ]}
    />
  );
};

export default HVACMaintenance;

