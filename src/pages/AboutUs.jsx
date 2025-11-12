import React from "react";

//  All variant data for different ghee or product categories
const aboutData = {
  Gir_Cow_Ghee: {
    heading: "About Our Ghee",
    subheading: "Pure. Traditional. Divine.",
    description:
      "Our Gir Cow Ghee is made using the age-old Vedic Bilona method, where curd from A2 milk is hand-churned to produce golden, aromatic ghee. It’s a sacred elixir for mind, body, and soul — offering nourishment and healing in every spoonful.",
    steps: [
      {
        title: "Sourced from Indigenous Gir Cows",
        text: "We care for pure-bred Gir cows ethically, allowing them to graze freely and live happily — producing milk rich in A2 protein.",
      },
      {
        title: "Prepared by the Vedic Bilona Method",
        text: "Our ghee is crafted traditionally by churning curd from A2 milk, ensuring purity, digestibility, and maximum nutrient retention.",
      },
      {
        title: "Golden Goodness for Health",
        text: "Gir Cow Ghee supports digestion, boosts immunity, strengthens bones, and enhances mental clarity as per Ayurveda.",
      },
    ],
    image: "/22.webp",
  },

  A2_Cow_Milk: {
    heading: "About A2 Cow Milk",
    subheading: "Nature’s Perfect Nutrition.",
    description:
      "Our A2 milk comes from pure Gir cows, containing the easily digestible A2 beta-casein protein. It promotes gut health, builds immunity, and restores your body’s natural balance.",
    steps: [
      {
        title: "No Hormones or Additives",
        text: "We ensure our cows are fed organic fodder and live stress-free, resulting in naturally wholesome milk.",
      },
      {
        title: "Gentle Milking Process",
        text: "Milking is done with care and devotion, maintaining hygiene and compassion throughout.",
      },
      {
        title: "Farm Fresh Delivery",
        text: "Fresh milk is delivered directly from our farms to your home, ensuring maximum freshness and nutrition.",
      },
    ],
    image: "/6.webp",
  },

  Ayurvedic_Benefits: {
    heading: "Ayurvedic Essence",
    subheading: "Healing. Energy. Vitality.",
    description:
      "Gir Cow Ghee holds a revered place in Ayurveda as a ‘Satvik’ food. It kindles digestive fire, enhances memory, and nourishes the tissues while detoxifying the body naturally.",
    steps: [
      {
        title: "Balances Doshas",
        text: "Ghee pacifies Vata and Pitta doshas, promoting mental calmness and emotional stability.",
      },
      {
        title: "Enhances Absorption",
        text: "Acts as a carrier for herbs and nutrients, enhancing their effectiveness in Ayurvedic formulations.",
      },
      {
        title: "Supports Longevity",
        text: "Daily use of Gir Cow Ghee promotes longevity, glowing skin, and joint flexibility.",
      },
    ],
    image: "/6.webp",
  },

  Traditional_Method: {
    heading: "Traditional Preparation",
    subheading: "Rooted in Ritual and Purity.",
    description:
      "We follow the authentic ‘Bilona’ process — a two-step method where curd from A2 milk is churned clockwise and anti-clockwise, then slow-heated to yield nutrient-rich ghee with divine aroma and taste.",
    steps: [
      {
        title: "Bilona Churning",
        text: "Curd from A2 milk is churned slowly to separate butter naturally, preserving beneficial bacteria and enzymes.",
      },
      {
        title: "Slow Fire Heating",
        text: "The butter is simmered on cow dung cakes to ensure even heating and retain essential fatty acids.",
      },
      {
        title: "Pure Clarification",
        text: "Once the ghee turns golden and aromatic, it is filtered carefully and packed with devotion.",
      },
    ],
    image: "/22.webp",
  },

  Farm_Promise: {
    heading: "Our Farm Promise",
    subheading: "Sustainability. Care. Purity.",
    description:
      "We believe in ethical dairy farming — every drop of ghee we produce carries the blessings of happy cows, clean pastures, and mindful practices.",
    steps: [
      {
        title: "Cow Happiness First",
        text: "Our cows are treated as family — never forced, always loved, ensuring milk full of natural vitality.",
      },
      {
        title: "Sustainable Farming",
        text: "We practice organic and eco-friendly methods that preserve soil health and biodiversity.",
      },
      {
        title: "Transparency & Trust",
        text: "From milking to packaging, every step is traceable and transparent — purity you can see and trust.",
      },
    ],
    image: "/6.webp",
  },
};

const AboutUs = ({ variant = "Gir_Cow_Ghee" }) => {
  const data = aboutData[variant] || aboutData["Gir_Cow_Ghee"];

  return (
    <section
      id="about"
      className="relative bg-white py-12 sm:py-16 md:py-20 ">

      <div className="relative max-w-7xl mx-auto">
        {/* HEADER TEXT */}
        <div className="px-6 text-center sm:text-left mb-8 sm:mb-12 md:mb-14 lg:mb-2 w-full">
          <div>
            <h1 className=" text-4xl md:text-5xl font-bold text-amber-900 mb-2">
              {data.heading}
            </h1>
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#E3A857] mb-0 sm:mb-4 font-semibold">
              {data.subheading}
            </h2>
            <div className=" sm:mt-4 h-1 w-20 sm:w-24 bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full mx-auto mb-4 mt-2 md:mx-0"></div>
          </div>
          <p className="text-amber-900 text-lg max-w-3xl mx-auto sm:mx-0">
            {data.description}
          </p>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* LEFT SIDE CONTENT */}
          <div className="px-6 space-y-5 order-2 lg:order-1">
            {data.steps.map((step, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white border border-amber-100 p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-[#E3A857] text-white font-bold rounded-xl w-12 h-12 flex items-center justify-center text-lg">
                  {index + 1}
                </div>
                <div className=" flex-1">
                  <h4 className="text-lg font-semibold text-amber-900 mb-1">
                    {step.title}
                  </h4>
                  <p className="text-amber-600 leading-snug md:text-base">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="relative group order-1 lg:order-2">
            <div className="overflow-hidden shadow-2xl border-8 border-amber-200/40 rounded-[150px_0_150px_0]">
              <img
                src={data.image}
                alt={`${variant.replaceAll("_", " ")} Image`}
                className="w-full h-80 md:h-[500px] transform transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
