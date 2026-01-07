import React, { useState } from "react";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";
import { Home, Search, X } from "lucide-react";

/* ===== IMPORT IMAGES ===== */
import g1 from "../assets/gallery1.jpg";
import g2 from "../assets/gallery2.jpg";
import g3 from "../assets/gallery3.jpg";
import g4 from "../assets/gallery4.jpg";
import g5 from "../assets/gallery5.jpg";
import g6 from "../assets/gallery6.jpg";
import g7 from "../assets/gallery7.jpg";
import g8 from "../assets/gallery8.jpg";
import g9 from "../assets/gallery9.jpg";
import g10 from "../assets/gallery10.jpg";
import g11 from "../assets/gallery11.jpg";
import g12 from "../assets/gallery12.jpg";

const images = [
  g1, g2, g3,
  g4, g5, g6,
  g7, g8, g9,
  g10, g11, g12,
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Navbaar2 />

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-10">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Home size={16} />
            <span>/</span>
            <span className="text-gray-600">Photo Gallery</span>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {images.map((img, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-2xl cursor-pointer aspect-square"
                onClick={() => setSelected(img)}
              >
                <img
                  src={img}
                  alt="Gallery"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center">
                    <Search className="text-gray-800 w-5 h-5 md:w-6 md:h-6" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MODAL / LIGHTBOX */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <button
            onClick={() => setSelected(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white hover:text-gray-300 transition-colors"
          >
            <X size={24} className="md:w-8 md:h-8" />
          </button>

          <img
            src={selected}
            alt="Preview"
            className="max-w-[95%] max-h-[95%] md:max-w-[90%] md:max-h-[90%] rounded-xl object-contain"
          />
        </div>
      )}

      <Footer />
    </>
  );
}
