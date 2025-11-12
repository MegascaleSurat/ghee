import React, { useState } from "react";

const categories = {
  women: {
    title: "Women’s Health Benefits",
    desc: "Pure cow ghee nourishes the reproductive system, balances hormones, and supports radiant skin and strong bones — essential for women’s overall wellness.",
    benefits: [
      {
        img: "/21.webp",
        title: "Enhances Skin Glow",
        desc: "Packed with antioxidants and healthy fats, ghee deeply nourishes the skin for a natural, radiant glow.",
      },
      {
        img: "/womenbrain.webp",
        title: "Strengthens Bones",
        desc: "Rich in essential nutrients that improve calcium absorption and maintain strong, healthy bones.",
      },
      {
        img: "/w43.webp",
        title: "Assists in Weight Loss",
        desc: "Boosts metabolism and promotes fat burning while maintaining energy and digestive health.",
      },
      {
        img: "/w46.webp",
        title: "Balances Hormones",
        desc: "Ghee helps regulate hormonal activity, supporting menstrual health and overall well-being.",
      },
      {
        img: "/h45.webp",
        title: "Hair & Skin Benefits",
        desc: "Provides deep nourishment from within, enhancing hair strength and promoting smooth, glowing skin.",
      },
      {
        img: "/womenbelly.webp",
        title: "Navel Therapy Benefits",
        desc: "Applying ghee to the navel nourishes internal organs, promotes skin hydration, and supports digestive balance.",
      },
    ]

  },

  children: {
    title: "Children Health Benefits",
    desc: "In Ayurveda, cow ghee is considered vital for growing children — improving memory, immunity, and digestion.",
    benefits: [
      {
        img: "/c37.webp",
        title: "Boosts Growth",
        desc: "Rich in healthy fats and vitamins essential for physical development.",
      },
      {
        img: "/c38.webp",
        title: "Improves Immunity System",
        desc: "Boosts the body's natural defense system, helping maintain overall health and resilience.",
      },
      {
        img: "/c36.webp",
        title: "Enhances Immunity",
        desc: "Protects against seasonal flu and infections naturally.",
      },
      {
        img: "/womenbrain.webp",
        title: "Improves Brain Function",
        desc: "Supports memory, focus, and learning capabilities in children.",
      },
    ],
  },

  men: {
    title: "Men’s Health Benefits",
    desc: "Cow ghee provides natural energy, supports muscle strength, and enhances stamina and immunity in men.",
    benefits: [
      {
        img: "/m47.webp",
        title: "Increases Energy",
        desc: "Acts as a natural energy booster for daily performance and strength.",
      },
      {
        img: "/m7.webp",
        title: "Stress Relief",
        desc: "Helps calm the mind, reduce stress, and promote emotional balance naturally.",
      },
      {
        img: "/m48.webp",
        title: "Enhances Stamina",
        desc: "Boosts vitality and supports overall male health and endurance.",
      },
      // {
      //   img: "/images/men_heart.webp",
      //   title: "Supports Heart Health",
      //   desc: "Maintains healthy cholesterol levels when consumed in moderation.",
      // },
    ],
  },

  elderly: {
    title: "Elderly People Health Benefits",
    desc: "Ghee aids joint lubrication, improves digestion, and promotes longevity for elderly individuals.",
    benefits: [
      {
        img: "/23.webp",
        title: "Joint Lubrication",
        desc: "Reduces stiffness and supports joint mobility.",
      },
      {
        img: "/e39.webp",
        title: "Immune System",
        desc: "Strengthens the body's natural defense system, helping fight infections and maintain overall wellness.",
      },
      {
        img: "/e40.webp",
        title: "Supports Memory",
        desc: "Enhances brain function and prevents cognitive decline.",
      },
    ],
  },

  diseases: {
    title: "Diseases and Common Health Problems",
    desc: "Cow ghee acts as a natural healer and protector against many common ailments like diabetes, high BP, and cancer.",
    benefits: [
      {
        img: "/d47.webp",
        title: "Helps in Diabetes",
        desc: "Regulates insulin levels and reduces sugar cravings.",
      },
      {
        img: "/d48.webp",
        title: "Controls Blood Pressure",
        desc: "Maintains healthy cholesterol and heart rhythm.",
      },
      {
        img: "/cancer-cells.webp",
        title: "Cancer Prevention",
        desc: "Contains antioxidants that protect cells from damage.",
      },
    ],
  },

  pregnancy: {
    title: "Pregnancy Benefits",
    desc: "Ayurveda recommends pure cow ghee for pregnant women to support fetal growth, smooth delivery, and postpartum recovery.",
    benefits: [
      {
        img: "/16.webp",
        title: "Supports Fetal Growth",
        desc: "Provides essential nutrients for baby’s brain and bone development.",
      },
      {
        img: "/Energy.webp",
        title: "Gives Energy",
        desc: "Prevents fatigue and supports physical strength during pregnancy.",
      },
      {
        img: "/pregnent.webp",
        title: "Eases Delivery",
        desc: "Traditionally believed to help in smooth and natural delivery.",
      },
    ],
  },
};

export default function GheeBenefits() {
  const [active, setActive] = useState("women");

  const category = categories[active];

  return (
    <section id="benefits" className=" py-12 sm:py-20 px-6">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-amber-900 text-center mb-8">
          Comprehensive Benefits of Pure Cow Ghee
        </h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {Object.keys(categories).map((key) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${active === key
                ? "bg-amber-600 text-white shadow-lg"
                : "bg-amber-100 text-amber-800 hover:bg-amber-200"
                }`}
            >
              {categories[key].title.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Description */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h3 className="text-2xl font-semibold text-amber-800 mb-2">
            {category.title}
          </h3>
          <p className="text-amber-700 text-lg">{category.desc}</p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {category.benefits.map((item, i) => (
            <div>
              <div
                key={i}
                className="w-full md:w-[400px] rounded-2xl  hover:shadow-2xl transition-all duration-300"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-3xl h-[400px] "
                />
              </div>
              <div className="pt-3">
                <h4 className="text-lg font-bold text-amber-900 mb-1">
                  {item.title}
                </h4>
                <p className="text-amber-700 text-md">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
