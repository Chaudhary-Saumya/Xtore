import React, { useState } from "react";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";
import { useCart } from "../Context/CartContext";
import {
  Grid2x2,
  LayoutGrid,
  List,
  Table,
  Heart,
  RefreshCcw,
  Search,
  ShoppingCart,
  Home,
} from "lucide-react";
import { Link } from "react-router-dom";


/* ===== IMAGES ===== */
import watchPink from "../assets/watch-pink.jpg";
import watchWhite from "../assets/watch-white.jpg";
import shoe from "../assets/shoe.jpg";
import cream from "../assets/cream.jpg";
import necklace from "../assets/necklace.jpg";
import chair from "../assets/chair.jpg";

/* ===== PRODUCTS ===== */
const products = [
  {
    id: 1,
    title: "Apple Watch Series 9 Pink",
    image: watchPink,
    price: 45,
    oldPrice: 76,
    sale: true,
  },
  {
    id: 2,
    title: "Apple Watch Series 9 White",
    image: watchWhite,
    price: 70,
    oldPrice: 82,
    sale: true,
  },
  {
    id: 3,
    title: "Black Rouge Lipstick Rose Velvet",
    image: shoe,
    price: 67,
    oldPrice: 71,
    sale: true,
  },
  {
    id: 4,
    title: "Collagen Daily Face Moisturizer",
    image: cream,
    price: 67,
    oldPrice: 79,
    sale: true,
  },
  {
    id: 5,
    title: "Dainty Solitaire Swarovski Crystals",
    image: necklace,
    price: 36,
    oldPrice: 49,
    sale: true,
  },
  {
    id: 6,
    title: "HomePop Upholstered Modern",
    image: chair,
    price: 62,
    oldPrice: 79,
    sale: true,
  },
];

export default function Products() {
  const [view, setView] = useState("grid-3"); // grid-2 | grid-3 | grid-4 | list
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      brand: 'Default Brand', 
      tag: 'Special Offer' 
    });
  };

  const gridClass =
    view === "grid-2"
      ? "grid-cols-1 sm:grid-cols-2"
      : view === "grid-4"
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : view === "list"
      ? "grid-cols-1"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <Navbaar2 />

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-8">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Home size={16} />
            <span>/</span>
            <span className="text-gray-600">Special Offers</span>
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between border border-gray-200 rounded-lg px-4 py-3 mb-8">
            <div className="flex gap-4">
              <button onClick={() => setView("grid-2")}>
                <Grid2x2 className={view === "grid-2" ? "text-indigo-500" : "text-gray-500"} />
              </button>
              <button onClick={() => setView("grid-3")}>
                <LayoutGrid className={view === "grid-3" ? "text-indigo-500" : "text-gray-500"} />
              </button>
              <button onClick={() => setView("grid-4")}>
                <Table className={view === "grid-4" ? "text-indigo-500" : "text-gray-500"} />
              </button>
              <button onClick={() => setView("list")}>
                <List className={view === "list" ? "text-indigo-500" : "text-gray-500"} />
              </button>
            </div>

            <select className="border border-gray-200 px-3 py-2 rounded-md text-sm">
              <option>Default</option>
              <option>Price Low to High</option>
              <option>Price High to Low</option>
            </select>
          </div>

          {/* PRODUCTS */}
          <div className={`grid gap-6 md:gap-10 ${gridClass}`}>
            {products.map((p) => (
              <div
                key={p.id}
                className={`group relative ${
                  view === "list"
                    ? "flex flex-col md:flex-row gap-4 md:gap-6 items-center border p-4 rounded-xl"
                    : "text-center"
                }`}
              >
                {/* SALE */}
                {p.sale && (
                  <span className="absolute top-2 left-2 bg-pink-500 text-white text-xs px-2 py-1 rounded z-10">
                    SALE
                  </span>
                )}

                {/* IMAGE */}
                <div className="relative rounded-2xl overflow-hidden p-4 md:p-6 w-full">
                  <Link to={`/product/${p.id}`}>
                    <img
                            src={p.image}
                            alt={p.title}
                            className="mx-auto transition-transform duration-300 group-hover:scale-105 cursor-pointer w-full h-auto"
                    />
                    </Link>


                  {/* HOVER ICONS (ALL PRODUCTS) */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition">
                    <div className="absolute right-4 top-4 flex flex-col gap-3">
                      <button
                        onClick={() => handleAddToCart(p)}
                        className="bg-white p-2 rounded-full shadow hover:bg-indigo-500 hover:text-white transition"
                        title="Add to Cart"
                      >
                        <ShoppingCart size={16} />
                      </button>
                      <button
                        className="bg-white p-2 rounded-full shadow hover:bg-indigo-500 hover:text-white transition"
                        title="Add to Wishlist"
                      >
                        <Heart size={16} />
                      </button>
                      <button
                        className="bg-white p-2 rounded-full shadow hover:bg-indigo-500 hover:text-white transition"
                        title="Compare"
                      >
                        <RefreshCcw size={16} />
                      </button>
                      <button
                        className="bg-white p-2 rounded-full shadow hover:bg-indigo-500 hover:text-white transition"
                        title="Quick View"
                      >
                        <Search size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* INFO */}
                <div className={`${view === "list" ? "text-left md:text-left" : ""} w-full`}>
                 <Link to={`/product/${p.id}`}>
                <h3 className="mt-2 md:mt-4 font-medium hover:text-indigo-500 cursor-pointer text-sm md:text-base">
                    {p.title}
                </h3>
                </Link>


                  <div className={`flex ${view === "list" ? "justify-start" : "justify-center"} text-gray-300 my-1`}>
                    ★★★★★
                  </div>

                  <div className={`flex ${view === "list" ? "justify-start" : "justify-center"} gap-2`}>
                    <span className="text-pink-500 font-semibold text-sm md:text-base">
                      ${p.price.toFixed(2)}
                    </span>
                    <span className="line-through text-gray-400 text-sm md:text-base">
                      ${p.oldPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}
