import React, { useEffect } from "react";
import { FiUser, FiCalendar, FiArrowRight } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

const Blogs = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const blogs = [
    {
      id: 1,
      title: "Gir Cow Ghee: A Natural Remedy for Dark Circles",
      author: "MegaScale",
      image: "/blog1.webp",
      date: "September 2, 2024",
      description:
        "Dark circles are often caused by stress, sleepless nights, or long hours on screens. Instead of relying on chemical creams, try this simple and traditional home remedy — Gir Cow Ghee — known for its nourishing and soothing properties.",
      content: `
    <p class="font-semibold my-2">Why Gir Cow Ghee Works</p>
    <ul>
      <li> - <strong>Deep nourishment:</strong> Packed with vitamins and healthy fats, Gir Cow Ghee hydrates and strengthens the delicate skin under your eyes.</li>
      <li> - <strong>Boosts circulation:</strong> Gentle massage with ghee helps improve blood flow, reducing puffiness and lightening dark areas.</li>
      <li> - <strong>Relieves tired eyes:</strong> Its natural cooling effect helps calm and relax strained eyes after long work or screen time.</li>
    </ul>
    <p class="font-semibold my-2">How to Use Gir Cow Ghee for Dark Circles</p>
    <ul>
      <li> - Take 2–3 drops of <strong>Gir Cow Ghee Gir Cow Ghee</strong>.</li>
      <li> - Gently massage under your eyes in a circular motion before bedtime.</li>
      <li> - Leave it overnight and rinse your face with lukewarm water in the morning.</li>
      <li> - Repeat this daily to see smoother, brighter, and refreshed under-eyes.</li>
    </ul>
  `,
    },
    {
      id: 2,
      title: "Gir Cow Ghee: A Natural Remedy for Dehydrated Skin",
      author: "MegaScale",
      image: "/banner6.webp",
      date: "September 27, 2023",
      description:
        "In today’s fast-paced lifestyle, our skin often faces stress, pollution, and lack of care. Dehydrated skin is a common issue — it feels tight, dull, and sometimes even flaky. While many creams and lotions exist, nothing compares to pure natural care. One timeless remedy is Gir Cow Ghee.",
      content: `
  <p class="font-semibold my-2">Why Gir Cow Ghee?</p>
  <ul>
    <li>Gir Cow Ghee is not just nourishment for the body, but also food for the skin. At Gir Cow Ghee, our Gir Cow Ghee is made from 100% pure milk, free from preservatives and additives, keeping all its natural goodness intact.</li>
  </ul>
  <p class="font-semibold my-2">Benefits of Gir Cow Ghee for Dehydrated Skin:</p>
  <ul>
    <li> - Deep Moisturization – Unlike chemical-based creams, ghee penetrates deeply into the skin, locking in moisture.</li>
    <li> - Rich in Essential Fatty Acids – It helps restore the skin’s natural barrier and prevents water loss.</li>
    <li> - Natural Glow – Regular use of ghee gives your skin a soft, radiant, and youthful look.</li>
    <li> - Healing Properties – Ghee soothes dryness, reduces flakiness, and helps repair damage from sun or pollution.</li>
    <li> - 100% Safe & Natural – Free from chemicals, parabens, and preservatives, it’s safe even for sensitive skin.</li>
  </ul>
  <p class="font-semibold my-2">How to Use Gir Cow Ghee for Skin Care?</p>
  <ul>
    <li> - For Dry Patches: Gently massage a few drops on elbows, heels, or other rough areas.</li>
    <li> - For Chapped Lips: Use a drop of ghee as a natural lip balm.</li>
    <li> - As a Face Mask: Mix ghee with honey or turmeric for extra nourishment.</li>
    <li> - As a Night Cream: Apply a thin layer before bedtime and wash with lukewarm water in the morning for soft, glowing skin.</li>
  </ul>
  <p class="font-semibold my-2">Gir Cow Ghee Promise</p>
  <ul>
    <li> - At Gir Cow Ghee, we believe in purity and tradition. Our Gir Cow Ghee is prepared using the bilona method, ensuring authenticity and maximum nutrition. Just like our sweets, our ghee is free from preservatives and made with love and devotion.</li>
  </ul>
`,
    },
    {
      id: 3,
      title: "Why You Should Use Ghee Instead of Oil in Your Daily Cooking",
      author: "MegaScale",
      image: "/banner10.webp",
      date: "May 22, 2023",
      description:
        "CIn recent years, ghee—once considered an old-fashioned ingredient—has made a powerful comeback in modern kitchens. From chefs to nutrition experts, everyone is praising ghee for its flavour, stability, and impressive health benefits. If you’re still cooking primarily with refined oils, it may be time to switch. Here's a detailed look at why ghee is a superior choice over oil for everyday cooking.",
      content: `
        <p class="font-semibold my-2">Higher Smoke Point = Safer Cooking </p>
        <ul>
          <li> - Ghee has a smoke point of around 250°C, significantly higher than most vegetable oils.</li>
          <li> - It doesn’t break down into harmful free radicals during frying or sautéing.</li>
          <li> - You get clean, stable, high-temperature cooking without burning or bitterness.</li>
        </ul>
        <p class="font-semibold my-2">Rich in Healthy Fats</p>
        <ul>
          <li> - Short-chain and medium-chain fatty acids that are easier for the body to digest.</li>
          <li> - Conjugated Linoleic Acid (CLA), known for supporting heart health</li>
          <li> - Omega-3 fatty acids that reduce inflammation</li>
        </ul>
        <p class="font-semibold my-2">Better for Digestion</p>
        <ul>
          <li> - Lubricate the digestive tract</li>
          <li> - Support nutrient absorption</li>
          <li> - Soothe inflammation in the gut</li>
        </ul>
        <p class="font-semibold my-2">Packed with Fat-Soluble Vitamins</p>
        <ul>
          <li> - Vitamin A,Vitamin E,Vitamin D,Vitamin K</li>
          <li> - These nutrients support immunity, eye health, skin repair, and bone strength. Refined oil contains none of these naturally occurring vitamins.</li>
        </ul>
        <p class="font-semibold my-2">Natural Flavour Enhancer</p>
        <ul>
          <li> - Roti,Rice,Dal,Curries,Vegetable sabzis,Desserts</li>
          <li> - Ghee adds a rich aroma and depth to your food that oil simply cannot match.</li>
        </ul>
        <p class="font-semibold my-2">Ghee adds a rich aroma and depth to your food that oil simply cannot match.</p>
        <ul>
          <li> - Refined oils often undergo heavy processing, bleaching, and deodorizing.</li>
          <li> - Is minimally processed, Contains no chemicals, Has a long natural shelf life, Does not spoil easily</li>
          <li> - Pure ghee remains stable even without refrigeration.</li>
        </ul>
        <p class="font-semibold my-2">Pure ghee remains stable even without refrigeration.</p>
        <ul>
          <li> - Though calorie-dense, ghee can help control weight when consumed mindfully:</li>
          <li> - Medium-chain fats boost metabolism</li>
          <li> - Keeps you full for longer</li>
          <li> - Reduces unhealthy snacking</li>
        </ul>
        <p class="font-semibold my-2">How to Replace Oil with Ghee in Your Daily Routine</p>
        <ul>
          <li> - Use 1 tsp of ghee instead of oil for tadka</li>
          <li> - Add ½ tsp while cooking vegetables</li>
          <li> - Cook eggs or pancakes in ghee for better flavour</li>
          <li> - Add a small dollop on hot chapati, rice, or khichdi</li>
          <li> - Use ghee for frying puris or parathas to avoid absorption of excess oil</li>
        </ul>
        <p class="font-semibold my-2">Conclusion</p>
        <ul>
          <li> - Switching from oil to ghee is more than a culinary choice—it’s a boost for your health, digestion, and overall well-being. With its nutritional richness, high heat stability, and unmatched flavour, ghee stands as one of the most powerful traditional superfoods for modern cooking.</li>
          <li> - If you're aiming for healthier meals without compromising taste, ghee is your best alternative to refined cooking oils.</li>
        </ul>
        
      `,
    },
  ];

  return (
    <section className="py-20 px-6" id="blog">
      <div className="container mx-auto">
        {/* Heading */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-bold text-amber-900 leading-snug">
            Read Our Recent Blogs
          </h2>
          <div className="mt-4 h-1 w-24 mx-auto bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full mb-2"></div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              onClick={() => navigate(`/blog/${blog.id}`, { state: { blog } })}
              className="group rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white"
            >
              {/* Blog Image */}
              <div className="overflow-hidden h-56">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full  group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Blog Info */}
              <div className="p-6 flex flex-col justify-between h-60">
                <div>
                  <div className="flex items-center justify-between text-amber-600 mb-2 text-sm">
                    <div className="flex items-center">
                      <FiCalendar className="mr-1" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center">
                      <FiUser className="mr-1 text-amber-600" />
                      <span className="text-amber-600">{blog.author}</span>
                    </div>
                  </div>

                  <h3 className="text-lg md:text-xl font-semibold mb-3 text-amber-900 line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-amber-600 mb-4 text-sm md:text-base line-clamp-3">
                    {blog.description}
                  </p>
                </div>

                {/* Link (for accessibility) */}
                <div className="flex items-center text-amber-600 font-medium hover:text-amber-800 transition-colors">
                  Read More <FiArrowRight className="ml-2 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
