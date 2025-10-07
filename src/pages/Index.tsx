import { TopInfoBar } from "@/components/TopInfoBar";
import { EmergencyBanner } from "@/components/EmergencyBanner";
import { Navigation } from "@/components/Navigation";
import { HeroNew } from "@/components/HeroNew";
import { ServiceIconsBar } from "@/components/ServiceIconsBar";
import { Services } from "@/components/Services";
import { TrustSection } from "@/components/TrustSection";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { ServiceGuarantee } from "@/components/ServiceGuarantee";
import { Testimonials } from "@/components/Testimonials";
import { ServiceAreasMap } from "@/components/ServiceAreasMap";
import { FAQ } from "@/components/FAQ";
import { PartnerLogos } from "@/components/PartnerLogos";
import { CTABanner } from "@/components/CTABanner";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const Index = () => {
  return (
    <div className="min-h-screen">
      <EmergencyBanner />
      <Navigation />
      <div className="pt-[100px]">
        {/* Add padding-top to account for fixed navigation + top bar */}
        <HeroNew />
        <ServiceIconsBar />
        <Services />
        <TrustSection />
        <ServicesShowcase />
        <ServiceGuarantee />
        <Testimonials />
        <ServiceAreasMap />
        <FAQ />
        <PartnerLogos />
        <CTABanner />
        <ContactSection />
        <Footer />
      </div>
      <BackToTop />
    </div>
  );
};

export default Index;
