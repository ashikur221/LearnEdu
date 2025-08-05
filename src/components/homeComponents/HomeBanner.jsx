/* eslint-disable no-unused-vars */
import { slideInLeft, slideInRight } from "@/animation/Animation";
import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const HomeBanner = () => {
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
          src={ImageProvider.homebanner}
          alt="image"
          className="w-[600px] mx-auto lg:w-full object-cover rounded-xl"
        />
      </motion.div>
    </div>
  );
};
