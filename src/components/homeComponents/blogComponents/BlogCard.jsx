import { ImageUrl } from "@/utils/data";
import { ArrowRight } from "lucide-react";
import React from "react";

const BlogCard = ({ blogData }) => {
  console.log('blog data', blogData);
  return (
    <div>
      <div
        key={blogData?.id}
        className="shadow-md rounded-lg p-5 hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
      >
        <div className="overflow-hidden">
          <img
            className="w-full hover:scale-105 transition duration-500 ease-in-out"
            src={ImageUrl + blogData?.image}
            alt={blogData?.title || "blog image"}
          />
        </div>

        <div className="flex flex-col mt-2 gap-1 xmd:gap-3">
          <p className="text-gray text-sm xmd:text-lg">
            {new Date(blogData?.created_at).toDateString()}
          </p>
          <p className="md:text-2xl font-merriweather font-semibold">
            {blogData?.title}
          </p>
          <p className="text-gray text-sm xmd:text-lg line-clamp-3">
            {blogData?.short_description}
          </p>
        </div>

        <button className="flex items-center gap-2 text-gray-800 font-medium hover:scale-105 transition duration-500 ease-in-out text-sm xmd:text-lg py-2 rounded-md">
          Learn More <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default BlogCard;
