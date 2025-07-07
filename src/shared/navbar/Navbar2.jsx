import { Popover } from "antd";
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import SubLinkSection from "./SubLinkSection";
import { IoMdArrowDropdown } from "react-icons/io";
import { Language, Love, Man } from "@/assets/icon";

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
      path: "/service",
      // sublinks: [
      //   {
      //     id: 1,
      //     name: "Fashion",
      //     path: "/auction-list",
      //   },
      //   {
      //     id: 2,
      //     name: "Video Games",
      //     path: "/auction-list",
      //   },
      // ],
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

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [openPopover, setOpenPopover] = useState(null);
  const location = useLocation();

  const isAuctionActive = navItems
    .find((item) => item.name === "Auction")
    ?.sublinks.some((link) => location.pathname.startsWith(link.path));

  return (
    <>
      <div
        className={`transition-transform duration-300 ease-in-out bg-theme-primary py-3 z-[999] w-full ${
          scrolled
            ? "sticky top-0 left-0 shadow-md transition-all ease-in-out duration-200"
            : ""
        }`}
      >
        <div className="section-padding-x">
          <div className="hidden md:flex justify-between items-center gap-4">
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
                          : "border-transparent text-[#faf5f5] group-hover:border-theme-secondary group-hover:text-theme-secondary"
                      } transition duration-200`}
                    >
                      <span>{item.name}</span>
                      <span
                        className={`transform transition-transform duration-300 ${
                          openPopover === index
                            ? "rotate-180"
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
                      `lg:text-[17px] px-1 border-b-2 ${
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

            <div className="lg:flex items-center gap-4">
              <div className="group border p-2 rounded-full border-theme-secondary hover:bg-theme-secondary transition-colors duration-300 cursor-pointer">
                <Love className="w-6 h-6 text-theme-secondary group-hover:text-white" />
              </div>

              <Link
                to={"/student-dashboard"}
                className="group border p-2 rounded-full border-theme-secondary hover:bg-theme-secondary transition-colors duration-300 cursor-pointer"
              >
                <Man className="w-6 h-6 text-theme-secondary group-hover:text-white" />
              </Link>

              <div className="group border p-2 rounded-full border-theme-secondary hover:bg-theme-secondary transition-colors duration-300 cursor-pointer">
                <Language className="w-6 h-6 text-theme-secondary group-hover:text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar2;
