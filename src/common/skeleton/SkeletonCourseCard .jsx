// SkeletonCourseCard.jsx
import React from "react";

const SkeletonCourseCard = () => {
  return (
    <div className="section-padding-x lg:py-12">
      {/* Title Skeleton */}
      <div className="relative text-center mb-12">
        <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mx-auto w-3/4 md:w-1/2"></div>
        <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mx-auto w-2/3 md:w-2/5 mt-2"></div>
      </div>

      {/* Course Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="border-2 rounded-lg p-5 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] animate-pulse"
          >
            {/* Image Skeleton */}
            <div className="w-full h-[250px] bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>

            {/* Instructor Skeleton */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
              </div>
            </div>

            {/* Title Skeleton */}
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-full mb-1"></div>
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>

            {/* Duration & Lessons Skeleton */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
              </div>
            </div>

            {/* Price & Rating Skeleton */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-12"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-10"></div>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-8"></div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, starIndex) => (
                    <div
                      key={starIndex}
                      className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button Skeleton */}
      <div className="flex items-center justify-end mt-6">
        <div className="px-6 py-3.5 bg-gray-200 dark:bg-gray-700 rounded-full w-24 animate-pulse"></div>
      </div>
    </div>
  );
};

export default SkeletonCourseCard;
