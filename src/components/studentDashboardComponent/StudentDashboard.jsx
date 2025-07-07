import { Bookk, Cap } from "@/assets/icon";
import CommonButton from "@/common/CommonButton";
import React from "react";

const StudentDashboard = () => {
  return (
    <div className="p-5">
      <div className="bg-gradient-to-r from-[#d3d5db66] to-[#ecddaf66] rounded-lg px-5 py-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="md:text-[20px] text-theme-primary">
              Quiz: Learn more that you want to to learn.
            </h2>
            <p className="text-gray mt-2">Answered:30\50</p>
          </div>
          <div>
            <CommonButton>Continue Quiz</CommonButton>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-col md:flex-row gap-4 w-full">
        <div className="flex flex-1 items-center gap-4 bg-[#FFF8F9] p-6 rounded-lg border">
          <div className="bg-[#FFEDF0] rounded p-4">
            <Bookk className="w-6 h-6 text-theme-primary" />
          </div>
          <div>
            <h2 className="text-[18px] text-gray-500 mb-1">Active Courses</h2>
            <p className="font-semibold text-xl">03</p>
          </div>
        </div>
        <div className="flex flex-1 items-center gap-4 bg-[#bff9d80f] p-5 rounded-lg border">
          <div className="bg-[#18C3571A] rounded p-4">
            <Cap className="w-6 h-6 text-theme-primary" />
          </div>
          <div>
            <h2 className="text-[18px] text-gray-500 mb-1">
              Completed Courses
            </h2>
            <p className="font-semibold text-xl">12</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
