import React, { useEffect, useState } from "react";
import { IoChevronDown } from "react-icons/io5";

const genderOptions = ["Man", "Woman", "Other"];

const CustomGenderSelect = ({ register, setValue }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Select Gender");

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".gender-dropdown")) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    setSelected(option);
    setValue("gender", option);
    setIsOpen(false);
  };

  return (
    <div className="w-full relative">
      <label className="block mb-1 font-medium">Gender</label>

      <div
        className="gender-dropdown bg-white border border-gray-300 text-gray rounded-md px-3 py-2 flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selected}</span>
        <IoChevronDown
          className={`text-lg transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>

      <div
        className={`absolute left-0 right-0 mt-1 bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-xl transition-all duration-300 ease-in-out ${
          isOpen ? "scale-100 opacity-100 z-10" : "scale-95 opacity-0 z-[-1]"
        }`}
      >
        {genderOptions.map((option, idx) => (
          <p
            key={idx}
            className="px-4 py-2 hover:bg-[#ececec] dark:hover:bg-slate-900/40 cursor-pointer transition-all"
            onClick={() => handleSelect(option)}
          >
            {option}
          </p>
        ))}
      </div>

      <input type="hidden" value={selected} {...register("gender")} />
    </div>
  );
};

export default CustomGenderSelect;
