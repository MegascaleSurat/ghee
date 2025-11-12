import React, { useEffect, useState } from 'react';
import { Heart, Leaf, Sun } from 'lucide-react';

export default function GaushalaSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-10 sm:py-20 overflow-hidden">
      {/* Floating Elements Background */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${8 + i * 2}s`
            }}
          >
            <Leaf className="text-amber-200 opacity-20" size={40 + i * 10} />
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative">
        

        {/* Main Heading with Unique Animation */}
        <div className={`text-center mb-1 transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4 relative inline-block">
            <span className="relative z-10">Our Gaushala</span>
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-200 opacity-30 blur-xl animate-pulse-slow"></div>
          </h2>
          {/* <div className="flex justify-center gap-2 mt-6">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-amber-600 animate-bounce"
                style={{ animationDelay: `${i * 0.1}s` }}
              ></div>
            ))}
          </div> */}
        </div>

        {/* Decorative Top Border */}
        <div className="flex justify-center mb-6 sm:mb-12">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
            <div className="flex items-center gap-4">
              <div className="h-1 w-20 bg-gradient-to-r from-transparent via-amber-600 to-amber-600 rounded-full"></div>
              <Sun className="text-amber-600 animate-spin-slow" size={40} />
              <div className="h-1 w-20 bg-gradient-to-l from-transparent via-amber-600 to-amber-600 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Content Card with Unique Border Design */}
        <div className={`relative transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          {/* Animated Border Container */}
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 rounded-3xl opacity-75 blur animate-gradient-shift"></div>
          
          {/* Inner Border Design */}
          <div className="relative bg-white rounded-3xl p-1">
            {/* <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <Heart className="text-amber-600 fill-amber-200 animate-heartbeat" size={32} />
            </div>
             */}
            {/* Corner Decorations */}
            <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 border-amber-600 rounded-tl-2xl animate-fade-in"></div>
            <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 border-amber-600 rounded-tr-2xl animate-fade-in" style={{ animationDelay: '0.2s' }}></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 border-amber-600 rounded-bl-2xl animate-fade-in" style={{ animationDelay: '0.4s' }}></div>
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 border-amber-600 rounded-br-2xl animate-fade-in" style={{ animationDelay: '0.6s' }}></div>

            {/* Content */}
            <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl p-6 sm:p-12 relative">
              <div className="relative z-10">
                <h3 className="text-2xl sm:text-3xl font-bold text-amber-900 mb-6 flex items-center justify-center gap-3">
                  <Leaf className="animate-swing" />
                  Rooted in Care and Purity
                  <Leaf className="animate-swing" style={{ animationDelay: '0.5s' }} />
                </h3>
                
                <div className="space-y-6 text-lg text-amber-900 leading-snug">
                  <p className="animate-slide-in" style={{ animationDelay: '0.8s' }}>
                    Our Gaushala is a peaceful home for our pure-bred Gir cows, where compassion and care come before everything else. The cows live in open, natural surroundings, nourished with fresh fodder and Ayurvedic care.
                  </p>
                  
                  <p className="animate-slide-in" style={{ animationDelay: '1s' }}>
                    We follow ethical, cruelty-free dairy practices — the calf is always fed first, and only the surplus milk is used for making ghee. Every drop of milk comes from cows that are healthy, happy, and respected.
                  </p>
                  
                  <p className="animate-slide-in font-semibold" style={{ animationDelay: '1.2s' }}>
                    More than a shelter, our Gaushala reflects our belief that true purity begins with love and honesty — values that flow into every jar of Gir Cow Ghee.
                  </p>
                </div>

                {/* Decorative Bottom Element */}
                <div className="flex justify-center mt-12 gap-3">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="w-3 h-12 bg-gradient-to-t from-amber-600 to-transparent rounded-full animate-wave"
                      style={{ 
                        animationDelay: `${i * 0.15}s`,
                        height: `${20 + Math.random() * 30}px`
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.2); }
          50% { transform: scale(1); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes swing {
          0%, 100% { transform: rotate(-10deg); }
          50% { transform: rotate(10deg); }
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(-30px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes wave {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(1.5); }
        }
        .animate-float { animation: float ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .animate-gradient-shift { animation: gradient-shift 3s ease infinite; background-size: 200% 200%; }
        .animate-heartbeat { animation: heartbeat 2s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; opacity: 0; }
        .animate-swing { animation: swing 2s ease-in-out infinite; }
        .animate-slide-in { animation: slide-in 0.8s ease-out forwards; opacity: 0; }
        .animate-wave { animation: wave 1.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
}