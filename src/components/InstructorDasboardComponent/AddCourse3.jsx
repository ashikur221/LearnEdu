import Title from "@/common/Title";
import React from "react";
import { Link } from "react-router-dom";

const AddCourse3 = () => {
  return (
    <div className="p-5">
      <Title
        level="title48"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Chapter
      </Title>
      <div className="w-full space-y-4 my-4">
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

        {/* Next Button */}
        <Link to={"/instructor-dashboard"}>
          <button className="w-full bg-theme-secondary text-white hover:bg-theme-primary py-2.5 mt-2 rounded-xl text-lg font-medium hover:bg-opacity-90 transition cursor-pointer">
            Next
          </button>
        </Link>
      </div>
    </div>
  );
};

export default AddCourse3;
