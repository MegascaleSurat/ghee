import React, { useState, useEffect } from 'react';
import {
  Heart,
  Leaf,
  Sun,
  Droplets,
  Sparkles,
  Flower2,
  Award,
  ShieldCheck,
} from 'lucide-react';

export default function GirCowShowcase() {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.observe-section').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const sections = [
    {
      id: 'pure-bred',
      title: 'Our Pure-Bred Gir Cows',
      image: '/6.webp',
      content:
        "Our journey begins with our pure-bred Gir cows, the heart and soul behind every drop of our ghee. Known for their gentle nature and nutrient-rich A2 milk, these sacred cows are among India's most cherished native breeds.",
      gradient: 'from-amber-100 via-yellow-50 to-orange-100',
      iconBg: 'bg-gradient-to-br from-amber-500 to-yellow-600',
    },
    {
      id: 'love-care',
      title: 'Love & Devotional Care',
      image: '/cowcaring.webp',
      content:
        'Each of our Gir cows is cared for with love, respect, and devotion. They live in clean, open spaces where they graze freely and enjoy a natural lifestyle. Their diet includes fresh fodder and Ayurvedic herbs, ensuring their health and happiness.',
      gradient: 'from-amber-100 via-orange-50 to-yellow-100',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600',
    },
    {
      id: 'ethical',
      title: 'Ethical Milking Practices',
      image: '/12.webp',
      content:
        'We follow ethical milking practices — the calf is always fed first, and only the remaining milk is used for making ghee. This bond of care and compassion reflects our belief that true purity comes from kindness.',
      gradient: 'from-amber-100 via-yellow-50 to-orange-100',
      iconBg: 'bg-gradient-to-br from-amber-500 to-yellow-600',
    },
    {
      id: 'sustainable',
      title: 'Sustainable Farming',
      image: '/cow.webp',
      content:
        'Our cows also support sustainable farming, as their dung and urine are used to naturally enrich the soil and protect crops — creating a cycle of health that begins and ends with nature.',
      gradient: 'from-amber-100 via-orange-50 to-yellow-100',
      iconBg: 'bg-gradient-to-br from-amber-500 to-orange-600',
    },
    {
      id: 'essence',
      title: 'Living Essence of Purity',
      image: '/30.webp',
      content:
        'For us, the Gir cow is not just a milk giver, but a symbol of nourishment, purity, and balance — the living essence of our Gir Cow Ghee.',
      gradient: 'from-amber-100 via-yellow-50 to-orange-100',
      iconBg: 'bg-gradient-to-br from-amber-500 to-yellow-700',
    },
  ];

  return (
    <div className="px-4 sm:px-6 md:px-10 pt-10 bg-[#FFFBEB] overflow-hidden">
      {/* Animated Header */}
      <header className="relative overflow-hidden mb-10 md:mb-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-24 sm:w-32 h-24 sm:h-32 bg-white animate-float"></div>
          <div className="absolute top-40 right-20 w-16 sm:w-24 h-16 sm:h-24 bg-white animate-float-delayed"></div>
          <div className="absolute bottom-20 left-1/3 w-28 sm:w-40 h-28 sm:h-40 bg-white animate-float"></div>
        </div>

        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 mb-4 animate-bounce-in">
            Our Sacred Gir Cows
          </h1>
          <div className="mt-2 h-1 w-20 sm:w-24 mx-auto bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full mb-4"></div>

          <p className="text-lg sm:text-xl md:text-2xl text-amber-900 max-w-2xl sm:max-w-3xl mx-auto animate-slide-in-up px-2">
            The Heart and Soul Behind Every Drop of Pure Ghee
          </p>
        </div>
      </header>

      {/* Sections */}
      <div className="container mx-auto py-6 sm:py-10">
        {sections.map((section, index) => {
          const isEven = index % 2 === 0;
          const isInView = isVisible[section.id];

          return (
            <div
              key={section.id}
              id={section.id}
              className="observe-section mb-20 sm:mb-32 last:mb-0"
            >
              <div
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } items-center gap-10 md:gap-16`}
              >
                {/* Image */}
                <div className="flex-1 flex justify-center">
                  <div
                    className={`transform transition-all duration-1000 ${isInView
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-10 scale-90'
                      }`}
                  >
                    <div className="relative w-64 sm:w-80 md:w-[22rem] h-64 sm:h-80 md:h-[22rem]">
                      <div
                        className={`absolute inset-0 ${section.iconBg} blur-3xl opacity-30 animate-pulse-glow`}
                      ></div>
                      <div
                        className={`relative ${section.iconBg} p-1 shadow-2xl transform hover:rotate-6 hover:scale-110 transition-all duration-500`}
                      >
                        <img
                          src={section.image}
                          alt={section.title}
                          className="w-full h-full object-cover animate-float"
                        />
                      </div>
                      <div className="absolute -inset-3 sm:-inset-4 border-4 border-amber-300 opacity-20 animate-spin-slow "></div>
                      <div className="absolute -inset-5 sm:-inset-8 border-2 border-amber-400 opacity-10 animate-spin-slower "></div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 px-2 sm:px-4">
                  <div
                    className={`transform transition-all duration-1000 delay-200 ${isInView
                      ? 'opacity-100 translate-x-0'
                      : `opacity-0 ${isEven ? 'translate-x-10' : '-translate-x-10'
                      }`
                      }`}
                  >
                    <div
                      className={`bg-gradient-to-br ${section.gradient} rounded-3xl p-5 sm:p-6 md:p-8 shadow-xl border-2 border-amber-200/50 hover:shadow-2xl hover:scale-[1.03] transition-all duration-500`}
                    >
                      <div className="inline-flex items-center gap-2 bg-amber-900/10 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-3">
                        <div className="w-2 h-2 bg-amber-900 rounded-full animate-ping"></div>
                        <span className="text-xs sm:text-sm font-semibold text-amber-900">
                          Step {index + 1}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-amber-900 mb-3">
                        {section.title}
                      </h2>

                      <p className="text-base sm:text-lg md:text-xl text-amber-900 leading-relaxed">
                        {section.content}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes bounce-in {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes slide-in-up {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slower {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }

        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 4s ease-in-out infinite; }
        .animate-bounce-in { animation: bounce-in 0.6s cubic-bezier(0.68,-0.55,0.265,1.55); }
        .animate-slide-in-up { animation: slide-in-up 0.8s ease-out 0.2s backwards; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-spin-slower { animation: spin-slower 30s linear infinite; }
      `}</style>
    </div>
  );
}
