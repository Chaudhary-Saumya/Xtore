import React from "react";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";

const Contact = () => {
  return (
   <>
   <Navbaar2/>
     <section className="max-w-7xl mx-auto px-4 py-12">

      {/* ===== BREADCRUMB ===== */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-10">
        <span>🏠</span>
        <span>/</span>
        <span className="text-black font-medium">Contact Us</span>
      </div>

      {/* ===== LOCATION CARDS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
        {[
          {
            title: "New York",
            address: "Seestrasse 21, New York",
          },
          {
            title: "London",
            address: "Rue Vieille Du Temple, London",
          },
          {
            title: "California",
            address: "Seestrasse 21, New York",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 lg:p-10 text-center"
          >
            <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6">
              {item.title}
            </h3>
            <p className="text-gray-600 mb-2 text-sm md:text-base">
              Address: {item.address}
            </p>
            <p className="text-gray-600 mb-2 text-sm md:text-base">
              Email: biagiotti@qodeinteractive.com
            </p>
            <p className="text-gray-600 text-sm md:text-base">
              Phone : + 99 411725 39 12
            </p>
          </div>
        ))}
      </div>

      {/* ===== FORM + MAP ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">

        {/* FORM */}
        <div className="bg-[#F7F7F7] rounded-2xl p-6 md:p-8 lg:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 md:mb-10">
            Ask Us Anything
          </h2>

          <div className="space-y-4 md:space-y-6">
            <input
              type="text"
              placeholder="Your Name *"
              className="w-full px-4 md:px-6 py-3 md:py-4 rounded-full border border-gray-200 bg-white outline-none text-sm md:text-base"
            />

            <div className="relative">
              <input
                type="email"
                placeholder="E-Mail Address *"
                className="w-full px-4 md:px-6 py-3 md:py-4 rounded-full border border-gray-200 bg-white outline-none pr-12 text-sm md:text-base"
              />
             
            </div>

            <textarea
              placeholder="Enquiry *"
              rows={4}
              className="w-full px-4 md:px-6 py-3 md:py-4 rounded-2xl md:rounded-3xl border outline-none resize-none border-gray-200 bg-white text-sm md:text-base"
            />

            <button className="w-full bg-[#6C63FF] text-white py-3 md:py-4 rounded-full font-medium text-sm md:text-base hover:bg-[#5a52e6] transition-colors">
              SUBMIT
            </button>
          </div>
        </div>

        {/* MAP */}
        <div className="rounded-2xl overflow-hidden h-64 md:h-80 lg:h-96">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=685%20Market%20St,%20San%20Francisco,%20CA&output=embed"
            className="w-full h-full"
            loading="lazy"
          />
        </div>

      </div>
    </section>
    <Footer/>
   </>
  );
};

export default Contact;
