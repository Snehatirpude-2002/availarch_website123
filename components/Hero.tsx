"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";


const slides = [
  {
    image: "/images/slide1.jpeg",
    title: "Every space has a story. Let's unfold Yours.",
    subtitle: "SPACES WITH MEANING",
  },
  {
    image: "/images/slide2.jpeg",
    title: "A sense of comfort. A touch of elegance.",
    subtitle: "LIVING, REIMAGINED",
  },
  {
    image: "/images/slide3.jpeg",
    title: "Beauty lies in every detail.",
    subtitle: "THE ART OF THOUGHTFUL DESIGN",
  },
  {
    image: "/images/slide4.jpeg",
    title: "Designed to inspire. Created to belong.",
    subtitle: "BEYOND FOUR WALLS",
  },
];


export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen min-h-[600px] w-full overflow-hidden bg-ink">

      {/* Background Image */}
      <AnimatePresence mode="wait">

        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >

          <Image
            src={slides[current].image}
            alt="AvailArch interior design"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

        </motion.div>

      </AnimatePresence>

      {/* Gradient Overlay (keeps navbar text readable) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/45" />

      {/* Quote Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 pt-16 text-center text-white">

        <AnimatePresence mode="wait">

          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7 }}
          >

            <p className="mb-6 text-xs tracking-[0.4em]">
              {slides[current].subtitle}
            </p>

            <h1 className="max-w-4xl font-heading text-4xl leading-tight md:text-6xl lg:text-7xl">
              {slides[current].title}
            </h1>

            <p className="mt-7 text-sm tracking-[0.25em]">
              AVAILARCH
            </p>

          </motion.div>

        </AnimatePresence>

      </div>

      {/* Previous Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-5 top-1/2 -translate-y-1/2 text-3xl text-white transition hover:scale-125 md:left-12"
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-5 top-1/2 -translate-y-1/2 text-3xl text-white transition hover:scale-125 md:right-12"
      >
        ›
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">

        {slides.map((_, index) => (

          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${
              current === index
                ? "w-10 bg-white"
                : "w-2 bg-white/50"
            }`}
          />

        ))}

      </div>

    </section>
  );
}