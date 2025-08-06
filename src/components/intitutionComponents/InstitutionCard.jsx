/* eslint-disable no-unused-vars */
import { Book, Clock } from "@/assets/icon";
import StarRating from "@/common/StartRating";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { Search } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { slideInLeft, slideInRight } from "@/animation/Animation";
import CommonButton from "@/common/CommonButton";
const courses = [
  {
    id: 1,
    image: ImageProvider.course,
    icon: ImageProvider.icon,
    title: "Create Amazing Colour Schemes for Your UX Design Projects",
    instructor: "Kabit Nishat",
    tag: "UI/UX",
    duration: "8h 32min",
    lessons: "25 Lesson",
    price: "355$",
    oldPrice: "499$",
    rating: "3.9",
  },
  {
    id: 2,
    image: ImageProvider.course,
    icon: ImageProvider.icon1,
    title: "Mastering Typography in Design",
    instructor: "Alvi Rahman",
    tag: "Design",
    duration: "6h 20min",
    lessons: "18 Lesson",
    price: "299$",
    oldPrice: "399$",
    rating: "4.8",
  },
  {
    id: 3,
    image: ImageProvider.course,
    icon: ImageProvider.icon2,
    title: "Complete Figma Guide for Beginners",
    instructor: "Sadia Nabila",
    tag: "UI/UX",
    duration: "5h 45min",
    lessons: "20 Lesson",
    price: "199$",
    oldPrice: "299$",
    rating: "4.7",
  },
  {
    id: 4,
    image: ImageProvider.course,
    icon: ImageProvider.icon3,
    title: "Webflow for Designers: Zero to Hero",
    instructor: "Sakib Hasan",
    tag: "No-Code",
    duration: "7h 10min",
    lessons: "22 Lesson",
    price: "325$",
    oldPrice: "420$",
    rating: "4.8",
  },
  {
    id: 5,
    image: ImageProvider.course,
    icon: ImageProvider.icon,
    title: "UX Writing Fundamentals for Designers",
    instructor: "Tania Akter",
    tag: "UX",
    duration: "4h 30min",
    lessons: "15 Lesson",
    price: "149$",
    oldPrice: "249$",
    rating: "4.6",
  },
  {
    id: 6,
    image: ImageProvider.course,
    icon: ImageProvider.icon1,
    title: "Build Landing Pages That Convert",
    instructor: "Arman Hossain",
    tag: "Marketing",
    duration: "3h 45min",
    lessons: "12 Lesson",
    price: "199$",
    oldPrice: "299$",
    rating: "4.9",
  },
];

const InstitutionCard = () => {
  const [selectedCategory, setSelectedCategory] =
    useState("SkillForge Academy");
  const categories = [
    "SkillForge Academy",
    "StudySmart Institute",
    "Digital Roots Academy",
    "MathMentor Hub",
    "TypePro Institute",
    "FlutterFlow School",
    "PixelPerfect Studio",
    "DevSprint Academy",
  ];

  return (
    <div className="section-padding-x py-6 lg:pt-18 lg:pb-12">
      <div className="relative">
        <img
          className="hidden lg:block absolute left-8 top-0 -z-10"
          src={ImageProvider.featuer}
          alt="image"
        />
        <img
          className="hidden lg:block absolute right-[27%] -top-10 -z-10"
          src={ImageProvider.feature1}
          alt="image"
        />
        <Title level="title48" className="text-theme-primary text-center">
          Unlock Your Potential <br className="hidden lg:block" />
          with Expert Courses
        </Title>
        <div className="relative w-full max-w-2xl mx-auto mt-4">
          <input
            type="text"
            placeholder="Search here"
            className="w-full border border-gray-300 rounded-full py-3 pr-10 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-theme-primary"
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-4 lg:gap-8">
          <motion.div
            className="w-full  md:w-[30%] lg:w-[26%] xl:w-[16%] mt-6   lg:mt-12 bg-white py-5 px-6 shadow-md rounded-lg border"
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex flex-col gap-y-8 mt-5 text-gray">
              {categories.map((cat) => (
                <p
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer rounded-full transition-all duration-300 text-center 
          ${
            selectedCategory === cat
              ? "bg-theme-primary text-white p-3 border border-theme-primary"
              : "hover:bg-theme-primary hover:text-white hover:p-3 hover:border hover:border-theme-primary"
          }`}
                >
                  {cat}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="w-full md:flex-1 grid grid-cols-1 lg:grid-cols-2  xl:grid-cols-3 gap-6 mt-6 lg:mt-12"
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {courses.map((course, index) => (
              <Link
                to={`/course-details`}
                key={course.id}
                className="border-2 rounded-lg p-5 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
              >
                <div className="overflow-hidden">
                  <img
                    className="w-full hover:scale-105 transition duration-500 ease-in-out"
                    src={course.image}
                    alt="course"
                  />
                </div>

                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <img className="w-8 h-8" src={course.icon} alt="icon" />
                    <p>{course.instructor}</p>
                  </div>
                  <p className="py-2 px-4 rounded-full bg-[#BDC8FF33] text-theme-primary">
                    {course.tag}
                  </p>
                </div>

                <p className="md:text-lg text-theme-secondary">
                  {course.title}
                </p>

                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-2">
                    <Clock />
                    <p className="text-gray">{course.duration}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Book />
                    <p className="text-gray">{course.lessons}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <p className="text-[#18C357] md:text-2xl font-medium">
                      {course.price}
                    </p>
                    <p className="text-theme-secondary text-sm line-through font-medium">
                      {course.oldPrice}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p>{course.rating}</p>
                    <StarRating rating={course.rating} />
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
      <Link to="/institution-details" className="flex justify-end mt-8">
        <CommonButton>See Details</CommonButton>
      </Link>
    </div>
  );
};

export default InstitutionCard;
