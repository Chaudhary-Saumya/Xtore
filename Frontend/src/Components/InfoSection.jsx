import React from "react";
import delivery from '../assets/delivery.png'
import t1 from '../assets/t1.jpg'
import t2 from '../assets/t2.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const InfoSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8 md:py-16 space-y-8 md:space-y-16">

      {/* ===== TOP INFO STRIP ===== */}
      <div className="bg-white rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-sm">

        {/* LEFT FEATURES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x">
          {[
            {
              title: "Free Shipping",
              desc: "on orders over $49.00",
              icon: "🚀",
            },
            {
              title: "7 Days Money Back",
              desc: "30 days money back",
              icon: "💲",
            },
            {
              title: "Online Support",
              desc: "support online 24h on day",
              icon: "🎧",
            },
            {
              title: "Gift Promotion",
              desc: "on orders over $99.00",
              icon: "🎁",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 md:gap-4 p-4 md:p-8"
            >
              <div className="text-2xl md:text-3xl">{item.icon}</div>
              <div>
                <h4 className="font-semibold text-base md:text-lg">{item.title}</h4>
                <p className="text-xs md:text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT IMAGE */}
        <div className="h-full">
          <img
            src={delivery}
            alt="Delivery"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* ===== NEWS + TESTIMONIAL ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">

        {/* ===== LATEST NEWS ===== */}
        <div>
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-semibold">Latest News</h2>
            <span className="text-sm underline cursor-pointer">
              + See More
            </span>
          </div>

          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              navigation={{
                nextEl: '.news-next',
                prevEl: '.news-prev',
              }}
              pagination={{
                el: '.news-pagination',
                clickable: true,
              }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              className="pb-12"
            >
              {/* News Item 1 */}
              <SwiperSlide>
                <div className="bg-white rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6 shadow-sm">
                  {/* Image + Date */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={t1}
                      className="w-full md:w-40 h-32 md:h-32 rounded-xl object-cover"
                      alt=""
                    />
                    <div className="absolute top-2 left-2 bg-white rounded-lg px-2 md:px-3 py-1 md:py-2 text-center">
                      <div className="font-bold text-sm md:text-lg">19</div>
                      <div className="text-xs">FEB</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <p className="text-sm mb-1">
                      Post by:{" "}
                      <span className="text-blue-600">John doe</span>
                    </p>
                    <h3 className="font-semibold mb-2 text-base md:text-lg">
                      Study suggests sleep
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Duis autem vel eum iriure dolor in hendrerit in
                      vulputate velit esse molestie consequat, vel il..
                    </p>
                    <span className="underline text-sm cursor-pointer">
                      + Read more
                    </span>
                  </div>
                </div>
              </SwiperSlide>

              {/* News Item 2 */}
              <SwiperSlide>
                <div className="bg-white rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6 shadow-sm">
                  {/* Image + Date */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={t1}
                      className="w-full md:w-40 h-32 md:h-32 rounded-xl object-cover"
                      alt=""
                    />
                    <div className="absolute top-2 left-2 bg-white rounded-lg px-2 md:px-3 py-1 md:py-2 text-center">
                      <div className="font-bold text-sm md:text-lg">22</div>
                      <div className="text-xs">FEB</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <p className="text-sm mb-1">
                      Post by:{" "}
                      <span className="text-blue-600">Jane Smith</span>
                    </p>
                    <h3 className="font-semibold mb-2 text-base md:text-lg">
                      New product launch
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Exciting news about our latest collection! Discover
                      innovative designs that combine style with functionality.
                    </p>
                    <span className="underline text-sm cursor-pointer">
                      + Read more
                    </span>
                  </div>
                </div>
              </SwiperSlide>

              {/* News Item 3 */}
              <SwiperSlide>
                <div className="bg-white rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6 shadow-sm">
                  {/* Image + Date */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={t1}
                      className="w-full md:w-40 h-32 md:h-32 rounded-xl object-cover"
                      alt=""
                    />
                    <div className="absolute top-2 left-2 bg-white rounded-lg px-2 md:px-3 py-1 md:py-2 text-center">
                      <div className="font-bold text-sm md:text-lg">25</div>
                      <div className="text-xs">FEB</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <p className="text-sm mb-1">
                      Post by:{" "}
                      <span className="text-blue-600">Mike Johnson</span>
                    </p>
                    <h3 className="font-semibold mb-2 text-base md:text-lg">
                      Customer satisfaction
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      Our commitment to quality has led to outstanding
                      customer reviews. Thank you for choosing Xtore!
                    </p>
                    <span className="underline text-sm cursor-pointer">
                      + Read more
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>

            {/* Custom Navigation */}
            <div className="absolute top-1/2 left-2 transform -translate-y-1/2 z-10">
              <button className="news-prev bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>
            <div className="absolute top-1/2 right-2 transform -translate-y-1/2 z-10">
              <button className="news-next bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Pagination */}
            <div className="news-pagination flex justify-center mt-4"></div>
          </div>
        </div>

        {/* ===== TESTIMONIAL ===== */}
        <div>
          <div className="flex justify-between items-center mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-semibold">Testimonial</h2>
            <span className="text-sm underline cursor-pointer">
              + See More
            </span>
          </div>

          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              navigation={{
                nextEl: '.testimonial-next',
                prevEl: '.testimonial-prev',
              }}
              pagination={{
                el: '.testimonial-pagination',
                clickable: true,
              }}
              autoplay={{
                delay: 6000,
                disableOnInteraction: false,
              }}
              className="pb-12"
            >
              {/* Testimonial 1 */}
              <SwiperSlide>
                <div className="bg-white rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6 shadow-sm">
                  {/* Avatar */}
                  <img
                    src={t2}
                    alt=""
                    className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover mx-auto md:mx-0 flex-shrink-0"
                  />

                  {/* Quote */}
                  <div className="text-center md:text-left">
                    <div className="text-4xl md:text-6xl leading-none text-gray-200 mb-2">
                      "
                    </div>
                    <h4 className="text-pink-500 font-semibold mb-2 text-lg md:text-xl">
                      Lionel Messi
                    </h4>
                    <p className="text-sm text-gray-600">
                      It's so good! And I had really been missing wine.
                      Now it's my go to gift for all my friends and
                      sometimes I drink it still just because I love
                      the taste.
                    </p>
                  </div>
                </div>
              </SwiperSlide>

              {/* Testimonial 2 */}
              <SwiperSlide>
                <div className="bg-white rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6 shadow-sm">
                  {/* Avatar */}
                  <img
                    src={t2}
                    alt=""
                    className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover mx-auto md:mx-0 flex-shrink-0"
                  />

                  {/* Quote */}
                  <div className="text-center md:text-left">
                    <div className="text-4xl md:text-6xl leading-none text-gray-200 mb-2">
                      "
                    </div>
                    <h4 className="text-pink-500 font-semibold mb-2 text-lg md:text-xl">
                      Cristiano Ronaldo
                    </h4>
                    <p className="text-sm text-gray-600">
                      Excellent quality and fast delivery! The products
                      exceeded my expectations. Highly recommend Xtore
                      to all my followers.
                    </p>
                  </div>
                </div>
              </SwiperSlide>

              {/* Testimonial 3 */}
              <SwiperSlide>
                <div className="bg-white rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6 shadow-sm">
                  {/* Avatar */}
                  <img
                    src={t2}
                    alt=""
                    className="w-24 h-24 md:w-32 md:h-32 rounded-xl object-cover mx-auto md:mx-0 flex-shrink-0"
                  />

                  {/* Quote */}
                  <div className="text-center md:text-left">
                    <div className="text-4xl md:text-6xl leading-none text-gray-200 mb-2">
                      "
                    </div>
                    <h4 className="text-pink-500 font-semibold mb-2 text-lg md:text-xl">
                      Serena Williams
                    </h4>
                    <p className="text-sm text-gray-600">
                      Love the variety and the attention to detail.
                      Customer service is outstanding. Will definitely
                      shop here again!
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>

            {/* Custom Navigation */}
            <div className="absolute top-1/2 left-2 transform -translate-y-1/2 z-10">
              <button className="testimonial-prev bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>
            <div className="absolute top-1/2 right-2 transform -translate-y-1/2 z-10">
              <button className="testimonial-next bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all">
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Pagination */}
            <div className="testimonial-pagination flex justify-center mt-4"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default InfoSection;
