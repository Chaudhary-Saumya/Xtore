import React, { useState } from "react";
import Navbaar2 from "../Components/Navbaar2";
import Footer from "../Components/Footer";
import { Home, ChevronDown } from "lucide-react";

export default function FAQ() {
  const [open, setOpen] = useState({
    delivery: 0,
    warranty: 2,
    payment: 1,
  });

  const toggle = (section, index) => {
    setOpen((prev) => ({
      ...prev,
      [section]: prev[section] === index ? null : index,
    }));
  };

  const Item = ({ section, index, title, content }) => {
    const isOpen = open[section] === index;

    return (
      <div className="border border-gray-200 rounded overflow-hidden">
        <button
          onClick={() => toggle(section, index)}
          className={`w-full flex items-center justify-between px-4 py-3 text-left font-medium ${
            isOpen
              ? "bg-indigo-500 text-white"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {title}
          <ChevronDown
            className={`transition-transform ${
              isOpen ? "rotate-180 text-white" : "text-gray-500"
            }`}
            size={18}
          />
        </button>

        {isOpen && (
          <div className="bg-gray-50 px-4 py-4 text-gray-600 text-sm leading-relaxed">
            {content}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <Navbaar2 />

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-10">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Home size={16} />
            <span>/</span>
            <span className="text-gray-600">FAQ</span>
          </div>

          {/* DELIVERY */}
          <h2 className="text-xl md:text-2xl font-bold mb-4">Delivery</h2>
          <div className="space-y-2 mb-8 md:mb-10">
            <Item
              section="delivery"
              index={0}
              title="Sed Do Eiusmod Tempor Incididunt"
              content="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
            />
            <Item
              section="delivery"
              index={1}
              title="Lorem Ipsum Dolor Sit Amet Elit?"
              content="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />
            <Item
              section="delivery"
              index={2}
              title="Ut Enim Ad Minim Veniam"
              content="Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
            />
          </div>

          {/* WARRANTY */}
          <h2 className="text-xl md:text-2xl font-bold mb-4">Warranty</h2>
          <div className="space-y-2 mb-8 md:mb-10">
            <Item
              section="warranty"
              index={0}
              title="Lorem Ipsum Dolor Sit Amet"
              content="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />
            <Item
              section="warranty"
              index={1}
              title="Ut Enim Ad Minim Veniam"
              content="Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."
            />
            <Item
              section="warranty"
              index={2}
              title="Quis Nostrud Exercitation"
              content="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
            />
            <Item
              section="warranty"
              index={3}
              title="Consectetur Adipiscing Elit"
              content="Consectetur adipiscing elit, sed do eiusmod tempor incididunt."
            />
          </div>

          {/* PAYMENT */}
          <h2 className="text-xl md:text-2xl font-bold mb-4">Payment</h2>
          <div className="space-y-2">
            <Item
              section="payment"
              index={0}
              title="Sed Do Eiusmod Tempor Incididunt"
              content="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />
            <Item
              section="payment"
              index={1}
              title="Consectetur Adipiscing Elit"
              content="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
            />
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}
