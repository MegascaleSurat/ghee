import React, { useState, useEffect } from "react";
import Cow from "../pages/Cow.jsx";
import Contact from "../pages/Contact.jsx";
import Gaushala from "../pages/Gaushala.jsx";
import { motion } from "framer-motion";
import AboutUs from "./AboutUs.jsx";
import AboutGirCowGhee from "./AboutGirCowGhee.jsx";
import QualitySafety from "./QualitySafety.jsx";
import Header from "../components/Header.jsx";
import Benefits from "./Benefits.jsx";
import TestimonialsSection from "./TestimonialsSection.jsx";
import FAQSection from "./FAQSection.jsx";
import ScrollingBanner from "./ScrollingBanner.jsx";

const Home = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  // Function to animate count-up
  const useCountUp = (end, duration = 1500) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
      let start = 0;
      const increment = end / (duration / 16); // ~60fps
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCount(Math.floor(start));
      }, 16);
      return () => clearInterval(timer);
    }, [end, duration]);
    return count;
  };

  // Count values
  const natural = useCountUp(100);
  const preservatives = useCountUp(0);
  const grass = useCountUp(100);


  const steps = [
    {
      title: "Pure Gir Cow Milk",
      description:
        "Ethically sourced from healthy, grass-fed Gir cows, ensuring the finest quality milk for our ghee.",
      image:
        "/cows_1.webp",
    },
    {
      title: "Natural Curd Preparation",
      description:
        "Milk is gently fermented overnight to create creamy, fresh curd, the foundation of authentic ghee.",
      image:
        "/cows_2.webp",
    },
    {
      title: "Hand Churning (Bilona Method)",
      description:
        "Curd is churned both clockwise and anti-clockwise for hours, following the age-old Bilona tradition for rich, aromatic butter.",
      image:
        "/7.webp",
    },
    {
      title: "Slow, Gentle Heating",
      description:
        "Butter is carefully heated on a low flame, extracting pure, golden ghee without compromising nutrients or flavor.",
      image:
        "/29.webp                                                                                                                                                            ",
    },
    {
      title: "Sealed with Purity",
      description:
        "Ghee is packed in glass jars, locking in freshness, aroma, and the wholesome goodness of nature.",
      image:
        "/155.webp",
    },
  ];

  return (
    <div className=" bg-gradient-to-b from-amber-50 via-yellow-50 to-orange-50">
      {/* Header */}
      {/* <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent" }`}>
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <a href="#home" onClick={(e) => { e.preventDefault(); document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", });}}>
            <img
              src="/logo.webp"
              alt="Logo"
              className="w-[135px] h-[50px] rounded-[10px]"
            />
          </a>

          <nav className="hidden sm:flex items-center gap-6">
            <a
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("about")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="text-amber-800 hover:text-amber-600 font-medium cursor-pointer"
            >
              About
            </a>
            <a
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="text-amber-800 hover:text-amber-600 font-medium cursor-pointer"
            >
              Contact Us
            </a>
          </nav>
        </div>
      </header> */}



      {/* Hero */}
      <section id="hero" className="pt-24 px-4 sm:px-6 pb-6 bg-white">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* LEFT TEXT SIDE */}
          <div className="space-y-4 text-center md:text-left">
            {/* Tag */}
            <div className="inline-block bg-amber-200 text-amber-900 px-4 py-2 rounded-full text-sm font-semibold">
              100% Pure & Natural
            </div>

            {/* Heading */}
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 leading-snug">
                Pure. Sacred. Golden.
              </h2>
              <div className="mt-3 sm:mt-4 h-1 w-20 sm:w-24 bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full mx-auto md:mx-0"></div>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-amber-800 leading-snug max-w-xl mx-auto md:mx-0">
              Experience the divine purity of Gir Cow A2 Ghee, crafted through the
              ancient Vedic Bilona method — for health, taste, and tradition in every drop.
            </p>

            {/* Stats */}
            <div className="flex justify-center md:justify-start gap-2 sm:gap-6">
              <div className="bg-white border border-amber-100 rounded-xl p-4 sm:p-5 shadow-md w-24 sm:w-28 md:w-32">
                <div className="text-2xl sm:text-3xl font-bold text-amber-600">{natural}%</div>
                <div className="text-xs sm:text-sm text-amber-800 font-medium">Natural A2</div>
              </div>
              <div className="bg-white border border-amber-100 rounded-xl p-4 sm:p-5 shadow-md w-24 sm:w-28 md:w-32">
                <div className="text-2xl sm:text-3xl font-bold text-amber-600">{preservatives}</div>
                <div className="text-xs sm:text-sm text-amber-800 font-medium">Preservatives</div>
              </div>
              <div className="bg-white border border-amber-100 rounded-xl p-4 sm:p-5 shadow-md w-24 sm:w-28 md:w-32">
                <div className="text-2xl sm:text-3xl font-bold text-amber-600">{grass}%</div>
                <div className="text-xs sm:text-sm text-amber-800 font-medium">Grass Fed</div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE SIDE */}
          <div className="flex justify-center md:justify-end">
            <img
              src="/frist.webp"
              alt="Gir Cow Ghee"
              className="w-70 sm:w-80 md:w-[420px] lg:w-[600px] xl:w-[650px] rounded-3xl transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>


      {/* Process (From Farm to Jar) */}
      <section className="bg-yellow-50 py-10 sm:py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-6 sm:mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
                From Farm to Jar : <span className="text-amber-600"> The Vedic Way </span>
              </h2>
              <div className="mt-4 h-1 w-24 mx-auto bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full mb-2"></div>
            </div>
            <p className="text-lg text-amber-900">
              Crafted with care, from our farm to your jar — a taste of tradition
              in every spoonful.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-yellow-400 hover:scale-105 transition-transform duration-500"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-32 h-32 rounded-xl object-cover shadow-md"
                  />
                  <div>
                    <h3 className="text-2xl font-semibold text-amber-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-amber-900">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <AboutGirCowGhee />
      <ScrollingBanner />
      <QualitySafety />
      <Benefits />

      <AboutUs />
      <img
        src="/15.webp"
        alt="img"
        className="w-full h-auto"
      />
      <Contact />
      <Cow />
      <FAQSection />
      <Gaushala />
      <TestimonialsSection />


    </div>
  );
};

export default Home;
