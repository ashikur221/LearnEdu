import { Book, Bookk, Cap, Clock } from "@/assets/icon";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";
import { Link } from "react-router-dom";
import StarRating from "@/common/StartRating";
import { ImageProvider2 } from "@/lib/ImageProvider2";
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
];
const orders = [
  { id: 1, title: "UX/UI Design", price: "$300", status: "Pending" },
  { id: 2, title: "UX/UI Design", price: "$300", status: "Delivered" },
  { id: 3, title: "UX/UI Design", price: "$300", status: "Cancel" },
];

const StudentDashboard = () => {
  return (
    <div className="p-5">
      <div className="flex flex-col md:flex-row gap-4 w-full">
        <div className="flex flex-1 items-center gap-4 bg-[#FFF8F9] p-6 rounded-lg border">
          <div className="bg-[#FFEDF0] rounded p-4">
            <Bookk className="w-8 h-8 text-theme-primary" />
          </div>
          <div>
            <h2 className="text-[18px] text-gray-500 mb-1">Active Courses</h2>
            <p className="font-semibold text-xl">03</p>
          </div>
        </div>
        <div className="flex flex-1 items-center gap-4 bg-[#bff9d80f] p-5 rounded-lg border">
          <div className="bg-[#18C3571A] rounded p-4">
            <Cap className="w-8 h-8 text-theme-primary" />
          </div>
          <div>
            <h2 className="text-[18px] text-gray-500 mb-1">
              Completed Courses
            </h2>
            <p className="font-semibold text-xl">12</p>
          </div>
        </div>
      </div>
      <div>
        <Title level="title32" className="mt-8 !font-bold">
          Recent Enrolled Courses
        </Title>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
          {serviceData.map((course, index) => (
            <Link
              to={`open-course-details/${course.id}`}
              key={index}
              className="border-2 rounded-lg p-5 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
            >
              <div className="overflow-hidden">
                <img
                  className="w-full h-[250px] object-cover rounded-lg hover:scale-105 transition duration-500 ease-in-out"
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

              <p className="md:text-lg text-theme-secondary">{course.title}</p>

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
        </div>
      </div>
      <div className="mt-8">
        <Title level="title32" className="mt-8 !font-bold">
          Recent Services
        </Title>
        <div className="space-y-4 mt-4">
          {orders.map((order) => (
            <Link
              to={"/service-details"}
              key={order.id}
              className="flex flex-col md:flex-row gap-4 md:items-center justify-between p-4 border rounded-lg shadow-sm"
            >
              <div className="flex items-center gap-4">
                <img
                  src={ImageProvider2.ServiceCardImg}
                  alt="Design"
                  className="w-32 h-24 rounded-2xl"
                />
                <div className="">
                  <h4 className="font-semibold text-lg font-merriweather">
                    {order.title}
                  </h4>
                  <p className="text-yellow-500 font-bold font-merriweather">
                    {order.price}
                  </p>
                  <p className="text-sm text-gray-500 font-merriweather">
                    Status: {order.status}
                  </p>
                </div>
              </div>

              <button className="bg-yellow-500 text-white px-4 py-2 rounded-full hover:bg-yellow-600 transition cursor-pointer">
                {order.status}
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
