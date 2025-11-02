/* eslint-disable no-unused-vars */
import { slideInBottom, slideInLeft, slideInTop } from "@/animation/Animation";
import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { ImageProvider } from "@/lib/ImageProvider";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";
import { CommonPageWrapper } from "../commonComponents/CommonPageWrapper";
import LatestBlogSkeleton from "@/common/skeleton/LatestBlogSkeleton";

const LatestBlog = () => {
  const axiosPublic = useAxiosPublic();
  const { data, isPending, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const res = await axiosPublic.get(`/featured-blogs`);
      return res.data;
    },
  });
  const firstData = data?.data?.slice(0, 1);
  const secondData = data?.data?.slice(1, 3);
  if (isPending) {
    return (
      <CommonPageWrapper>
        <LatestBlogSkeleton />
      </CommonPageWrapper>
    );
  }
  if (error) {
    return <p>{error.message}</p>;
  }
  return (
    <div className="section-padding-x py-6 lg:py-12 flex flex-col lg:flex-row gap-12 w-full">
      <motion.div
        className="w-full lg:w-[50%]"
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title48" className="!font-bold mb-2">
          Latest Blog
        </Title>

        {/* Map firstData for title, description and button */}
        {firstData?.map((blog) => (
          <div key={blog.id}>
            <Title level="title32" className="!font-medium">
              {blog.title}
            </Title>
            <p className="text-gray mt-4 w-full md:w-[80%]">
              {blog.short_description}
            </p>
            <Link to={`/blog-details/${blog.id}`}>
              <CommonButton className="mt-4 w-[40%] xl:w-[20%]">
                Read More
              </CommonButton>
            </Link>
          </div>
        ))}

        {/* Static Image */}
        <img className="mt-8" src={ImageProvider.blog} alt="image" />
      </motion.div>
      <div className="w-full lg:w-[50%] space-y-6">
        {secondData.map((blog) => (
          <motion.div
            key={blog.id}
            className={`flex flex-col xl:flex-row border border-[#D2A12366] gap-6 items-center ${blog.bgColor} rounded-lg p-6`}
            variants={blog.variant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Image Section */}
            <div className="w-full xl:w-[40%]">
              <div className="relative overflow-hidden h-[300px] md:h-[350px] rounded-lg">
                <img
                  className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-500 ease-in-out"
                  src={`${import.meta.env.VITE_IMG_URL}/${blog?.image}`}
                  alt="image"
                />
              </div>
            </div>

            {/* Text Section */}
            <div className="w-full xl:w-[60%]">
              <p
                className={
                  blog.bgColor === "bg-theme-primary"
                    ? "text-theme-secondary"
                    : "text-[#7F7F7F]"
                }
              >
                {blog.date}
              </p>
              <Title
                level="title32"
                className={`!font-medium mt-1 ${blog.textColor}`}
              >
                {blog.title}
              </Title>
              <p className="text-gray mt-4">{blog.short_description}</p>
              <div className="mt-8 w-full">
                <CommonButton
                  path={`/blog-details/${blog.id}`}
                  className={blog.btnColor}
                >
                  Read More
                </CommonButton>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LatestBlog;
