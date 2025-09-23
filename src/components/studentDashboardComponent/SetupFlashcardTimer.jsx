import CommonButton from "@/common/CommonButton";
import { ChevronLeft } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SetupFlashcardTimer = () => {
  const [value, setValue] = useState(20);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const times = [
    { value: 5, label: "Minutes" },
    { value: 10, label: "Minutes" },
    { value: 15, label: "Minutes" },
    { value: 20, label: "Minutes" },
    { value: 30, label: "Minutes" },
    { value: "01", label: "Hour" },
  ];
  return (
    <div className="p-5 w-full">
      <div
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 cursor-pointer"
      >
        <ChevronLeft size={20} />
        <p className="text-lg font-medium">Back</p>
      </div>
      <h1 className="text-2xl font-semibold my-4">
        Set Up Your Flashcard Session
      </h1>
      <p className="my-2 text-lg">Choose your preferences before starting</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {times.map((item, index) => (
          <div
            key={index}
            onClick={() => setSelected(index)}
            className={`border border-[#4B5563] rounded-lg p-2 flex flex-col items-center my-2 cursor-pointer hover:shadow-lg 
            ${
              selected === index
                ? "bg-[#4B5563] text-white"
                : "bg-[#4B55631A] text-black"
            }`}
          >
            <h2 className="text-2xl font-semibold">{item.value}</h2>
            <p className="text-lg font-medium">{item.label}</p>
          </div>
        ))}
      </div>
      <div className="my-2 flex flex-col md:flex-row md:items-center gap-x-2 lg:gap-5">
        <button className="bg-[#4B55631A] text-black text-center rounded-lg py-3 px-16 my-4 border border-[#4B5563]">
          Custom
        </button>
        <input
          type="number"
          placeholder="Enter custom time"
          className="w-full py-3 px-4 border border-[#4B5563] rounded-lg"
        />
      </div>
      {/* Progress */}
      <div>
        <h2 className="text-xl lg:text-2xl font-semibold my-4">
          Number of Questions
        </h2>

        {/* Slider Progress */}
        <div className="relative w-full">
          <input
            type="range"
            min="1"
            max="150"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full h-2.5 appearance-none bg-gray-200 rounded-full cursor-pointer"
            style={{
              background: `linear-gradient(to right, #1F2934 ${
                value / 1.5
              }%, #e5e7eb ${value / 1.5}%)`,
            }}
          />
        </div>

        {/* Labels */}
        <div className="flex items-center justify-between my-2 text-black">
          <p className="font-semibold text-gray-600">01</p>
          <p className="font-semibold text-gray-800">{value}</p>
          <p className="font-semibold text-gray-800">150</p>
        </div>
      </div>

      <div className="w-full mt-6">
        <CommonButton
          path={"/student-dashboard/flash-card/flash-card-exam"}
          className="w-full"
        >
          Start Session
        </CommonButton>
      </div>
    </div>
  );
};

export default SetupFlashcardTimer;
