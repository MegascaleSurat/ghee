import React from "react";
import { Heart, Droplet, Leaf } from "lucide-react";

export default function AboutGirCowGhee() {
  return (
    <section
      id="about-gir-cow"
      className="py-10 relative bg-gradient-to-br from-yellow-50 via-amber-100 to-yellow-50 sm:py-20 px-0 sm:px-6 overflow-hidden"
    >
      {/* Decorative floating orbs */}
      <div className="absolute inset-0 opacity-30 -z-10">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gradient-to-br from-amber-300 to-yellow-200 rounded-full blur-3xl"
            style={{
              width: `${100 + Math.random() * 150}px`,
              height: `${100 + Math.random() * 150}px`,
              left: `${Math.random() * 90}%`,
              top: `${Math.random() * 90}%`,
              animation: `float ${6 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left: Image */}
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 rounded-3xl blur opacity-75 animate-gradient-rotate"></div>

          <div className="px-2 sm:px-0 relative rounded-3xl shadow-2xl">
            {/* <img
              src="/9.webp" // 👈 replace with your actual image
              alt="Traditional Ghee Making"
              className="w-full h-[500px] md:h-[600px] rounded-3xl transform group-hover:scale-105 transition-all duration-700"
            /> */}

            <video
              src="/video.mp4" // 👈 replace with your actual video path (e.g., public/9.mp4)
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-[500px] md:h-[600px] object-cover rounded-3xl transform group-hover:scale-105 transition-all duration-700"
            ></video>

          </div>
        </div>

        {/* Right: Text Content */}
        <div className="space-y-6 text-amber-900 ">
          <h2 className="px-6 text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-700 via-yellow-700 to-amber-800 bg-clip-text text-transparent animate-fade-in">
            About <span className="text-amber-600">Our Gir Cow</span>
          </h2>

          <p className="px-6 sm:px-0 text-lg leading-snug font-medium text-amber-800 animate-fade-in delay-100">
            Gir cow ghee is a premium, traditional clarified butter crafted from the milk of the indigenous Gir cow breed, native to the Gir forests of Gujarat, India. Renowned for its golden hue, rich aroma, and exceptional nutritional profile, Gir cow ghee is prepared using the age-old bilona method, where curd is hand-churned to extract butter, which is then gently simmered to produce pure ghee.
          </p>

          <p className="px-6 sm:px-0 text-lg leading-snug font-medium text-amber-800 animate-fade-in delay-200">
            This ghee is celebrated for its high content of essential nutrients, including healthy fats, vitamins A, D, E, and K, and antioxidants. It is easily digestible and known to boost immunity, improve digestion, and promote overall well-being. The A2 protein in Gir cow milk makes this ghee especially beneficial for health-conscious individuals.
          </p>

          <div className="px-2 sm:px-0 flex items-center  sm:gap-6 mt-8">
            <div className="flex items-center gap-3 ">
              <Heart className="text-amber-600 w-8 h-8" />
              <span className="font-semibold text-amber-800">
                Made with Love
              </span>
            </div>
            <div className="px-2 sm:px-0 flex items-center gap-3">
              <Droplet className="text-amber-600 w-8 h-8" />
              <span className="font-semibold text-amber-800">
                100% A2 Certified
              </span>
            </div>
            <div className="px-2 sm:px-0 flex items-center gap-3">
              <Leaf className="text-amber-600 w-8 h-8" />
              <span className="font-semibold text-amber-800">
                Ethically Sourced
              </span>
            </div>
          </div>

          {/* <button className="mt-8 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            Discover More
          </button> */}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        @keyframes gradient-rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
