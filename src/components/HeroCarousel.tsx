'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface Slide {
  title: string;
  subtitle: string;
  tag: string;
  buttonText: string;
  link: string;
  gradientClass: string;
}

const slides: Slide[] = [
  {
    title: "Upgrade Your Tech Universe",
    subtitle: "Grab the latest noise-cancelling headphones, high-power laptops, and premium smartwatches at up to 40% off.",
    tag: "AI RECOMMENDED ELECTRONICS",
    buttonText: "Shop Electronics",
    link: "/products?category=electronics",
    gradientClass: "from-blue-600 via-indigo-700 to-purple-800"
  },
  {
    title: "Vibrant Festival Fashion Sale",
    subtitle: "Express your authentic self with organic cotton t-shirts, slim-fit denim, and athletic urban sneakers.",
    tag: "TRENDING FASHION DEALS",
    buttonText: "Explore Collection",
    link: "/products?category=fashion",
    gradientClass: "from-rose-500 via-pink-600 to-amber-500"
  },
  {
    title: "Active Lifestyle & Fitness Boost",
    subtitle: "Level up your conditioning with high-density anti-slip yoga mats, hex dumbbells, and vacuum-insulated flasks.",
    tag: "SPORTS & OUTDOOR",
    buttonText: "Get Fit Now",
    link: "/products?category=sports",
    gradientClass: "from-emerald-600 via-teal-700 to-cyan-800"
  }
];

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative h-[300px] w-full overflow-hidden sm:h-[400px] md:rounded-2xl md:shadow-lg">
      
      {/* Slides */}
      <div 
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div 
            key={idx}
            className={`relative h-full w-full flex-shrink-0 bg-gradient-to-r ${slide.gradientClass} text-white px-6 py-12 sm:px-12 md:px-20 flex flex-col justify-center`}
          >
            {/* Visual background decorations */}
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-12 translate-x-12 scale-150">
              <Sparkles className="h-64 w-64 text-white" />
            </div>

            <div className="max-w-2xl space-y-4 animate-in fade-in-50 duration-500">
              <span className="inline-flex items-center space-x-1 rounded-full bg-white/20 px-3 py-1 text-[10px] sm:text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-[#FFC107]" />
                <span>{slide.tag}</span>
              </span>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                {slide.title}
              </h1>
              <p className="text-sm sm:text-lg text-slate-100 max-w-lg font-light leading-relaxed">
                {slide.subtitle}
              </p>
              <div>
                <Link
                  href={slide.link}
                  className="inline-flex items-center justify-center rounded-full bg-[#FFC107] text-slate-900 px-6 py-2.5 sm:px-8 sm:py-3 text-sm font-semibold hover:bg-[#E0A800] transition-transform duration-200 hover:scale-105 active:scale-95 shadow-md"
                >
                  {slide.buttonText}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Nav Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/30 hover:bg-black/50 p-2 text-white transition-colors"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/30 hover:bg-black/50 p-2 text-white transition-colors"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-y-1/2 flex -translate-x-1/2 space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === current ? 'w-6 bg-[#FFC107]' : 'w-2.5 bg-white/50'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
export default HeroCarousel;
