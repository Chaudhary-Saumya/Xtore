import React from "react";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";
import { Home } from "lucide-react";

export default function Service() {
  return (
    <>
      <Navbaar2 />

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-10">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Home size={16} />
            <span>/</span>
            <span className="text-gray-600">Services</span>
          </div>

          {/* SECTION 1 */}
          <div className="mb-8 md:mb-10">
            <div className="flex items-start gap-3 md:gap-4 mb-4">
              <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full bg-indigo-500 text-white font-semibold text-sm md:text-base flex-shrink-0">
                1
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-indigo-500">
                What products are warranted?
              </h2>
            </div>

            <p className="text-gray-500 leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>

            <ul className="space-y-3">
              {[
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                "Ut enim ad minim veniam, quis nostrud exercitation",
                "Ullamco laboris nisi ut aliquip ex ea commodo consequat.",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-700">
                  <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-700 text-white text-sm">
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <hr className="my-10" />

          {/* SECTION 2 */}
          <div className="mb-8 md:mb-10">
            <div className="flex items-start gap-3 md:gap-4 mb-4">
              <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full bg-indigo-500 text-white font-semibold text-sm md:text-base flex-shrink-0">
                2
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-indigo-500">
                Where to go for warranty service?
              </h2>
            </div>

            <p className="text-gray-500 leading-relaxed">
              Dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim
              veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
              ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
              voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
              officia deserunt mollit anim id est laborum.
            </p>
          </div>

          <hr className="my-10" />

          {/* SECTION 3 */}
          <div className="mb-8 md:mb-10">
            <div className="flex items-start gap-3 md:gap-4 mb-4">
              <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full bg-indigo-500 text-white font-semibold text-sm md:text-base flex-shrink-0">
                3
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-indigo-500">
                I can exchange or return an item?
              </h2>
            </div>

            <p className="text-gray-500 leading-relaxed mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat.
            </p>

            <p className="italic text-gray-700 mb-4">
              Lorem ipsum dolor sit amet conse ctetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <p className="text-gray-500 leading-relaxed">
              Adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo
              consequat.
            </p>
          </div>

          <hr className="my-10" />

          {/* SECTION 4 */}
          <div className="mb-8 md:mb-10">
            <div className="flex items-start gap-3 md:gap-4 mb-4">
              <div className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full bg-indigo-500 text-white font-semibold text-sm md:text-base flex-shrink-0">
                4
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-indigo-500">
                In some cases, the warranty is not provided?
              </h2>
            </div>

            <p className="text-gray-500 leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat.
            </p>

            <ul className="space-y-3">
              {[
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
                "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
                "Ut enim ad minim veniam, quis nostrud exercitation",
                "Ullamco laboris nisi ut aliquip ex ea commodo consequat.",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-700">
                  <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-700 text-white text-sm">
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}
