import React from "react";
import payment from '../assets/payment.png'

const Footer = () => {
  return (
    <footer className="bg-white pt-10">

      {/* ===== NEWSLETTER BAR ===== */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-[#4A4A8A] rounded-3xl px-5 py-5 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-white">
            <h2 className="text-3xl  mb-2">
              Sign Up For Newsletter
            </h2>
            <p className="text-sm opacity-90">
              Get recommendations, tips, updates, promotions and more.
            </p>
          </div>

          <div className="flex bg-white rounded-xl overflow-hidden w-full max-w-xl">
            <input
              type="email"
              placeholder="Your email address..."
              className="flex-1 px-6 py-4 outline-none text-sm"
            />
            <button className="bg-[#6C63FF] text-white px-8 text-sm font-medium">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* ===== MAIN FOOTER CONTENT ===== */}
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-16 grid grid-cols-1 lg:grid-cols-4 gap-12">

        {/* CONTACT */}
        <div>
          <div className="flex items-start gap-4 mb-4">
            <span className="text-3xl text-[#6C63FF]">🎧</span>
            <div>
              <p className="text-sm">Got questions? Call us 24/7!</p>
              <p className="font-bold text-lg">
                (800) 345-8588, (800) 333-8888
              </p>
            </div>
          </div>

          <p className="mb-2">561 Wellington Road, Street 32, San Francisco</p>
          <p className="mb-6">support@example.com</p>

          {/* Social Icons */}
          <div className="flex gap-3">
            {["🐦", "📸", "f", "📌", "in"].map((icon, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
              >
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* FIND IN FAST */}
        <div>
          <h4 className="font-semibold mb-6">Find In Fast</h4>
          <ul className="space-y-4 text-sm">
            <li>Fashion</li>
            <li>Electronics</li>
            <li>Furniture</li>
            <li>Mom & Baby</li>
            <li>Health & Beauty</li>
            <li>Car & Motorbike</li>
          </ul>
        </div>

        {/* INFORMATION */}
        <div>
          <h4 className="font-semibold mb-6">Information</h4>
          <ul className="space-y-4 text-sm">
            <li>About Us</li>
            <li>Contact Us</li>
            <li>All Collections</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        {/* EXTRAS */}
        <div>
          <h4 className="font-semibold mb-6">Extras</h4>
          <ul className="space-y-4 text-sm">
            <li>Contact Us</li>
            <li>Wishlist</li>
            <li>Shopping Cart</li>
            <li>Returns</li>
            <li>About Us</li>
            <li>FAQs</li>
          </ul>
        </div>
      </div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="">
        <div className="pl-20 pr-10 mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4 bg-[#F7F7F7]">
          <p className="text-sm text-gray-600">
            So Xtore © 2025. All Rights Reserved. Designed by Smartaddons.Com
          </p>

          <div className="flex gap-3">
            <img src={payment} alt="" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
