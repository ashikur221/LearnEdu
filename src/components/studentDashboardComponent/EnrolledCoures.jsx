import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import CourseCard from "./CourseCard";
const serviceData = [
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
  {
    id: 5,
    image: ImageProvider.course3,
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

const EnrolledCoures = () => {
  return (
    <div className="p-5">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="bg-[#FF4667] p-4 rounded-xl text-center">
          <p className="text-white font-semibold">Enrolled course:03</p>
        </div>
        <div className="bg-[#D2A1231A] p-4 rounded-xl text-center">
          <p className="text-theme-secondary font-semibold">Active course:03</p>
        </div>
        <div className="bg-[#1F2A611A] p-4 rounded-xl text-center">
          <p className="text-theme-primary font-semibold">
            completed course:03
          </p>
        </div>
      </div>
      <div>
        <Title level="title32" className="mt-8 !font-bold">
          Recently Enrolled Courses
        </Title>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
          {serviceData.map((service) => (
            <CourseCard key={service.id} service={service} />
          ))}
        </div>
      </div>
      <div>
        <Title level="title32" className="mt-8 !font-bold">
          Active Courses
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

export default EnrolledCoures;
