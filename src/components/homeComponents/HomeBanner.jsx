/* eslint-disable no-unused-vars */
import { slideInLeft, slideInRight } from "@/animation/Animation";
import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useAllBanner from "@/hooks/generalHooks/useAllBanner";
import { ImageUrl } from "@/utils/data";

export const HomeBanner = () => {

  const { data, isLoading } = useAllBanner();

  console.log('banner data', data);

  if (isLoading) {
    return (
      <div className="flex flex-col lg:flex-row items-center gap-5 section-padding-x py-4 lg:py-8 xl:py-12 animate-pulse">

        {/* Left Skeleton */}
        <div className="w-full lg:w-[50%] flex flex-col items-center lg:items-start text-center lg:text-left">

          {/* Logo Skeleton */}
          <div className="w-[60px] lg:w-[100px] h-[60px] lg:h-[100px] bg-gray-300 rounded-md" />

          {/* Title Skeleton */}
          <div className="w-[250px] lg:w-[350px] h-[40px] bg-gray-300 rounded-md mt-4" />
          <div className="w-[180px] lg:w-[220px] h-[40px] bg-gray-300 rounded-md mt-2" />

          {/* Description Skeleton */}
          <div className="w-full h-[16px] bg-gray-300 rounded-md mt-4" />
          <div className="w-[90%] h-[16px] bg-gray-300 rounded-md mt-2" />
          <div className="w-[80%] h-[16px] bg-gray-300 rounded-md mt-2" />
          <div className="w-[70%] h-[16px] bg-gray-300 rounded-md mt-2" />

          {/* Button Skeleton */}
          <div className="w-[140px] h-[45px] bg-gray-300 rounded-lg mt-6" />
        </div>

        {/* Right Image Skeleton */}
        <div className="w-full lg:w-[50%] lg:mt-6">
          <div className="w-[600px] mx-auto lg:w-full h-[320px] md:h-[450px] lg:h-[550px] bg-gray-300 rounded-xl" />
        </div>

      </div>
    )
  }

  return (
    <div className="flex flex-col lg:flex-row items-center gap-5 section-padding-x py-4 lg:py-8 xl:py-12">
      {/* Left Content */}
      <motion.div
        className="w-full lg:w-[50%] flex flex-col items-center lg:items-start text-center lg:text-left"
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
      >
        <img
          src={ImageProvider.light}
          alt="image"
          className="w-[60px] lg:w-[100px]"
        />

        <Title level="title80" className="leading-tight text-theme-primary">
          Learn{" "}
          <span className="text-theme-secondary">
            Teach <br className="hidden md:block" /> Earn
          </span>
        </Title>

        <Title level="title18" className="mt-2 text-gray">
          Explore a wide range of online classes and freelance opportunities all
          in one place. Learn anytime, from anywhere, with expert instructors
          and interactive lessons designed just for you.
          <p>
            Whether you're looking to gain new skills or offer your expertise,
            OMNEDU connects learners and freelancers in one powerful platform
            for growth, learning, and opportunity.
          </p>
        </Title>

        <Link to="/select-role" className="mt-4">
          <CommonButton className="w-fit">Join Now</CommonButton>
        </Link>
      </motion.div>

      {/* Right Image */}
      <motion.div
        className="w-full lg:w-[50%] lg:mt-6"
        variants={slideInRight}
        initial="hidden"
        whileInView="visible"
      >
        <img
          src={ImageUrl + data?.home_banner}
          alt="image"
          className="w-[600px] mx-auto lg:w-full object-cover rounded-xl"
        />
      </motion.div>
    </div>
  );
};
