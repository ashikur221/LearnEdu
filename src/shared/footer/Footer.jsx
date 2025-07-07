import {
  Call,
  Facebook,
  Instagram,
  Linkedin,
  Linkedin1,
  Location,
  Mail,
  Twitter,
  Youtube,
} from "@/assets/icon";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div
      className="section-padding-x py-8 md:pt-16 bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${ImageProvider.footer})` }}
    >
      <div className="flex flex-col md:flex-row justify-between gap-12">
        <div className="w-full md:w-[40%] border-r border-dashed border-[#D2A12366]">
          <h2 className="text-2xl font-semibold md:text-[40px] leading-12 text-white">
            <span className="text-theme-secondary"> Let’s</span> Work <br />{" "}
            Together
          </h2>
          <p className="my-5 text-white font-light w-full md:w-[90%]">
            Join us on your learning journey from the comfort of your home. Our
            online classes are designed to be interactive, flexible, and
            student-friendly. Whether you're starting fresh or levelling up your
            skills, we’re here to support you every step of the way. Let’s grow
            together one lesson at a time.
          </p>
          <div className="flex gap-4 mt-4">
            <div className="p-2 rounded-full border border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition cursor-pointer">
              <Facebook className="w-6 h-6" />
            </div>
            <div className="p-2 rounded-full border border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition cursor-pointer">
              <Instagram className="w-6 h-6" />
            </div>

            <div className="p-2 rounded-full border border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition cursor-pointer">
              <Twitter className="w-6 h-6" />
            </div>

            <div className="p-2 rounded-full border border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition cursor-pointer">
              <Youtube className="w-6 h-6" />
            </div>

            <div className="p-2 rounded-full border border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition cursor-pointer">
              <Linkedin className="w-6 h-6" />
            </div>
            <div className="p-2 rounded-full border border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition cursor-pointer">
              <Linkedin1 className="w-6 h-6" />
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-8 w-full md:w-[60%]">
          <div>
            <h2 className="text-2xl md:text-[32px] font-semibold text-white">
              Quick Link
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-[#FFFFFFCC] text-base">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about-us" },
                { label: "Course", path: "/course" },
                { label: "Blog", path: "/blogs" },
                { label: "Contact Us", path: "/contact-us" },
              ].map((item, idx) => (
                <li
                  key={idx}
                  className="transition duration-200 ease-in-out hover:underline hover:translate-x-1 cursor-pointer"
                >
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-l pl-12 border-dashed border-[#D2A12366]">
            <h2 className="text-2xl md:text-[32px] font-semibold text-white">
              Contact Us
            </h2>
            <div className="flex gap-4 mt-4">
              <div className="p-4 rounded-full aspect-square border border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition cursor-pointer">
                <Call className="w-6 h-6 hover:scale-110 transform transition-all duration-200 ease-in-out" />
              </div>
              <div className="flex flex-col gap-2 text-[17px]">
                <p className="text-[#FFFFFFCC]">+12124610547</p>
                <p className="text-[#FFFFFFCC]">+12124610547</p>
              </div>
            </div>
            <div className="flex gap-4 mt-4">
              <div className="p-4 rounded-full aspect-square border border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition cursor-pointer">
                <Mail className="w-6 h-6 hover:scale-110 transform transition-all duration-200 ease-in-out" />
              </div>
              <div className="flex flex-col gap-2 text-[17px]">
                <p className="text-[#FFFFFFCC]">admissions@omnedu.com</p>
                <p className="text-[#FFFFFFCC]">office@omnedu.com</p>
              </div>
            </div>
            <div className="flex gap-4 mt-4">
              <div className="p-4 rounded-full aspect-square border border-theme-secondary text-theme-secondary hover:bg-theme-secondary hover:text-white transition cursor-pointer">
                <Location className="w-6 h-6 hover:scale-110 transform transition-all duration-200 ease-in-out" />
              </div>
              <div className="flex flex-col gap-2 text-[17px]">
                <p className="text-[#FFFFFFCC]">
                  131 Continental Dr Suite 305 <br /> Newark, DE, 19713 US
                </p>
              </div>
            </div>
          </div>

          <div className="border-l pl-12 border-dashed border-[#D2A12366]">
            <h2 className="text-2xl md:text-[32px] font-semibold text-white">
              Legal
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-[#FFFFFFCC] text-base">
              {["Pirvacy & Policy", "Terms of Condition"].map((item, idx) => (
                <li
                  key={idx}
                  className="transition duration-200 ease-in-out hover:underline hover:translate-x-1 cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <hr className="my-8 border-t border-dashed border-[#D2A12366]" />
      <p className="text-center text-[#FFFFFFCC]">
        2025 Copyright © Omnedu. All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;
