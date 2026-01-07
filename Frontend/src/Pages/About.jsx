import React from "react";
import Navbaar2 from "../Components/Navbaar2";
import About1 from "../Components/About1";
import Aboutt1 from "../assets/About1.jpg";
import About2 from "../assets/About2.png";
import t1 from "../assets/t1.jpg";
import t2 from "../assets/t2.jpg";
import Footer from "../Components/Footer";

const About = () => {
  return (
    <div>
      <Navbaar2 />
      <div className="w-full flex justify-center mt-10 mb-5">
        <img src={Aboutt1} className="rounded-2xl" />
      </div>
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-20 text-center">
        {/* ===== STATS ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 mb-12 md:mb-20">
          {[
            { value: "800+", label: "Product Type" },
            { value: "12+", label: "Years of Experience" },
            { value: "2500+", label: "Trust Customer" },
            { value: "15+", label: "Store Nationwide" },
          ].map((item, i) => (
            <div key={i} className="bg-[#6C63FF] rounded-2xl md:rounded-3xl py-6 md:py-10">
              <h2 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold mb-2 md:mb-4">
                {item.value}
              </h2>
              <p className="text-white text-sm md:text-lg">{item.label}</p>
            </div>
          ))}
        </div>

        {/* ===== PARAGRAPH 1 ===== */}
        <p className="max-w-4xl mx-auto text-gray-600 leading-relaxed text-sm md:text-base md:leading-8 mb-8 md:mb-12 px-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>

        {/* ===== PARAGRAPH 2 ===== */}
        <p className="max-w-4xl mx-auto text-gray-600 leading-relaxed text-sm md:text-base md:leading-8 mb-12 md:mb-20 px-4">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
          ab illo inventore veritatis et quasi architecto beatae vitae dicta
          sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
          aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos
          qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui
          dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed
          quia non numquam eius modi tempora incidunt ut labore et dolore magnam
          aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum
          exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex
          ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in
          ea voluptate velit esse quam nihil molestiae consequatur, vel illum
          qui dolorem eum fugiat quo voluptas nulla pariatur
        </p>

        {/* ===== SIGNATURE ===== */}
        <div className="flex justify-center">
          <img src={About2} alt="Signature" className="h-20 object-contain" />
        </div>
      </section>
      <About1 />
      <div className="px-4 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* ===== LATEST NEWS ===== */}
          <div>
            <div className="flex justify-between items-center mb-4 md:mb-6">
              <h2 className="text-xl md:text-2xl font-semibold">Latest News</h2>
              <span className="text-sm underline cursor-pointer">
                + See More
              </span>
            </div>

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
                  Post by: <span className="text-blue-600">John doe</span>
                </p>
                <h3 className="font-semibold mb-2 text-base md:text-lg">Study suggests sleep</h3>
                <p className="text-sm text-gray-600 mb-3">
                  Duis autem vel eum iriure dolor in hendrerit in vulputate
                  velit esse molestie consequat, vel il..
                </p>
                <span className="underline text-sm cursor-pointer">
                  + Read more
                </span>
              </div>
            </div>

            {/* Dots */}
            <div className="flex gap-2 mt-4 md:mt-6 justify-center md:justify-start">
              <span className="w-3 h-3 rounded-full bg-blue-600"></span>
              <span className="w-3 h-3 rounded-full bg-gray-300"></span>
              <span className="w-3 h-3 rounded-full bg-gray-300"></span>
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
                  It's so good! And I had really been missing wine. Now it's my
                  go to gift for all my friends and sometimes I drink it still
                  just because I love the taste.
                </p>
              </div>
            </div>

            {/* Dots */}
            <div className="flex gap-2 mt-4 md:mt-6 justify-center md:justify-start">
              <span className="w-3 h-3 rounded-full bg-blue-600"></span>
              <span className="w-3 h-3 rounded-full bg-gray-300"></span>
              <span className="w-3 h-3 rounded-full bg-gray-300"></span>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default About;
