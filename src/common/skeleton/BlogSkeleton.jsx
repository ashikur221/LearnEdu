import React from "react";

const BlogCardSkeleton = () => {
  return (
    <div className="shadow-md rounded-lg p-5 animate-pulse">
      {/* Image skeleton */}
      <div className="w-full h-48 bg-gray-300 rounded-md mb-4"></div>

      {/* Date skeleton */}
      <div className="h-4 bg-gray-300 rounded w-1/3 mb-3"></div>

      {/* Title skeleton */}
      <div className="h-6 bg-gray-300 rounded w-full mb-2"></div>
      <div className="h-6 bg-gray-300 rounded w-3/4 mb-3"></div>

      {/* Content skeleton */}
      <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-300 rounded w-2/3 mb-4"></div>

      {/* Button skeleton */}
      <div className="h-6 bg-gray-300 rounded w-1/4"></div>
    </div>
  );
};

export default BlogCardSkeleton;
