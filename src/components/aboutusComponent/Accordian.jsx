/* eslint-disable no-unused-vars */
import { slideInLeft, slideInRight } from "@/animation/Animation";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import SkeletonAccordian from "@/common/skeleton/SkeletonAccordian";

const Accordian = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isAccordingOpen, setIsAccordingOpen] = useState(0);
  const axiosPublic = useAxiosPublic();

  const handleClick = (index) =>
    setIsAccordingOpen((prevIndex) => (prevIndex === index ? null : index));

  const { data, isLoading } = useQuery({
    queryKey: ["accordianData"],
    queryFn: async () => {
      const res = await axiosPublic.get(`/faq`);
      return res?.data?.data;
    },
  });
  const accordingData = data;

  if (isLoading) {
    return <SkeletonAccordian />;
  }
  return (
    <div className="relative section-padding-x py-8 md:py-12 flex flex-col-reverse lg:flex-row items-center gap-12">
      <motion.div
        className="w-full lg:w-[50%]"
        variants={slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <img src={ImageProvider.accordian} alt="image" />
      </motion.div>
      <motion.div
        className="w-full lg:w-[50%]"
        variants={slideInRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title48">Frequently Asked Questions</Title>
        <p className="text-gray mt-2 w-full md:w-[80%]">
          Have questions? Find quick answers to common inquiries about our
          insurance plans, claims, payments, and more. Need help? Our support
          team is always here for you.
        </p>

        <div className="flex gap-3 flex-col w-full  mt-6">
          {accordingData?.map((according, index) => (
            <article
              key={index}
              className="border-dashed border-b-[1px] border-border dark:border-slate-700 py-3"
            >
              <div
                className="flex gap-2 cursor-pointer items-center justify-between w-full"
                onClick={() => handleClick(index)}
              >
                <h2 className="font-[600] text-[1.2rem]">
                  {according.question}
                </h2>
                <p>
                  <FaChevronDown
                    className={`text-[1.2rem] dark:text-theme-primary text-text transition-all duration-300 ${
                      isAccordingOpen === index &&
                      "rotate-[180deg] !text-theme-primary"
                    }`}
                  />
                </p>
              </div>
              <div
                className={`grid transition-all duration-300 overflow-hidden ease-in-out ${
                  isAccordingOpen === index
                    ? "grid-rows-[1fr] opacity-100 mt-4"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <p className="text-[#424242] dark:text-[#abc2d3] text-[0.9rem] overflow-hidden">
                  {according.answer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Accordian;
