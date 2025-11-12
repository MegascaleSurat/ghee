import React from "react";

export default function QualitySafety() {
  return (
    <section
      id="about-ghee"
      className="relative bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100 py-10 sm:py-20 px-6 overflow-hidden"
    >
      {/* Soft floating glow orbs */}
      <div className="absolute inset-0 opacity-30 -z-10">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gradient-to-br from-amber-300 to-yellow-200 rounded-full blur-3xl"
            style={{
              width: `${80 + Math.random() * 150}px`,
              height: `${80 + Math.random() * 150}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${6 + Math.random() * 8}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-6 sm:mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Quality & Safety : <span className="text-amber-600">Our Promise to You</span>
          </h2>
          <div className="mt-4 h-1 w-24 mx-auto bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full"></div>
        </div>

        {/* Image Showcase Grid */}
        <div className="grid md:grid-cols-3 gap-5">
          {/* Image 1 */}
          <div className="relative group overflow-hidden rounded-3xl shadow-xl">
            <img
              src="3.webp"
              alt="Pure Gir Cow"
              className="w-full h-[400px] transform group-hover:scale-110 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 via-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            <div className="absolute bottom-6 left-6 text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
              In House R&D Experts And Certified Labs
            </div>
          </div>

          {/* Image 2 */}
          <div className="relative group overflow-hidden rounded-3xl shadow-xl">
            <img
              src="/14.webp"
              alt="Traditional Ghee Making"
              className="w-full h-[400px] transform group-hover:scale-110 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 via-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            <div className="absolute bottom-6 left-6 text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
              Expert Approved
            </div>
          </div>

          {/* Image 3 */}
          <div className="relative group overflow-hidden rounded-3xl shadow-xl">
            <img
              src="/13.webp"
              alt="Pure A2 Ghee Jar"
              className="w-full h-[400px] transform group-hover:scale-110 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 via-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            <div className="absolute bottom-6 left-6 text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
              A2 Protein Verified
            </div>
          </div>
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
        @keyframes pulse-glow {
          0%,
          100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
        }
      `}</style>
    </section>
  );
}
