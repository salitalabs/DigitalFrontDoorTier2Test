import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Routes, Route } from "react-router-dom";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import About from "./pages/About";
import ServiceAreas from "./pages/ServiceAreas";
import Services from "./pages/Services";
import HVACMaintenance from "./pages/services/HVACMaintenance";
import OilToGasConversion from "./pages/services/OilToGasConversion";
import EmergencyHVAC from "./pages/services/EmergencyHVAC";
import HighEfficiencyFurnace from "./pages/services/HighEfficiencyFurnace";
import CentralAC from "./pages/services/CentralAC";
import DuctlessMiniSplits from "./pages/services/DuctlessMiniSplits";
import BoilerServices from "./pages/services/BoilerServices";
import IndoorAirQuality from "./pages/services/IndoorAirQuality";

const App = () => (
  <>
    <ScrollToTop />
    <Toaster />
    <Sonner />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/about" element={<About />} />
      <Route path="/service-areas" element={<ServiceAreas />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/emergency-hvac" element={<EmergencyHVAC />} />
      <Route path="/services/oil-to-gas-conversion" element={<OilToGasConversion />} />
      <Route path="/services/high-efficiency-furnace" element={<HighEfficiencyFurnace />} />
      <Route path="/services/central-ac" element={<CentralAC />} />
      <Route path="/services/ductless-mini-splits" element={<DuctlessMiniSplits />} />
      <Route path="/services/boiler-services" element={<BoilerServices />} />
      <Route path="/services/hvac-maintenance" element={<HVACMaintenance />} />
      <Route path="/services/indoor-air-quality" element={<IndoorAirQuality />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
);

export default App;
