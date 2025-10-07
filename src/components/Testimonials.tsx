import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    id: 1,
    text: "They converted our oil furnace to gas in 3 days and handled all the PSE&G paperwork. Saved us $3,000!",
    author: "Maria R.",
    location: "Newark, NJ",
    platform: "Google",
    rating: 5,
    initials: "MR",
  },
  {
    id: 2,
    text: "AC died on July 4th weekend - they came out same day and had us cool in 2 hours.",
    author: "Tom K.",
    location: "Jersey City, NJ",
    platform: "Google",
    rating: 5,
    initials: "TK",
  },
  {
    id: 3,
    text: "Family-owned and it shows. No pressure, honest pricing, and they actually explained what was wrong.",
    author: "Jennifer L.",
    location: "Edison, NJ",
    platform: "Yelp",
    rating: 5,
    initials: "JL",
  },
  {
    id: 4,
    text: "Best decision switching to Summit Heating & Cooling. Our heating bills dropped 40% after the oil-to-gas conversion.",
    author: "David P.",
    location: "Newark, NJ",
    platform: "Angi",
    rating: 5,
    initials: "DP",
  },
  {
    id: 5,
    text: "Annual maintenance kept our 15-year-old furnace running perfectly. They just saved us $6K on a replacement.",
    author: "Lisa M.",
    location: "Elizabeth, NJ",
    platform: "Google",
    rating: 5,
    initials: "LM",
  },
];

const platformColors = {
  Google: "bg-blue-500",
  Yelp: "bg-red-500",
  Angi: "bg-green-600",
};

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Create infinite loop by duplicating testimonials
  const extendedTestimonials = [
    ...testimonials.slice(-itemsPerView), // Clone last few items at start
    ...testimonials,
    ...testimonials.slice(0, itemsPerView), // Clone first few items at end
  ];

  // Start at the first real item (after the clones at the beginning)
  const initialIndex = itemsPerView;

  // Responsive items per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Initialize to the first real testimonial
  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  // Handle infinite loop reset
  useEffect(() => {
    // After transition completes, check if we need to reset position
    if (!isTransitioning) return;

    const resetTimer = setTimeout(() => {
      setIsTransitioning(false);
      
      // If we've reached the cloned end, instantly reset to the real beginning
      if (currentIndex >= itemsPerView + testimonials.length) {
        setCurrentIndex(itemsPerView);
      }
      // If we've reached the cloned beginning, instantly reset to the real end  
      else if (currentIndex < itemsPerView) {
        setCurrentIndex(itemsPerView + testimonials.length - 1);
      }
    }, 700); // Match the transition duration

    return () => clearTimeout(resetTimer);
  }, [currentIndex, itemsPerView, isTransitioning]);

  // Auto-rotation
  useEffect(() => {
    if (!isPaused && !isTransitioning) {
      const timer = setInterval(() => {
        setIsTransitioning(true);
        setCurrentIndex((prev) => prev + 1);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isPaused, isTransitioning]);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const goToSlide = (slideIndex: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(itemsPerView + slideIndex * itemsPerView);
  };

  // Calculate total slides (pages of testimonials) - only for the original testimonials
  const totalSlides = Math.ceil(testimonials.length / itemsPerView);
  // Calculate which page we're on (accounting for the offset from clones)
  const actualIndex = currentIndex - itemsPerView;
  const currentSlide = Math.floor((actualIndex >= 0 ? actualIndex : testimonials.length + actualIndex) / itemsPerView) % totalSlides;

  // Calculate the transform offset for smooth sliding
  const getTransformValue = () => {
    const cardWidth = 100 / itemsPerView;
    const offset = -(currentIndex * cardWidth);
    return `translateX(${offset}%)`;
  };

  return (
    <section
      className="py-20 bg-gradient-to-br from-secondary/30 to-background relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-navy rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
            <Quote className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what homeowners across New Jersey
            are saying about our service.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 hidden md:flex bg-white shadow-lg hover:bg-accent hover:text-accent-foreground transition-all"
            onClick={prevSlide}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 hidden md:flex bg-white shadow-lg hover:bg-accent hover:text-accent-foreground transition-all"
            onClick={nextSlide}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          {/* Testimonial Cards - Smooth Sliding Container */}
          <div className="overflow-hidden">
            <div 
              className={`flex ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
              style={{ transform: getTransformValue() }}
            >
              {extendedTestimonials.map((testimonial, idx) => (
                <div
                  key={`testimonial-${idx}`}
                  className={`flex-shrink-0 px-3 ${
                    itemsPerView === 1 ? 'w-full' :
                    itemsPerView === 2 ? 'w-1/2' :
                    'w-1/3'
                  }`}
                >
                  <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-white">
                    <CardContent className="p-6">
                      {/* Platform Badge */}
                      <div className="flex justify-between items-start mb-4">
                        <div
                          className={`${
                            platformColors[testimonial.platform as keyof typeof platformColors]
                          } text-white text-xs font-bold px-3 py-1 rounded-full`}
                        >
                          {testimonial.platform}
                        </div>
                        <Quote className="w-8 h-8 text-accent/20" />
                      </div>

                      {/* Star Rating */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-foreground text-base leading-relaxed mb-6 min-h-[120px]">
                        "{testimonial.text}"
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center gap-3 pt-4 border-t border-border">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent/70 flex items-center justify-center text-white font-bold text-sm">
                          {testimonial.initials}
                        </div>
                        <div>
                          <div className="font-bold text-foreground">
                            {testimonial.author}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {testimonial.location}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(totalSlides)].map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                  currentSlide === index
                    ? "bg-accent w-8"
                    : "bg-accent/30 hover:bg-accent/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">290+ Five-Star Reviews</span>{" "}
            across Google, Yelp, and Angi
          </p>
        </div>
      </div>
    </section>
  );
};

