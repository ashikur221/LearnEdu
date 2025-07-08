import React from "react";
import CourseCard from "./CourseCard";
import Title from "@/common/Title";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import { ImageProvider } from "@/lib/ImageProvider";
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
