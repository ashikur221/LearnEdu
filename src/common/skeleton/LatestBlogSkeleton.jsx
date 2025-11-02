import React from "react";

const LatestBlogSkeleton = () => {
  return (
    <div className="section-padding-x py-6 lg:py-12 flex flex-col lg:flex-row gap-12 w-full animate-pulse">
      {/* Left Section Skeleton */}
      <div className="w-full lg:w-[50%]">
        {/* Title Skeleton */}
        <div className="h-12 bg-gray-300 rounded w-3/4 mb-4"></div>
        <div className="h-8 bg-gray-300 rounded w-full mb-2"></div>
        <div className="h-8 bg-gray-300 rounded w-4/5 mb-4"></div>

        {/* Description Skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gray-300 rounded w-full"></div>
          <div className="h-4 bg-gray-300 rounded w-full"></div>
          <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        </div>

        {/* Button Skeleton */}
        <div className="h-12 bg-gray-300 rounded w-1/3 mb-8"></div>

        {/* Static Image Skeleton */}
        <div className="w-full h-64 bg-gray-300 rounded-lg"></div>
      </div>

      {/* Right Section Skeleton */}
      <div className="w-full lg:w-[50%] space-y-6">
        {[...Array(2)].map((_, index) => (
          <div
            key={index}
            className="flex flex-col xl:flex-row border border-[#D2A12366] gap-6 items-center bg-gray-200 rounded-lg p-6"
          >
            {/* Image Section Skeleton */}
            <div className="w-full xl:w-[40%]">
              <div className="w-full h-64 bg-gray-300 rounded-lg"></div>
            </div>

            {/* Text Section Skeleton */}
            <div className="w-full xl:w-[60%] space-y-3">
              <div className="h-4 bg-gray-300 rounded w-32"></div>
              <div className="h-8 bg-gray-300 rounded w-full"></div>
              <div className="h-6 bg-gray-300 rounded w-3/4"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-300 rounded w-full"></div>
                <div className="h-4 bg-gray-300 rounded w-4/5"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
              <div className="h-12 bg-gray-300 rounded w-32 mt-4"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LatestBlogSkeleton;
