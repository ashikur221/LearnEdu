import { Popover } from "antd";
import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import SubLinkSection from "./SubLinkSection";
import { IoMdArrowDropdown } from "react-icons/io";
import { Language, Love, Man } from "@/assets/icon";
import { ImageProvider } from "@/lib/ImageProvider";
import { FiMenu, FiX } from "react-icons/fi";
import { MoveUpRight, Shield } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import LanguageDropdown from "@/common/LanguageDropdown";

const Navbar2 = () => {
  const navItems = [
    {
      id: 1,
      name: "Home",
      path: "/",
    },
    {
      id: 2,
      name: "About Us",
      path: "/about-us",
    },
    {
      id: 3,
      name: "Course",
      path: "/course",
    },
    {
      id: 4,
      name: "Service",
      sublinks: [
        { id: 1, name: "Freelancer", path: "/service" },
        { id: 2, name: "Institution", path: "/institution" },
        { id: 2, name: "Instructor", path: "/instructor" },
      ],
    },
    {
      id: 5,
      name: "Blog",
      path: "/blogs",
    },

    {
      id: 6,
      name: "Contact",
      path: "/contact-us",
    },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const { handleLogout } = useAuth();
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  const [openPopover, setOpenPopover] = useState(null);
  const location = useLocation();

  const isAuctionActive = navItems
    .find((item) => item.name === "Auction")
    ?.sublinks.some((link) => location.pathname.startsWith(link.path));

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };
  // navigate link
  const { user } = useAuth();

  const roleRoutes = {
    user: "/student-dashboard/profile",
    Learner: "/student-dashboard/profile",
    Instructor: "/instructor-dashboard/profile",
    Institution: "/institution-dashboard/profile",
    Freelancer: "/freelancer-dashboard/profile",
  };

  return (
    <>
      {/* Desktop Navbar */}
      <div
        className={`hidden md:block transition-transform duration-300 ease-in-out bg-theme-primary py-3 z-[999] w-full ${
          scrolled
            ? "sticky top-0 left-0 shadow-md transition-all ease-in-out duration-200"
            : ""
        }`}
      >
        <div className="section-padding-x">
          <div className="hidden md:flex justify-between items-center gap-4">
            {/* Left: Navigation */}
            <nav className="flex items-center xl:gap-8 gap-4 whitespace-nowrap">
              {navItems.map((item, index) => {
                const isActive =
                  item.name === "Auction"
                    ? isAuctionActive
                    : location.pathname === item.path;

                return item?.sublinks ? (
                  <Popover
                    key={index}
                    content={<SubLinkSection items={item.sublinks} />}
                    trigger="hover"
                    placement="bottom"
                    open={openPopover === index}
                    onOpenChange={(visible) =>
                      setOpenPopover(visible ? index : null)
                    }
                    overlayClassName="z-[9999]"
                  >
                    <div
                      className={`cursor-pointer font-normal flex items-center gap-1 relative group px-1 border-b-2 ${
                        isActive
                          ? "border-theme-primary text-theme-secondary"
                          : "border-transparent text-[#faf5f5] group-hover:border-theme-secondary   hover:text-theme-secondary"
                      } transition duration-200`}
                    >
                      <span>{item.name}</span>
                      <span
                        className={`transform transition-transform duration-300 ${
                          openPopover === index
                            ? "rotate-180 text-theme-secondary"
                            : "group-hover:rotate-180"
                        }`}
                      >
                        <IoMdArrowDropdown color="#fcf6f6" size={20} />
                      </span>
                    </div>
                  </Popover>
                ) : (
                  <NavLink
                    key={index}
                    to={item.path}
                    className={({ isActive }) =>
                      `text-[15px] xl:text-[17px] px-1 border-b-2 ${
                        isActive
                          ? "border-theme-secondary text-theme-secondary"
                          : "border-transparent text-[#fcf6f6] hover:border-theme-secondary hover:text-theme-secondary"
                      } transition duration-200`
                    }
                  >
                    {item.name}
                  </NavLink>
                );
              })}
            </nav>

            {/* Right: Icons */}
            <div className="flex items-center gap-4">
              <div
                ref={buttonRef}
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="relative group border p-2 rounded-full border-theme-secondary hover:bg-theme-secondary transition-colors duration-300 cursor-pointer"
              >
                <Man className="w-6 h-6 text-theme-secondary group-hover:text-white" />
                <div
                  ref={dropdownRef}
                  className={`absolute right-0 mt-4 w-42 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 py-2 z-50 transition-all duration-200 ease-in-out ${
                    dropdownOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  <Link
                    to={roleRoutes[user?.role] || "/"}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/signin"
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    Logout
                  </Link>
                </div>
              </div>
              <div className="relative">
                {/* ICON THAT OPENS DROPDOWN */}
                <div
                  className="group border p-2 rounded-full border-theme-secondary hover:bg-theme-secondary transition-colors duration-300 cursor-pointer"
                  onClick={() => setIsLangOpen(!isLangOpen)}
                >
                  <Language className="w-6 h-6 text-theme-secondary group-hover:text-white" />
                </div>

                <LanguageDropdown
                  isOpen={isLangOpen}
                  setIsOpen={setIsLangOpen}
                />
              </div>
              <Link
                to={"/certificate-verification"}
                className="group border p-2 rounded-full border-theme-secondary hover:bg-theme-secondary transition-colors duration-300 cursor-pointer"
              >
                <Shield className="w-6 h-6 text-theme-secondary group-hover:text-white" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="flex md:hidden justify-between items-center w-full px-5 py-3 bg-theme-primary sticky top-0 z-[999]">
        <a href="/">
          <img
            src={ImageProvider.omendo}
            alt="Nav Logo"
            className="h-14 sm:h-16 object-contain bg-white rounded-full"
          />
        </a>
        <button
          className="focus:outline-none"
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <FiX className={`w-6 h-6 text-white transition`} />
          ) : (
            <FiMenu className={`w-6 h-6 text-white transition`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed z-[300] top-6 left-0 w-[300px] h-full bg-theme-primary/95 backdrop-blur-sm pt-10 px-5 transform transition-all duration-300 ease-in-out overflow-y-auto text-white mt-8 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden`}
      >
        <ul className="flex flex-col space-y-2 mt-2">
          {navItems.map((link, index) => (
            <li
              key={index}
              className="text-lg font-semibold transition-colors duration-300"
            >
              {link?.sublinks ? (
                <div className="group">
                  <div className="flex justify-between items-center py-2 cursor-pointer text-[15px] sm:text-[17px]">
                    <span>{link.name}</span>
                  </div>
                  <ul className="pl-4 mt-1 space-y-1">
                    {link.sublinks.map((sublink) => (
                      <li key={sublink.id}>
                        <Link
                          to={sublink.path}
                          className="block text-sm text-white hover:text-theme-secondary py-1"
                          onClick={closeMobileMenu}
                        >
                          {sublink.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Link
                  to={link.path}
                  className="block py-2 text-[15px] sm:text-[17px] hover:text-theme-secondary"
                  onClick={closeMobileMenu}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <Link onClick={closeMobileMenu} to={"/certificate-verification"}>
          <h1 className="xl:border py-2 xl:px-3 rounded-full text-white xl:border-theme-secondary hover:text-theme-secondary transition-colors duration-300 cursor-pointer">
            Certificate Verification
          </h1>
        </Link>
        <div className="flex gap-3 w-fit mt-2">
          <Link
            to="/signin"
            className="flex items-center gap-2 px-4 text-[13px] xl:text-sm font-medium text-theme-primary bg-white rounded-full  transition cursor-pointer"
          >
            Sign In <MoveUpRight size={18} />
          </Link>
          <Link
            to="/signup"
            className="flex items-center gap-2 px-4 py-2 md:py-3 text-[13px] xl:text-sm font-medium border text-white bg-theme-primary rounded-full hover:bg-theme-secondary transition cursor-pointer"
          >
            Sign Up <MoveUpRight size={18} />
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar2;
