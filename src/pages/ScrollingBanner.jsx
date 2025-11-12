import React, { useEffect, useState } from "react";

const ScrollingBanner = () => {
  const desktopImages = [
    "/banner11.webp",
    "/banner10.webp",
    "/banner1.webp",
    "/banner2.webp",
    "/banner4.webp",
    "/banner5.webp",
    "/banner6.webp",
    "/banner7.webp",
  ];
  const mobileImages = ["/1.webp", "/10.webp", "/2.webp", "/5.webp"];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size (mobile or desktop)
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize(); // Run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Change image every 5 seconds
  useEffect(() => {
    const images = isMobile ? mobileImages : desktopImages;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isMobile]); // depend on screen size

  const images = isMobile ? mobileImages : desktopImages;

  return (
    <section className="w-full relative bg-black">
      {/* Desktop View */}
      <div className="hidden md:block w-full h-screen relative">
        {desktopImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`desktop banner ${index}`}
            className={`absolute inset-0 w-full h-full  transition-opacity duration-1000 ${
              !isMobile && index === currentIndex
                ? "opacity-100"
                : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Mobile View */}
      <div className="block md:hidden w-full h-[50vh] relative">
        {mobileImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`mobile banner ${index}`}
            className={`absolute inset-0 w-full h-full  transition-opacity duration-1000 ${
              isMobile && index === currentIndex
                ? "opacity-100"
                : "opacity-0"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default ScrollingBanner;
