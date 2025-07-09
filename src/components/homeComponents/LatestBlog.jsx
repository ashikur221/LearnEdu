import { slideInBottom, slideInLeft, slideInTop } from "@/animation/Animation";
import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { motion } from "framer-motion";
import React from "react";

const LatestBlog = () => {
  return (
    <div className="section-padding-x py-6 lg:py-12 flex flex-col md:flex-row gap-12 w-full">
      <motion.div
        className="w-full md:w-[50%]"
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title48" className="!font-medium">
          Latest Blog
        </Title>
        <p className="text-gray mt-4 w-full md:w-[80%]">
          In today’s fast-paced world, online classes have become more than just
          a trend they’re a necessity. With the flexibility to learn anytime,
          anywhere, students can now balance education with their personal
          lives.
        </p>
        <CommonButton className="mt-4 w-[40%] lg:w-[20%]">
          Read More
        </CommonButton>
        <img className="mt-8" src={ImageProvider.blog} alt="image" />
      </motion.div>
      <div className="w-full md:w-[50%] space-y-6">
        <motion.div
          className="flex flex-col lg:flex-row gap-6 items-center bg-theme-primary rounded-lg p-6"
          variants={slideInTop}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="w-full lg:w-[40%]">
            <div className="relative overflow-hidden h-[300px] md:h-[350px] rounded-lg">
              <img
                className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-500 ease-in-out"
                src={ImageProvider.blog1}
                alt="image"
              />
            </div>
          </div>

          <div className="w-full lg :w-[60%]">
            <p className="text-theme-secondary">Aug 27, 2024</p>
            <Title level="title32" className="!font-medium mt-1 text-white">
              Why Household Management Matter
            </Title>
            <p className="text-gray mt-4">
              Whether you’re preparing for exams, learning a new skill, or
              upgrading your career, online learning gives you access to
              top-quality education at your fingertips.
            </p>
            <CommonButton className="my-4 !bg-theme-secondary w-[46%]">
              Read More
            </CommonButton>
          </div>
        </motion.div>
        <motion.div
          className="flex flex-col lg:flex-row gap-6 items-center bg-[#1F2A611A] rounded-lg p-6"
          variants={slideInBottom}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="w-full lg:w-[40%]">
            <div className="relative overflow-hidden h-[300px] md:h-[350px] rounded-lg">
              <img
                className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-500 ease-in-out"
                src={ImageProvider.blog2}
                alt="image"
              />
            </div>
          </div>

          <div className="w-full lg:w-[60%]">
            <p className="text-[#7F7F7F]">Aug 17, 2023</p>
            <Title
              level="title32"
              className="!font-medium mt-1 text-theme-primary"
            >
              Why Choose Caring Heart for Household Managem...
            </Title>
            <p className="text-gray mt-4">
              Whether you’re preparing for exams, learning a new skill, or
              upgrading your career, online learning gives you access to
              top-quality education at your fingertips.
            </p>
            <CommonButton className="my-4 w-[46%]">Read More</CommonButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LatestBlog;
