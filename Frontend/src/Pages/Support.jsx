import React from "react";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";
import { Home, ArrowRight, CalendarPlus, Box, HelpCircle, Folder } from "lucide-react";

export default function Support() {
  return (
    <>
      <Navbaar2 />

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-10">
            <Home size={16} />
            <span>/</span>
            <span className="text-gray-600">Support 24/7 page</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-semibold text-center mb-4">
            Our Support
          </h1>

          <p className="text-center text-gray-500 max-w-4xl mx-auto mb-14 leading-relaxed">
            Dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
            quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
            commodo consequat. Duis aute irure dolor in reprehenderit in
            voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>

          {/* Support Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

            {/* Card 1 */}
            <div className="group bg-indigo-500 hover:bg-gray-700 transition-colors p-6 md:p-8 lg:p-10 flex items-center justify-between text-white rounded-2xl">
              <div className="flex items-start gap-4 md:gap-6">
                <CalendarPlus size={36} className="md:w-12 md:h-12 flex-shrink-0" />
                <div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2">
                    KNOWLEDGE BASE
                  </h3>
                  <p className="text-sm leading-relaxed hidden md:block">
                    Dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim
                    ad minim veniam, quis nostrud exercitation ullamcol.
                  </p>
                </div>
              </div>
              <ArrowRight size={24} className="md:w-7 md:h-7 flex-shrink-0" />
            </div>

            {/* Card 2 */}
            <div className="group bg-indigo-500 hover:bg-gray-700 transition-colors p-6 md:p-8 lg:p-10 flex items-center justify-between text-white rounded-2xl">
              <div className="flex items-start gap-4 md:gap-6">
                <Box size={36} className="md:w-12 md:h-12 flex-shrink-0" />
                <div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2">
                    KNOWLEDGE BASE
                  </h3>
                  <p className="text-sm leading-relaxed hidden md:block">
                    Dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim
                    ad minim veniam, quis nostrud exercitation ullamcol.
                  </p>
                </div>
              </div>
              <ArrowRight size={24} className="md:w-7 md:h-7 flex-shrink-0" />
            </div>

            {/* Card 3 */}
            <div className="group bg-indigo-500 hover:bg-gray-700 transition-colors p-6 md:p-8 lg:p-10 flex items-center justify-between text-white rounded-2xl">
              <div className="flex items-start gap-4 md:gap-6">
                <HelpCircle size={36} className="md:w-12 md:h-12 flex-shrink-0" />
                <div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2">
                    KNOWLEDGE BASE
                  </h3>
                  <p className="text-sm leading-relaxed hidden md:block">
                    Dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim
                    ad minim veniam, quis nostrud exercitation ullamcol.
                  </p>
                </div>
              </div>
              <ArrowRight size={24} className="md:w-7 md:h-7 flex-shrink-0" />
            </div>

            {/* Card 4 */}
            <div className="group bg-indigo-500 hover:bg-gray-700 transition-colors p-6 md:p-8 lg:p-10 flex items-center justify-between text-white rounded-2xl">
              <div className="flex items-start gap-4 md:gap-6">
                <Folder size={36} className="md:w-12 md:h-12 flex-shrink-0" />
                <div>
                  <h3 className="text-lg md:text-xl font-semibold mb-2">
                    KNOWLEDGE BASE
                  </h3>
                  <p className="text-sm leading-relaxed hidden md:block">
                    Dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim
                    ad minim veniam, quis nostrud exercitation ullamcol.
                  </p>
                </div>
              </div>
              <ArrowRight size={24} className="md:w-7 md:h-7 flex-shrink-0" />
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
