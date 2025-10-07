import { useState } from "react";
import { User, Phone, Mail, MapPin, MessageSquare, Wrench, Home, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { submitToWebhook, type FormSubmission } from "@/config/webhooks";

const services = [
  "Central AC Installation & Repair",
  "Boiler Services (Oil, Gas, Propane)",
  "Ductless Mini-Split Systems",
  "Emergency HVAC Service",
  "High-Efficiency Furnace Installation",
  "HVAC Maintenance & Tune-Ups",
  "Indoor Air Quality Solutions",
  "Oil-to-Gas Conversions",
];

const homeAgeOptions = [
  "0-10 years",
  "10-25 years",
  "25-50 years",
  "50+ years",
  "Not sure",
];

const fuelTypeOptions = [
  "Natural Gas",
  "Oil",
  "Propane",
  "Electric",
  "Not sure",
];

export const ContactForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    zipCode: "",
    service: "",
    homeAge: "",
    fuelType: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic validation
    if (!formData.name || !formData.phone || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // Prepare submission data
    const submission: FormSubmission = {
      ...formData,
      timestamp: new Date().toISOString(),
      source: "website_hero_form",
    };

    try {
      const success = await submitToWebhook(submission);

      if (success) {
        toast({
          title: "Thank You!",
          description: "We'll call you within 15 minutes during business hours (Mon-Sat).",
        });

        // Reset form
        setFormData({
          name: "",
          phone: "",
          email: "",
          zipCode: "",
          service: "",
          homeAge: "",
          fuelType: "",
          message: "",
        });
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      toast({
        title: "Oops!",
        description: "Something went wrong. Please call us at (732) 555-0123.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="relative">
        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          name="name"
          placeholder="Your Name*"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
      </div>

      <div className="relative">
        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number*"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
      </div>

      <div className="relative">
        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="email"
          name="email"
          placeholder="Email Address*"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
      </div>

      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          name="zipCode"
          placeholder="Zip Code*"
          value={formData.zipCode}
          onChange={handleChange}
          required
          className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
      </div>

      <div className="relative">
        <Wrench className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none z-10" />
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent appearance-none bg-white"
        >
          <option value="">Select Service</option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>

      {/* Conditionally show Home Age only when service is selected */}
      {formData.service && (
        <div className="relative animate-in fade-in slide-in-from-top-2 duration-300">
          <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none z-10" />
          <select
            name="homeAge"
            value={formData.homeAge}
            onChange={handleChange}
            className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent appearance-none bg-white"
          >
            <option value="">Home Age (Optional)</option>
            {homeAgeOptions.map((age) => (
              <option key={age} value={age}>
                {age}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Conditionally show Fuel Type only when service is selected */}
      {formData.service && (
        <div className="relative animate-in fade-in slide-in-from-top-2 duration-300">
          <Flame className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none z-10" />
          <select
            name="fuelType"
            value={formData.fuelType}
            onChange={handleChange}
            className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent appearance-none bg-white"
          >
            <option value="">Current Fuel Type (Optional)</option>
            {fuelTypeOptions.map((fuel) => (
              <option key={fuel} value={fuel}>
                {fuel}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="relative">
        <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-muted-foreground" />
        <textarea
          name="message"
          placeholder="Tell us about your HVAC needs (Optional)"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-6 text-lg"
      >
        {isSubmitting ? "Sending..." : "Get Free Estimate"}
      </Button>

      <p className="text-xs text-center text-muted-foreground mt-2">
        We'll call you within 15 minutes during business hours (Mon-Sat). After-hours inquiries receive a text confirmation within 5 minutes.
      </p>
    </form>
  );
};
