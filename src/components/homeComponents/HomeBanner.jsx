import { slideInLeft, slideInRight } from "@/animation/Animation";
import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";
import { motion } from "framer-motion";

export const HomeBanner = () => {
  return (
    <div className="flex flex-col md:flex-row gap-5 min-h-[auto] md:max-h-[690px] section-padding-x py-8 lg:py-12">
      <motion.div
        className="w-full md:w-[50%]"
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <img src={ImageProvider.light} alt="image" />
        <Title level="title80" className="leading-tight text-theme-primary">
          Learn{" "}
          <span className="text-theme-secondary">
            Teach <br className="hidden md:block" /> Earn
          </span>
        </Title>
        <Title level="title18" className="mt-2 text-gray">
          Explore a wide range of online classes and freelance opportunities all
          in one place.Learn anytime, from anywhere, with expert instructors and
          interactive lessons designed just for you.{" "}
          <p>
            Whether you're looking to gain new skills or offer your expertise,
            OMNEDU connects learners and freelancers in one powerful platform
            for growth, learning, and opportunity.
          </p>
        </Title>

        <div className="mt-4">
          <CommonButton className="w-fit">Join Now</CommonButton>
        </div>
      </motion.div>
      <motion.div
        className="w-full md:w-[50%]"
        variants={slideInRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <img
          src={ImageProvider.homebanner}
          className="w-full object-cover"
          alt="image"
        />
      </motion.div>
    </div>
  );
};
