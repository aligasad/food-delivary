import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-neutral-800 mt-20 text-white">
      <div className="max-w-[950px] mx-auto  pt-12 pb-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-orange-500">Tomato.</h2>
          <p className="text-gray-300 mt-2 text-sm leading-relaxed">
            Tomato is your trusted food delivery partner. Order delicious meals
            from your favorite restaurants anytime.
          </p>

          <div className="flex gap-3 mt-4">
            <a className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 cursor-pointer">
              <FaFacebookF />
            </a>
            <a className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 cursor-pointer">
              <FaInstagram />
            </a>
            <a className="p-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 cursor-pointer">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-lg font-bold mb-2">COMPANY</h3>

          <ul className="space-y-2 text-gray-300 text-sm">
            {["Home", "About us", "Menu", "Mobile App"].map((item, index) => (
              <li key={index} className="cursor-pointer">
                <span
                  className="
            relative inline-block
            transition-colors duration-300
            hover:text-orange-400
            after:content-['']
            after:absolute after:left-0 after:-bottom-1
            after:h-[2px] after:w-0
            after:bg-orange-400
            after:transition-all after:duration-300
            hover:after:w-full
          "
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-bold mb-2">SUPPORT</h3>

          <ul className="space-y-2 text-gray-300 text-sm">
            {[
              "Help Center",
              "Terms & Conditions",
              "Privacy Policy",
              "Contact us",
            ].map((item, index) => (
              <li key={index} className="cursor-pointer">
                <span
                  className="
            relative inline-block
            transition-colors duration-300
            hover:text-orange-400
            after:content-['']
            after:absolute after:left-0 after:-bottom-1
            after:h-[2px] after:w-0
            after:bg-orange-400
            after:transition-all after:duration-300
            hover:after:w-full
          "
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* App */}
        <div>
          <h3 className="text-lg font-bold mb-2">GET THE APP</h3>
          <p className="text-gray-300 text-sm mb-4">
            Download our mobile app for faster ordering.
          </p>

          <div className="flex flex-col gap-3">
            <button className="border cursor-pointer border-gray-500 text-gray-200 rounded-lg py-2 px-4 hover:border-orange-400 hover:text-orange-400">
              Google Play
            </button>
            <button className="border cursor-pointer border-gray-500 text-gray-200 rounded-lg py-2 px-4 hover:border-orange-400 hover:text-orange-400">
              App Store
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-[950px] mx-auto border-t-2 border-gray-400 text-center py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} Tomato. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
