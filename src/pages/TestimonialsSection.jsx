"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      quote: "The aroma and taste remind me of my grandmother’s homemade ghee.",
      author: "Anjali P.",
      img: "https://indianwomennetwork.com/wp-content/uploads/2022/02/slider-women-final-1.png",
    },
    {
      id: 2,
      quote: "Finally found ghee that’s truly pure and healthy. Worth every drop!",
      author: "Nick J.",
      img: "https://media.istockphoto.com/id/597958694/photo/young-adult-male-student-in-the-lobby-of-a-university.webp?s=612x612&w=0&k=20&c=QaNEzmcKrLJzmwOcu2lgwm1B7rm3Ouq2McYYdmoMGpU=",
    },
    {
      id: 3,
      quote: "Best ghee I have ever used. Makes every dish taste heavenly.",
      author: "Suresh K.",
      img: "http://media.istockphoto.com/id/2160830783/photo/positive-handsome-young-indian-man-head-shot-front-portrait.webp?s=612x612&w=0&k=20&c=q8jNuQWO35W2-7luXuLdWGP2KKwKpdEUiVICJDjjku8=",
    },
    {
      id: 4,
      quote: "It adds such richness to my cooking — pure bliss!",
      author: "Mona L.",
      img: "https://media.istockphoto.com/id/1437816897/photo/business-woman-manager-or-human-resources-portrait-for-career-success-company-we-are-hiring.webp?s=612x612&w=0&k=20&c=tyLvtzutRh22j9GqSGI33Z4HpIwv9vL_MZw_xOE19NQ=",
    },
    {
      id: 5,
      quote: "I can feel the purity in every spoonful. Fantastic quality.",
      author: "Vikas R.",
      img: "https://media.istockphoto.com/id/1540766473/photo/young-adult-male-design-professional-smiles-for-camera.webp?s=612x612&w=0&k=20&c=BbwgfMOtFOIJn1Km-ASix_EBbF9SHW5h0FtWbna5nFk=",
    },
    {
      id: 6,
      quote: "This ghee has brought back the authentic taste of home-cooked meals. It’s pure and full of flavor.",
      author: "Vidhya S.",
      img: "https://www.shutterstock.com/image-photo/headshot-portrait-confident-young-indian-600nw-2021632466.jpg",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto slide every 4s
  useEffect(() => {
    const interval = setInterval(() => {
      const step = isMobile ? 1 : 3; // show 1 at a time on mobile, 3 on desktop
      setCurrentIndex((prev) => (prev + step) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isMobile]);

  // Get visible testimonials
  const step = isMobile ? 1 : 3;
  const visibleTestimonials = testimonials
    .slice(currentIndex, currentIndex + step)
    .concat(
      testimonials.slice(0, Math.max(0, currentIndex + step - testimonials.length))
    );

  return (
    <section className="relative bg-gradient-to-b from-amber-50 via-yellow-50 to-orange-50 py-10 px-6 select-none">
      {/* Decorative blurred shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>

      <div className="relative">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900">
            Loved by Families Everywhere
          </h2>
          <div className="mt-4 h-1 w-24 mx-auto bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full"></div>
          <p className="mt-4 text-amber-900 text-lg max-w-3xl mx-auto">
            Heartwarming stories from families who found joy and connection through our service.
          </p>
        </div>

        {/* Testimonial carousel */}
        <div className="flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className={`grid ${isMobile
                  ? "grid-cols-1 gap-6"
                  : "grid-cols-3 gap-6 md:gap-8"
                } w-full max-w-6xl`}
            >
              {visibleTestimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-3xl shadow-md p-6 md:pt-8 md:px-8 flex flex-col justify-between relative"
                >
                  {/* Decorative quote icon */}
                  <div className="absolute -top-6 left-6 bg-amber-600 text-white p-3 rounded-full shadow-lg">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h3m-3 0a3 3 0 113-3m6 3h3m-3 0a3 3 0 113-3"
                      />
                    </svg>
                  </div>

                  {/* Quote text */}
                  <p className="text-amber-900 italic mb-6 leading-snug">
                    “{t.quote}”
                  </p>

                  {/* Author info */}
                  <div className="flex items-center justify-between gap-2">
                    <img
                      src={t.img}
                      alt={t.author}
                      className="w-14 h-14 rounded-full object-cover border-2 border-amber-400 shadow-sm"
                    />
                    <p className="text-yellow-800 font-semibold">
                      — {t.author}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
