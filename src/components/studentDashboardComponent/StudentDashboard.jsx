import { Bag, Bookk, Cap, Loact, Plain, Star } from "@/assets/icon";
import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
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
        <div className="flex justify-between items-center">
          <div>
            <h2 className="md:text-[20px] text-theme-primary">
              Quiz: Learn more that you want to to learn.
            </h2>
            <p className="text-gray mt-2">Answered:30\50</p>
          </div>
          <div>
            <CommonButton>Continue Quiz</CommonButton>
          </div>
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
            <div
              key={service.id}
              className="flex flex-col justify-between h-full shadow-md rounded-lg p-5 hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer bg-white"
            >
              {/* Top Image */}
              <div className="overflow-hidden rounded-lg">
                <img
                  className="w-full h-[200px] object-cover hover:scale-105 transition duration-500 ease-in-out"
                  src={service.image}
                  alt={service.title}
                />
              </div>

              {/* Profile */}
              <div className="flex items-center gap-3 py-4">
                <img
                  className="w-10 h-10 rounded-full object-cover"
                  src={service.servicePerson}
                  alt={service.servicePersonName}
                />
                <p className="font-medium text-gray-700">
                  {service.servicePersonName}
                </p>
              </div>

              {/* Content */}
              <div className="flex flex-col gap-3">
                <h2 className="text-xl font-merriweather font-semibold text-gray-900">
                  {service.title}
                </h2>

                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Star className="text-yellow-500" />
                  <p>
                    {service.rating} ({service.reviews} reviews)
                  </p>
                </div>

                <div className="flex justify-between items-center text-[15px]">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Bag className="w-4 h-4" />
                    <p>Hourly Rate</p>
                  </div>
                  <p className="font-semibold text-black">
                    ${service.hourlyRate}/hr
                  </p>
                </div>

                <div className="flex justify-between items-center text-[15px]">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Loact className="w-4 h-4" />
                    <p>Location</p>
                  </div>
                  <p className="font-semibold text-black">{service.location}</p>
                </div>

                <div className="flex justify-between items-center border-t pt-3 text-[15px]">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Plain className="w-4 h-4" />
                    <p>Starting From</p>
                  </div>
                  <p className="font-semibold text-black">
                    ${service.startingFrom}
                  </p>
                </div>
              </div>

              {/* Button */}
              <button className="w-full mt-5 border border-gray-300 text-gray-700 py-2 rounded-full text-sm hover:bg-theme-secondary hover:text-white transition cursor-pointer">
                See Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
