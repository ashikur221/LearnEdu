import CommonButton from "@/common/CommonButton";
import { ImageProvider } from "@/lib/ImageProvider";
import { RotateCw } from "lucide-react";
import React from "react";

const FlashCardExamResult = () => {
  return (
    <div className="bg-gray-100 my-4 rounded-lg w-full lg:w-[80%] mx-auto">
      <div className="p-8 flex flex-col items-center bg-theme-primary rounded-t-lg text-white">
        <img
          className="w-24  lg:w-auto"
          src={ImageProvider.reward}
          alt="image"
        />
        <h2 className="text-2xl md:text-3xl font-semibold my-2">
          Sessions Summary
        </h2>
        <p className="font-medium">Here’s how you did </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 my-4 p-4 lg:p-6">
        <div className="border border-[#4B5563] rounded-lg p-5 flex flex-col items-center bg-[#4B55631A]">
          <img src={ImageProvider.total} alt="image" />
          <h2 className="text-2xl font-semibold mt-2">50</h2>
          <p className="text-lg font-medium">Total Questions</p>
        </div>
        <div className="border border-[#00C566] rounded-lg p-5 flex flex-col items-center bg-[#00C5661A]">
          <img src={ImageProvider.right} alt="image" />
          <h2 className="text-2xl font-semibold mt-2">60</h2>
          <p className="text-lg font-medium">Right</p>
        </div>
        <div className="border border-[#E53935] rounded-lg p-6 flex flex-col items-center bg-[#F8AF241A]">
          <img src={ImageProvider.wrong} alt="image" />
          <h2 className="text-2xl font-semibold mt-2">30</h2>
          <p className="text-lg font-medium">Wrong</p>
        </div>
        <div className="border border-[#9333EA] rounded-lg p-6 flex flex-col items-center bg-[#9333EA1A]">
          <img src={ImageProvider.time} alt="image" />
          <h2 className="text-2xl font-semibold mt-2">10:00 Min</h2>
          <p className="text-lg font-medium">Time Taken</p>
        </div>
      </div>
      <div className="bg-[#EAEAEC] rounded-lg m-5 p-6 flex flex-col items-center">
        <h2 className="text-2xl font-semibold">Accuracy Rate</h2>
        <p className="text-lg md:text-4xl lg:text-5xl font-bold my-2">80%</p>
        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden my-2">
          <div
            className="h-2.5 rounded-full bg-custom-primary transition-all duration-500"
            style={{ width: `${70}%` }}
          ></div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between items-center gap-3 sm:gap-4 p-4">
        <CommonButton
          path={`/student-dashboard/flash-card`}
          className="flex items-center gap-1 w-full justify-center text-white !text-[15px]"
        >
          <RotateCw size={18} />
          Back To Progress
        </CommonButton>
      </div>
    </div>
  );
};

export default FlashCardExamResult;
