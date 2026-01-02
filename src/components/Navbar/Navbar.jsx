import "./Navbar.css";
import { assets } from "../../assets/frontend_assets/assets";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [open, setOpen] = useState(false);

  return (
    <nav className="py-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <img src={assets.logo} alt="logo" className="w-28 md:w-36" />

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-[#49557e] text-[18px] cursor-pointer">
          <li
            onClick={() => setMenu("home")}
            className={menu === "home" ? "active" : ""}
          >
            Home
          </li>
          <li
            onClick={() => setMenu("menu")}
            className={menu === "menu" ? "active" : ""}
          >
            Menu
          </li>
          <li
            onClick={() => setMenu("mobile-app")}
            className={menu === "mobile-app" ? "active" : ""}
          >
            Mobile-App
          </li>
          <li
            onClick={() => setMenu("contact-us")}
            className={menu === "contact-us" ? "active" : ""}
          >
            Contact us
          </li>
        </ul>

        {/* Desktop Right Icons */}
        <div className="hidden md:flex items-center gap-5">
          <img
            src={assets.search_icon}
            alt="search"
            className="cursor-pointer"
          />

          <div className="relative cursor-pointer">
            <img src={assets.basket_icon} alt="cart" />
            <span className="absolute -top-2 -right-2 w-2.5 h-2.5 bg-orange-600 rounded-full"></span>
          </div>

          <button className="border border-orange-600 py-2 px-6 rounded-full text-[#49557e] hover:bg-[#fff4f2] transition">
            Sign in
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-4 bg-white shadow-lg rounded-xl p-4 space-y-4">
          {["home", "menu", "mobile-app", "contact-us"].map((item) => (
            <p
              key={item}
              onClick={() => {
                setMenu(item);
                setOpen(false);
              }}
              className={`cursor-pointer text-[#49557e] ${
                menu === item ? "font-semibold text-orange-500" : ""
              }`}
            >
              {item.replace("-", " ").toUpperCase()}
            </p>
          ))}

          <div className="flex items-center gap-4 pt-3 border-t">
            <img src={assets.search_icon} alt="search" />
            <img src={assets.basket_icon} alt="cart" />
            <button className="ml-auto border border-orange-600 px-4 py-1 rounded-full">
              Sign in
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
