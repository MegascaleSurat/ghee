import React, { useState, useEffect } from "react";

const FAQSection = ({ variant }) => {
  const [openIndex, setOpenIndex] = useState(null);

  // Each variant has its own FAQs + Image
  const faqData = {
    gir_cow_ghee: {
      image: "/11.webp",
      faqs: [
        {
          q: "What is Gir Cow Ghee?",
          a: "Gir Cow Ghee is clarified butter made from the milk of indigenous Gir cows, known for their A2 protein-rich milk and high nutritional value. :contentReference[oaicite:1]{index=1}",
        },
        {
          q: "How is Gir Cow Ghee made?",
          a: "It is traditionally prepared using the Bilona method: whole milk is curdled, churned into butter, then slowly heated to yield golden ghee. :contentReference[oaicite:2]{index=2}",
        },
        {
          q: "Why choose A2 Gir Cow Ghee over regular ghee?",
          a: "Because Gir cow milk contains A2 beta-casein which is easier to digest, and the product retains richer nutrients and flavour via the traditional method. :contentReference[oaicite:3]{index=3}",
        },
        {
          q: "Is this ghee suitable for cooking every day?",
          a: "Yes — it has a high smoke point and is ideal for everyday use, sautéing, even deep-frying in traditional cooking. :contentReference[oaicite:4]{index=4}",
        },
        {
          q: "How should I store Gir Cow Ghee?",
          a: "Store in a cool, dry place in a tightly sealed jar. No refrigeration required if kept away from direct heat and moisture. :contentReference[oaicite:5]{index=5}",
        },
        {
          q: "Can people with dairy sensitivities use it?",
          a: "Yes — in the Bilona method most lactose and casein are removed during processing, making it easier for many people to digest. :contentReference[oaicite:6]{index=6}",
        },
      ],
    },
  };

  // Case-insensitive and safe variant handling
  const normalizedVariant =
    variant && typeof variant === "string"
      ? variant.trim().toLowerCase().replace(/\s+/g, "_")
      : "gir_cow_ghee";

  const matchedKey = Object.keys(faqData).find(
    (key) => key.toLowerCase() === normalizedVariant
  );

  const selectedVariant = faqData[matchedKey] || faqData.gir_cow_ghee;

  const toggleIndex = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  // Reset FAQ accordion when variant changes
  useEffect(() => {
    setOpenIndex(null);
  }, [variant]);

  return (
    <section id="FAQ-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="rounded-3xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
          {/* Left Side - Image */}
          <div className="order-1 lg:order-1">
            <img
              key={variant}
              src={selectedVariant.image}
              alt={`${variant} product`}
              className="w-full h-full sm:h-96 lg:h-full object-contain transition-all duration-500 rounded-xl"
              onError={(e) => {
                e.target.src = "/6.webp";
              }}
            />
          </div>

          {/* Right Side - FAQ */}
          <div className="order-2 lg:order-2 p-6 sm:p-10 lg:p-12">
            <div className="max-w-2xl mx-auto lg:mx-0">
              <h2 className="font-1 text-5xl md:text-6xl font-bold leading-tight mb-4 text-[#5B3A29]">
                Frequently Asked Questions
              </h2>
              <p className="font-7 text-gray-600 mb-8 text-base leading-relaxed">
                Discover everything you need to know about our {variant || "Gir Cow Ghee"} product — from sourcing to usage and benefits.
              </p>

              <div className="space-y-4">
                {selectedVariant.faqs.map((faq, i) => {
                  const isOpen = openIndex === i;
                  return (
                    <div
                      key={i}
                      className="border border-[#f1e0c5] bg-[#f1e0c5] backdrop-blur-sm rounded-2xl transition-all duration-300 hover:shadow-md"
                    >
                      <button
                        onClick={() => toggleIndex(i)}
                        className="w-full flex justify-between items-start text-left px-5 sm:px-6 py-4 focus:outline-none"
                      >
                        <span className="font-2 text-base sm:text-lg font-medium text-gray-900 font-serif">
                          {faq.q}
                        </span>
                        <svg
                          className={`w-5 h-5 transform transition-transform ${isOpen ? "rotate-180" : "rotate-0"
                            }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 9l-7 7-7-7"
                          ></path>
                        </svg>
                      </button>
                      <div
                        className={`transition-all bg-white/60 overflow-hidden px-5 sm:px-6 ${isOpen ? "max-h-40 pb-4 opacity-100" : "max-h-0 opacity-0"
                          }`}
                      >
                        <p className="font-2 text-gray-700 text-sm sm:text-base leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <button
                  id="Form"
                  // scrollToForm assumed defined elsewhere
                  onClick={() => {
                    const form = document.getElementById("contact");
                    if (form) {
                      form.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  className="inline-block bg-gradient-to-r from-[#5B3A29] to-[#3d2820] hover:from-[#6B4A39] hover:to-[#4d3830] text-white text-sm font-semibold px-6 py-3 rounded-2xl shadow-md transition-all duration-300"
                >
                  Contact Our Team
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
