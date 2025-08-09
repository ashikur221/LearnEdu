import React from "react";
import CourseCard from "./CourseCard";
import Title from "@/common/Title";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import { ImageProvider } from "@/lib/ImageProvider";
const serviceData = [
  {
    id: 2,
    image: ImageProvider.course1,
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
    image: ImageProvider.course5,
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
];

const WishList = () => {
  return (
    <div className="p-5">
      <div>
        <Title level="title32" className="!font-bold">
          Total Liked Courses
        </Title>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
          {serviceData.map((service) => (
            <CourseCard key={service.id} service={service} />
          ))}
        </div>
      </div>
      <div>
        <Title level="title32" className="mt-8 !font-bold">
          Recently Enrolled Courses
        </Title>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 my-4">
          {serviceData.map((service) => (
            <CourseCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishList;
