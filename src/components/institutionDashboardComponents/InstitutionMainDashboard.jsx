import { Bookk, Cap } from "@/assets/icon";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import CourseCard from "../studentDashboardComponent/CourseCard";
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
  {
    id: 4,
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
    id: 5,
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
    id: 6,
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

const InstitutionMainDashboard = () => {
  return (
    <div className="p-5">
      <Title level="title32" className="!font-bold text-theme-primary">
        Course
      </Title>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-[#D2A1231A] p-5 rounded-xl text-lg md:text-xl font-bold text-center flex items-center justify-center gap-2 text-theme-secondary">
          <h2>Active Courses : 03</h2>
        </div>
        <div className="bg-[#1F2A611A] p-5 rounded-xl text-lg md:text-xl font-bold  text-center flex items-center justify-center gap-2 text-theme-primary">
          <h2>Inactive Courses : 06</h2>
        </div>
        <div className="bg-[#D2A1231A] p-5 rounded-xl text-lg md:text-xl font-bold  text-center flex items-center justify-center gap-2 text-theme-secondary">
          <h2>Total Student : 3.4k</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 my-4">
        {serviceData.map((service) => (
          <CourseCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default InstitutionMainDashboard;
