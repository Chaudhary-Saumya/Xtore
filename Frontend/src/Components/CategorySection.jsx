import React from "react";
import p1 from '../assets/oto.jpg'
import p2 from '../assets/parrotLove.jpg'
import p3 from '../assets/qulia.jpg'
import p4 from '../assets/yolo.jpg'
import p5 from '../assets/plum.jpg'
import p6 from '../assets/huebrish.jpg'
import p7 from '../assets/samsung.jpg'


import b1 from '../assets/b1.jpg'
import b2 from '../assets/b2.jpg'
import b3 from '../assets/b3.jpg'
import b4 from '../assets/b4.jpg'
import b5 from '../assets/b5.jpg'
import b6 from '../assets/b6.jpg'
import b7 from '../assets/b7.jpg'
import b8 from '../assets/b8.jpg'


const categories = [
  {
    title: "Electronics",
    image: b1,
    items: ["Computers", "Monitor", "Desktops", "Appliances"],
  },
  {
    title: "Fashion",
    image: b2,
    items: ["Apparel", "Sneakers", "Bags & Luggage", "Handbags"],
  },
  {
    title: "Health & Beauty",
    image: b3,
    items: ["Make up", "Cosmetics", "Perfumes", "Health & wellness"],
  },
  {
    title: "Toys & Games",
    image: b4,
    items: ["Board Game", "Fidget Toys", "Puzzles", "Baby & Toys"],
  },
  {
    title: "Furniture",
    image: b5,
    items: ["Living Room", "Appliances", "Sofa & Chair", "Home Office"],
  },
  {
    title: "Jewelry & Accessories",
    image: b6,
    items: ["Jewelry Armoires", "Jewelry sets", "Earrings", "Brooches"],
  },
  {
    title: "Mom & Baby",
    image: b7,
    items: ["Stroller", "Baby Care", "Baby Stationery", "Car Seats & Acc"],
  },
  {
    title: "Car & Motorbike",
    image: b8,
    items: ["Body Parts", "Electonics", "Lighting", "Weels & Tires"],
  }
];

const CategorySection = () => {
  return (
    <section className="w-full py-8 md:py-12 rounded-t-4xl">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <h2 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6">
          Shop By Brands & Categories
        </h2>

        {/* Brand Row */}
        <div className="bg-white rounded-xl px-3 py-2 flex flex-col md:flex-row items-start md:items-center justify-between mb-6 md:mb-8 shadow-sm gap-4 md:gap-0">
          <div className="flex items-center gap-4 md:gap-10 overflow-x-auto scrollbar-hide w-full md:w-auto">
            <span className="font-semibold text-gray-800 whitespace-nowrap">Brands:</span>
            <img src={p1} alt="" className="h-12 md:h-15 flex-shrink-0" />
            <img src={p2} alt="" className="h-12 md:h-15 flex-shrink-0" />
            <img src={p3} alt="" className="h-12 md:h-15 flex-shrink-0" />
            <img src={p4} alt="" className="h-12 md:h-15 flex-shrink-0" />
            <img src={p5} alt="" className="h-12 md:h-15 flex-shrink-0" />
            <img src={p6} alt="" className="h-12 md:h-15 flex-shrink-0" />
            <img src={p7} alt="" className="h-12 md:h-15 flex-shrink-0" />
          </div>

          <button className="text-sm font-medium hover:underline whitespace-nowrap">
            + See More Brands
          </button>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 bg-white rounded-2xl p-4 md:p-6 shadow-sm">
          {categories.map((cat, index) => (
            <div key={index} className="relative group">
              {/* Image */}
              <div className="relative h-32 md:h-36 w-full overflow-hidden rounded-xl">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Arrow */}
                <div className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 bg-white h-8 w-8 md:h-10 md:w-10 rounded-full flex items-center justify-center shadow-md cursor-pointer">
                  <span className="text-lg md:text-xl">{">"}</span>
                </div>
              </div>

              {/* Content */}
              <div className="pt-3 md:pt-4">
                <h3 className="font-semibold text-base md:text-lg mb-2">{cat.title}</h3>
                <ul className="space-y-1 text-xs md:text-sm text-gray-600">
                  {cat.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
