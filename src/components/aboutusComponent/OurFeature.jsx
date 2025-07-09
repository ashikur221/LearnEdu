import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";
import { motion } from "framer-motion";
import { zoomIn, zoomOut } from "@/animation/Animation";

const OurFeature = () => {
  return (
    <div className="section-pasding-x py-8 md:py-12">
      <div className="flex items-center justify-center">
        <button className="group flex items-center gap-2 pl-1 pr-3 py-1 text-sm font-medium border border-theme-primary text-theme-secondary hover:bg-theme-secondary hover:text-white hover:border-theme-secondary rounded-full transition-all duration-300 cursor-pointer overflow-hidden">
          <span className="relative flex items-center gap-2">
            <img
              className="w-[30px] transition-all duration-300 group-hover:translate-x-2"
              src={ImageProvider.inovation3}
              alt="icon"
            />
            <span className="transition-all duration-300 group-hover:translate-x-2">
              Our Feature
            </span>
          </span>
        </button>
      </div>

      <Title level="title48" className="mt-2 text-center">
        Enhanced Features for a Better Experience
      </Title>

      <p className="text-gray mt-1 w-full md:w-[70%] mx-auto text-center">
        Our platform is designed with user convenience in mind. From advanced
        progress tracking and interactive quizzes to real-time feedback and
        certificate generation, we’ve added features that make learning more
        engaging and effective. Whether you're a learner, instructor, or
        institution, these enhancements ensure a smooth, rewarding experience
        for everyone.
      </p>

      <div className="mt-12 px-4">
        <motion.img
          className="w-full max-w-[1200px] mx-auto h-auto object-contain"
          src={ImageProvider.featuree}
          alt="image"
          variants={zoomIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        />
      </div>
    </div>
  );
};

export default OurFeature;
