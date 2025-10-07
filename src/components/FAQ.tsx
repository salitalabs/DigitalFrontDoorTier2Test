import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How much does an oil-to-gas conversion cost in New Jersey?",
    answer: "Typical range: $8,500-$12,000 before rebates. With PSE&G rebates (up to $3,000), most homeowners pay $5,500-$9,000. We handle all rebate paperwork for you, making the process hassle-free.",
  },
  {
    question: "Do you offer financing on new HVAC systems?",
    answer: "Yes - 0% APR for 12 months or extended terms up to 120 months. Approval in under 5 minutes. We work with you to find financing options that fit your budget.",
  },
  {
    question: "How often should I service my HVAC system?",
    answer: "Twice yearly - spring (AC) and fall (heating). Our $349 annual plan covers both visits and includes priority emergency service. Regular maintenance extends equipment life by 5+ years.",
  },
  {
    question: "What PSE&G rebates am I eligible for?",
    answer: "Depends on your current system and upgrade. We offer a free 15-minute rebate assessment. Most oil-to-gas conversions qualify for $3,000+. Other rebates include high-efficiency furnaces (up to $1,200) and central AC (up to $800).",
  },
  {
    question: "Do you charge extra for emergency weekend service?",
    answer: "No overtime fees for established maintenance plan customers. Non-plan customers: standard $149 diagnostic applies 24/7. We respond fast with an average 45-minute arrival time in Middlesex County.",
  },
  {
    question: "How long does a furnace installation take?",
    answer: "Most installations: 1 day (6-8 hours). Complex jobs (ductwork modifications, oil-to-gas): 2-3 days. We'll provide a detailed timeline during your free estimate.",
  },
  {
    question: "Can you service HVAC systems installed by other companies?",
    answer: "Absolutely. We service all major brands regardless of who installed them. Our NATE-certified technicians have an average of 12+ years of experience with all HVAC systems.",
  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground">
              Common questions about HVAC services in Central New Jersey
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`} 
                className="border border-border/50 rounded-xl px-6 bg-white hover:shadow-md transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-lg font-bold hover:text-accent py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 text-center p-8 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl border-2 border-accent/20 shadow-lg">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-6 text-lg">
              Our friendly team is here to help! Give us a call for immediate assistance.
            </p>
            <a
              href="tel:+17325550123"
              className="inline-flex items-center gap-2 text-xl font-bold text-accent hover:text-accent/80 hover:scale-105 transition-all duration-300"
            >
              Call (732) 555-0123
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};