// SkeletonAccordian.jsx
import React from "react";

const SkeletonAccordian = () => {
  return (
    <div className="relative section-padding-x py-8 md:py-12 flex flex-col-reverse lg:flex-row items-center gap-12">
      {/* Image Skeleton */}
      <div className="w-full lg:w-[50%]">
        <div className="w-full h-[300px] md:h-[400px] bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"></div>
      </div>

      {/* Content Skeleton */}
      <div className="w-full lg:w-[50%]">
        {/* Title Skeleton */}
        <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse mb-4 w-3/4"></div>

        {/* Description Skeleton */}
        <div className="space-y-2 mb-6">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-full"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-5/6"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-4/6"></div>
        </div>

        {/* Accordion Items Skeleton */}
        <div className="flex gap-3 flex-col w-full mt-6">
          {[...Array(5)].map((_, index) => (
            <article
              key={index}
              className="border-dashed border-b-[1px] border-border dark:border-slate-700 py-3"
            >
              {/* Question Skeleton */}
              <div className="flex gap-2 items-center justify-between w-full">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4"></div>
                <div className="h-5 w-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              </div>

              {/* Answer Skeleton (only show for first item to mimic open state) */}
              {index === 0 && (
                <div className="mt-4 space-y-2">
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-full"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-11/12"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-10/12"></div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkeletonAccordian;
