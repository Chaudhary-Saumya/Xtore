import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useNavigate } from "react-router-dom";
import Appliances from '../assets/Appliances.jpg'
import Cosmetics from '../assets/Cosmetics.jpg'
import Handbag from '../assets/Handbag.jpg'
import Headphone from '../assets/Headphone.jpg'
import Phone from '../assets/Phone.jpg'
import Sneakers from '../assets/Sneakers.jpg'
import Sofa from '../assets/Sofa.jpg'
import Stroller from '../assets/Stroller.jpg'


const collections = [
  {
    name: "Handbags",
    img: Handbag,
    color: "text-purple-500",
    category: "fashion"
  },
  {
    name: "Stroller",
    img: Stroller,
    color: "text-gray-700",
    category: "baby"
  },
  {
    name: "Appliances",
    img: Appliances,
    color: "text-green-600",
    category: "electronics"
  },
  {
    name: "Sofa & Chair",
    img: Sofa,
    color: "text-sky-500",
    category: "furniture"
  },
  {
    name: "Headphone",
    img: Headphone,
    color: "text-yellow-500",
    category: "electronics"
  },
  {
    name: "Cosmetics",
    img: Cosmetics,
    color: "text-pink-500",
    category: "beauty"
  },
  {
    name: "Sneakers",
    img: Sneakers,
    color: "text-green-700",
    category: "fashion"
  }
];

export default function ShopByCollections() {
  const navigate = useNavigate();

  const handleCollectionClick = (category) => {
    navigate(`/shop?category=${category}`);
  };

  return (
    <div className="w-full mt-12 md:mt-20 px-4 md:px-5">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Shop By Collections</h2>

      <Swiper
        spaceBetween={20}
        slidesPerView={2}
        className="pb-6"
        breakpoints={{
          640: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 6,
            spaceBetween: 40,
          },
        }}
      >
        {collections.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform duration-300"
              onClick={() => handleCollectionClick(item.category)}
            >
              {/* Circular Image */}
              <div className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 flex items-center justify-center shadow-md rounded-full overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <img src={item.img} alt={item.name} className="object-contain w-full h-full" />
              </div>

              {/* Label */}
              <p className={`mt-2 md:mt-3 text-sm md:text-base lg:text-lg font-semibold ${item.color} text-center hover:opacity-80 transition-opacity duration-300`}>
                {item.name}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <hr className="border-t border-gray-200 mt-6" />
    </div>
  );
}
