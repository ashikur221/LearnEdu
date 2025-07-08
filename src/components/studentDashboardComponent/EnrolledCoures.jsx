import { Bag, Loact, Love, Plain, Star } from "@/assets/icon";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import CourseCard from "./CourseCard";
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

const EnrolledCoures = () => {
  return (
    <div className="p-5">
      <Title level="title32" className="text-theme-primary !font-bold">
        My Profile
      </Title>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="bg-[#FF4667] p-4 rounded-xl text-center">
          <p className="text-white font-semibold">Enrolled course:03</p>
        </div>
        <div className="bg-[#D2A1231A] p-4 rounded-xl text-center">
          <p className="text-theme-secondary font-semibold">
            Enrolled course:03
          </p>
        </div>
        <div className="bg-[#1F2A611A] p-4 rounded-xl text-center">
          <p className="text-theme-primary font-semibold">Enrolled course:03</p>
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
