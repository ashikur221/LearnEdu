import { Bag, Bookk, Cap, Loact, Love, Plain, Star } from "@/assets/icon";
import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import CourseCard from "./CourseCard";
import { Link } from "react-router-dom";
import EnrolledCourseCard from "./EnrolledCourseCard";
const serviceData = [
  {
    id: 1,
    image: ImageProvider2.serviceImg,
    servicePerson: ImageProvider.icon,
    servicePersonName: "John Doe",
    title: "Enhanced Features for a Better Experience",
    rating: 5,
    reviews: 10,
    hourlyRate: 70,
    location: "Bangladesh",
    startingFrom: 360,
  },
  {
    id: 2,
    image: ImageProvider2.serviceImg,
    servicePerson: ImageProvider.icon,
    servicePersonName: "Sarah Smith",
    title: "Personalized Learning Paths",
    rating: 4.8,
    reviews: 25,
    hourlyRate: 65,
    location: "USA",
    startingFrom: 420,
  },
  {
    id: 3,
    image: ImageProvider2.serviceImg,
    servicePerson: ImageProvider.icon,
    servicePersonName: "Michael Scott",
    title: "Collaborative Learning Spaces",
    rating: 5,
    reviews: 18,
    hourlyRate: 80,
    location: "UK",
    startingFrom: 500,
  },
];

const StudentDashboard = () => {
  return (
    <div className="p-5">
      <div className="bg-gradient-to-r from-[#d3d5db66] to-[#ecddaf66] rounded-lg px-5 py-8">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-2">
          <div>
            <h2 className="md:text-[20px] text-theme-primary">
              Quiz: Learn more that you want to to learn.
            </h2>
            <p className="text-gray mt-1 lg:mt-2">Answered:30\50</p>
          </div>
          <Link to="/student-dashboard/my-quiz">
            <CommonButton>Continue Quiz</CommonButton>
          </Link>
        </div>
      </div>
      <div className="mt-4 flex flex-col md:flex-row gap-4 w-full">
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
          Recently Enrolled Courses
        </Title>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
          {serviceData.map((service) => (
            <EnrolledCourseCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
