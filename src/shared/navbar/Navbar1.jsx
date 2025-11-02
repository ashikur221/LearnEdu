import { useAuth } from "@/hooks/useAuth";
import { ImageProvider } from "@/lib/ImageProvider";
import { MoveUpRight } from "lucide-react";
import React from "react";
import { FiSearch } from "react-icons/fi";
import { Link } from "react-router-dom";

const Navbar1 = () => {
  const { user } = useAuth();

  const roleRoutes = {
    user: "/student-dashboard",
    Learner: "/student-dashboard",
    Instructor: "/instructor-dashboard",
    Institution: "/institution-dashboard",
    Freelancer: "/freelancer-dashboard",
  };
  return (
    <div className="w-full hidden md:flex items-center justify-between bg-white py-4 px-4 lg:px-10">
      <img
        src={ImageProvider.nav1}
        alt="Left Logo"
        className="h-6 xl:h-10 w-auto hidden md:block"
      />
      <div className="hidden md:flex items-center justify-between gap-3 lg:gap-6 flex-grow px-4 lg:px-6 xl:px-10">
        <div className="cursor-pointer">
          <Link to={"/"}>
            <img
              src={ImageProvider.navlogo}
              alt="Center Logo"
              className="h-10 xl:h-16 w-auto object-contain"
            />
          </Link>
        </div>
        <div className="w-[38%] lg:w-[40%] xl:w-[60%] mx-auto relative">
          <input
            type="text"
            placeholder="Search here"
            className="w-full border border-gray-300 rounded-full px-4 py-2 md:py-3 pl-5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-theme-primary"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-theme-primary hover:bg-theme-secondary text-white p-2 rounded-full transition">
            <FiSearch size={18} />
          </button>
        </div>
        {user ? (
          <>
            {" "}
            <div className="flex gap-4 w-fit">
              <Link
                to={roleRoutes[user?.role] || "/"}
                className="flex items-center gap-2 px-4 lg:px-6 py-2 md:py-3 text-[13px] xl:text-sm font-medium text-white bg-theme-primary rounded-full hover:bg-theme-secondary transition cursor-pointer"
              >
                Dashboard
                <MoveUpRight size={18} />
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="flex gap-4 w-fit">
              <Link
                to="/signin"
                className="flex items-center gap-2 px-4 text-[13px] xl:text-sm font-medium text-theme-primary border border-theme-primary rounded-full hover:bg-theme-secondary hover:text-white hover:border-theme-secondary transition cursor-pointer"
              >
                Sign In <MoveUpRight size={18} />
              </Link>
              <Link
                to="/select-role"
                className="flex items-center gap-2 px-4 py-2 md:py-3 text-[13px] xl:text-sm font-medium text-white bg-theme-primary rounded-full hover:bg-theme-secondary transition cursor-pointer"
              >
                Sign Up <MoveUpRight size={18} />
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Right Logo - always visible */}
      <img
        src={ImageProvider.nav2}
        alt="Right Logo"
        className="h-6 xl :h-10 w-auto hidden md:block"
      />
    </div>
  );
};

export default Navbar1;
