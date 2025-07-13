import Title from "@/common/Title";
import React, { useEffect, useState } from "react";
import { set } from "react-hook-form";
import { IoChevronDown } from "react-icons/io5";
import { Link } from "react-router-dom";

const InstitutionAddCourse = () => {
  const [thumbnail, setThumbnail] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [isActive1, setIsActive1] = useState(false);
  const [content, setContent] = useState("Select Option");
  const [teacher, setTeacher] = useState("Select Teacher");

  const options = [
    "Web Development",
    "App Development",
    "UI/UX Design",
    "Digital Marketing",
  ];
  const teachers = [
    "Zakir Hossain",
    "Alvi Rahman",
    "Sadik Ahmed",
    "Rakib Hasan",
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      let target = event.target;

      if (!target.closest(".dropdown")) {
        setIsActive(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="p-5">
      <Title
        level="title48"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Add New Course
      </Title>
      <div className="w-full space-y-4 my-4">
        {/* teacher Dropdown */}
        <div className="w-full">
          <label className="block text-theme-primary font-semibold mb-2">
            Select Teacher
          </label>
          <div className="relative dropdown w-full">
            <button
              className="bg-[#fff] dark:bg-transparent dark:border-slate-600 dark:text-[#abc2d3] border border-[#d1d1d1] rounded-xl w-full justify-between px-4 py-3 flex items-center gap-8 cursor-pointer"
              onClick={() => setIsActive1(!isActive1)}
            >
              {teacher}
              <IoChevronDown
                className={`${
                  isActive1 ? "rotate-180" : "rotate-0"
                } transition-all duration-300 text-[1.2rem]`}
              />
            </button>
            <div
              className={`${
                isActive1
                  ? "z-[1] opacity-100 scale-100"
                  : "z-[-1] opacity-0 scale-95"
              } w-full absolute top-14 left-0 right-0 z-40 dark:bg-slate-800 bg-[#fff] rounded-xl flex flex-col overflow-hidden transition-all duration-300 ease-in-out`}
              style={{
                boxShadow: "0 15px 60px -15px rgba(0, 0, 0, 0.3)",
              }}
            >
              {teachers?.map((option, index) => (
                <p
                  className="py-2 px-4 dark:hover:bg-slate-900/40 hover:bg-[#ececec] transition-all duration-200 cursor-pointer"
                  key={index}
                  onClick={(e) => {
                    setTeacher(e.target.textContent);
                    setIsActive1(false);
                  }}
                >
                  {option}
                </p>
              ))}
            </div>
          </div>
        </div>
        {/* Course Name */}
        <div>
          <label className="block text-theme-primary  font-semibold mb-2">
            Tittle
          </label>
          <input
            type="text"
            placeholder="Enter your text"
            className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Description
          </label>
          <textarea
            rows="5"
            placeholder="Write your description..."
            className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary resize-none"
          ></textarea>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Category Dropdown */}
          <div className="w-full">
            <label className="block text-theme-primary font-semibold mb-2">
              Select Your Category
            </label>
            <div className="relative dropdown w-full">
              <button
                className="bg-[#fff] dark:bg-transparent dark:border-slate-600 dark:text-[#abc2d3] border border-[#d1d1d1] rounded-xl w-full justify-between px-4 py-3 flex items-center gap-8 cursor-pointer"
                onClick={() => setIsActive(!isActive)}
              >
                {content}
                <IoChevronDown
                  className={`${
                    isActive ? "rotate-180" : "rotate-0"
                  } transition-all duration-300 text-[1.2rem]`}
                />
              </button>
              <div
                className={`${
                  isActive
                    ? "z-[1] opacity-100 scale-100"
                    : "z-[-1] opacity-0 scale-95"
                } w-full absolute top-14 left-0 right-0 z-40 dark:bg-slate-800 bg-[#fff] rounded-xl flex flex-col overflow-hidden transition-all duration-300 ease-in-out`}
                style={{
                  boxShadow: "0 15px 60px -15px rgba(0, 0, 0, 0.3)",
                }}
              >
                {options?.map((option, index) => (
                  <p
                    className="py-2 px-4 dark:hover:bg-slate-900/40 hover:bg-[#ececec] transition-all duration-200 cursor-pointer"
                    key={index}
                    onClick={(e) => {
                      setContent(e.target.textContent);
                      setIsActive(false);
                    }}
                  >
                    {option}
                  </p>
                ))}
              </div>
            </div>
          </div>
          {/* price */}
          <div>
            <label className="block text-theme-primary  font-semibold mb-2">
              Inter Your Price
            </label>
            <input
              type="text"
              placeholder="Enter your text"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>
          {/* offer */}
          <div>
            <label className="block text-theme-primary  font-semibold mb-2">
              Offer
            </label>
            <input
              type="text"
              placeholder="Enter your text"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>
          {/* last amount */}
          <div>
            <label className="block text-theme-primary  font-semibold mb-2">
              Last amount
            </label>
            <input
              type="text"
              placeholder="Enter your text"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>

          {/* Thumbnail Upload */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              Upload Thumbnail
            </label>
            <div className="flex items-center gap-4">
              <input
                type="file"
                id="thumbnail"
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const imageUrl = URL.createObjectURL(file);
                    setThumbnail(imageUrl);
                  }
                }}
              />
              <label
                htmlFor="thumbnail"
                className="cursor-pointer inline-block px-6 py-2 bg-theme-secondary hover:bg-theme-primary text-white rounded-xl shadow-md hover:bg-opacity-90 transition"
              >
                Upload Image
              </label>

              {thumbnail ? (
                <img
                  src={thumbnail}
                  alt="Thumbnail Preview"
                  className="w-[120px] h-[80px] object-cover rounded-lg border"
                />
              ) : (
                <p className="text-gray-500 text-sm">Max 2MB | JPG or PNG</p>
              )}
            </div>
          </div>
        </div>

        {/* Next Button */}
        <Link to={"/institution-dashboard/add-chapter"}>
          <button className="w-full bg-theme-secondary text-white hover:bg-theme-primary py-2.5 mt-2 rounded-xl text-lg font-medium hover:bg-opacity-90 transition cursor-pointer">
            Next
          </button>
        </Link>
      </div>
    </div>
  );
};

export default InstitutionAddCourse;
