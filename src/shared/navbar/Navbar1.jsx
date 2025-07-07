import { ImageProvider } from "@/lib/ImageProvider";
import { MoveUpRight } from "lucide-react";
import React from "react";
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";

const Navbar1 = () => {
  return (
    <div className="w-full flex items-center justify-between bg-white py-4 px-6 sm:px-10">
      <img src={ImageProvider.nav1} alt="Left Logo" className="h-10 w-auto" />

      <div className="flex items-center justify-between gap-6 flex-grow px-10">
        <div className="cursor-pointer">
          <img
            src={ImageProvider.navlogo}
            alt="Center Logo"
            className="h-16 w-auto object-contain"
          />
        </div>

        <div className="w-[60%] mx-auto relative">
          <input
            type="text"
            placeholder="Search here"
            className="w-full border border-gray-300 rounded-full px-4 py-2 md:py-3 pl-5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-theme-primary"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-theme-primary hover:bg-theme-secondary text-white p-2 rounded-full transition">
            <FiSearch size={18} />
          </button>
        </div>

        <div className="flex gap-6 w-fit">
          <Link
            to="/signin"
            className="flex items-center  gap-3  px-4 text-sm font-medium text-theme-primary border border-theme-primary rounded-full hover:bg-theme-secondary hover:text-white hover:border-theme-secondary transition cursor-pointer"
          >
            Sign In <MoveUpRight size={18} />
          </Link>
          <Link
            to="/signup"
            className="flex items-center  gap-3 px-4 py-2 md:py-3 text-sm font-medium text-white bg-theme-primary rounded-full hover:bg-theme-secondary transition cursor-pointer"
          >
            Sign Up <MoveUpRight size={18} />
          </Link>
        </div>
      </div>
      <img src={ImageProvider.nav2} alt="Right Logo" className="h-10 w-auto" />
    </div>
  );
};

export default Navbar1;
