import { Book, Bookk, Cap, Clock } from "@/assets/icon";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import CourseCard from "../studentDashboardComponent/CourseCard";
import StarRating from "@/common/StartRating";
import { Link } from "react-router-dom";
import useGetAllCourse from "@/hooks/instructorHooks/useGetAllCourse";
import { ImageUrl } from "@/utils/data";
const serviceData = [
  {
    id: 1,
    image: ImageProvider.course2,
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

const InstructorDasboard = () => {

  const { data } = useGetAllCourse();


  return (
    <div className="p-5">
      <Title level="title32" className="!font-bold text-theme-primary">
        My Courses
      </Title>
      <div className="mt-4 flex flex-col md:flex-row gap-4 max-w-4xl">
        <div className="flex flex-1 items-center gap-4 bg-[#FFF8F9] p-6 rounded-lg border">
          <div className="bg-[#FFEDF0] rounded p-4">
            <Bookk className="w-8 h-8 text-theme-primary" />
          </div>
          <div>
            <h2 className="text-[18px] text-gray-500 mb-1">Active Courses</h2>
            <p className="font-semibold text-xl">{data?.active_count}</p>
          </div>
        </div>
        <div className="flex flex-1 items-center gap-4 bg-[#bff9d80f] p-5 rounded-lg border">
          <div className="bg-[#18C3571A] rounded p-4">
            <Cap className="w-8 h-8 text-theme-primary" />
          </div>
          <div>
            <h2 className="text-[18px] text-gray-500 mb-1">Inactive Courses</h2>
            <p className="font-semibold text-xl">{data?.inactive_count}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 my-4">
        {data?.courses?.map((service) => (
          <Link
            to={"/course-details"}
            key={service?.id}
            className="border-2 rounded-lg p-5 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
          >
            <div className="overflow-hidden">
              <img
                className="w-full h-[210px] lg:h-[250px] object-cover rounded-lg hover:scale-105 transition duration-500 ease-in-out"
                src={ImageUrl + service?.thumbnail}
                alt="course"
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <img className="w-8 h-8" src={ImageUrl + service?.thumbnail} alt="icon" />
                <p>{service.instructor}</p>
              </div>
              <p className="py-2 px-4 rounded-full bg-[#BDC8FF33] text-theme-primary">
                {service.tag}
              </p>
            </div>

            <p className="md:text-lg text-theme-secondary">{service?.title}</p>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-2">
                <Clock />
                <p className="text-gray">{service?.duration}</p>
              </div>
              <div className="flex items-center gap-2">
                <Book />
                <p className="text-gray">{service?.lessons}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <p className="text-[#18C357] md:text-2xl font-medium">
                  {service?.offer_price}
                </p>
                <p className="text-theme-secondary text-sm line-through font-medium">
                  {service?.price}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <p>{service?.reviews_avg_rating}</p>
                <StarRating rating={service?.reviews_avg_rating} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default InstructorDasboard;
