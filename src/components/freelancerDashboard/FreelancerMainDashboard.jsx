import { ImageProvider } from "@/lib/ImageProvider";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import { FaHeart } from "react-icons/fa6";
import { Star } from "@/assets/icon";
import { HourlyRate } from "@/lib/IconProvider";
import { GrLocation } from "react-icons/gr";
import { IoRocketOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

const serviceData = [
  {
    id: 1,
    image: ImageProvider2.serviceImg,
    date: "Feb 24, 2025",
    servicePerson: ImageProvider.icon,
    servicePersonName: "John Doe",
    title: "Professional UI/UX Developer",
    rating: 5.0,
    review: 10,
    hourlyRate: "$70 /hr",
    location: "New York, USA",
    startingFrom: "1000",
  },
  {
    id: 2,
    image: ImageProvider2.serviceImg,
    date: "Mar 15, 2025",
    servicePerson: ImageProvider.icon,
    servicePersonName: "Sarah Johnson",
    title: "Full Stack Web Developer",
    rating: 4.8,
    review: 24,
    hourlyRate: "$85 /hr",
    location: "San Francisco, USA",
    startingFrom: "1200",
  },
  {
    id: 3,
    image: ImageProvider2.serviceImg,
    date: "Apr 5, 2025",
    servicePerson: ImageProvider.icon,
    servicePersonName: "Michael Chen",
    title: "Mobile App Developer",
    rating: 4.9,
    review: 18,
    hourlyRate: "$75 /hr",
    location: "Austin, USA",
    startingFrom: "1100",
  },
  {
    id: 4,
    image: ImageProvider2.serviceImg,
    date: "Jan 12, 2025",
    servicePerson: ImageProvider.icon,
    servicePersonName: "Emily Wilson",
    title: "DevOps Engineer",
    rating: 4.7,
    review: 15,
    hourlyRate: "$90 /hr",
    location: "Chicago, USA",
    startingFrom: "1500",
  },
  {
    id: 5,
    image: ImageProvider2.serviceImg,
    date: "May 3, 2025",
    servicePerson: ImageProvider.icon,
    servicePersonName: "David Kim",
    title: "Data Scientist",
    rating: 4.9,
    review: 22,
    hourlyRate: "$95 /hr",
    location: "Boston, USA",
    startingFrom: "1300",
  },
  {
    id: 6,
    image: ImageProvider2.serviceImg,
    date: "Jun 18, 2025",
    servicePerson: ImageProvider.icon,
    servicePersonName: "Jessica Martinez",
    title: "Digital Marketing Specialist",
    rating: 4.6,
    review: 14,
    hourlyRate: "$65 /hr",
    location: "Miami, USA",
    startingFrom: "900",
  },
];

const FreelancerMainDashboard = () => {
  return (
    <div className="p-5">
      {/* Title */}
      <h2 className="text-2xl lg:text-[32px] font-semibold mb-4">
        My Services
      </h2>

      {/* Service Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
        {serviceData.map((service) => (
          <div
            key={service.id}
            className="shadow-md rounded-lg p-5 hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
          >
            {/* Image Section */}
            <div className="overflow-hidden rounded-lg relative">
              <img
                className="w-full hover:scale-105 transition duration-500 ease-in-out"
                src={service.image}
                alt={service.title}
              />
              <div className="p-2 rounded bg-white absolute top-4 right-4">
                <FaHeart className="text-2xl text-red-500" />
              </div>
            </div>

            {/* Service Person */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <img
                  className="w-8 h-8"
                  src={service.servicePerson}
                  alt="icon"
                />
                <p>{service.servicePersonName}</p>
              </div>
            </div>

            {/* Service Details */}
            <div className="flex flex-col mt-2 gap-1 xmd:gap-3">
              <p className="md:text-2xl font-merriweather font-semibold">
                {service.title}
              </p>
              <p className="text-gray text-sm xmd:text-lg flex items-center gap-2">
                <Star /> {service.rating} ({service.review} review)
              </p>

              {/* Hourly Rate */}
              <div className="flex items-center justify-between py-3">
                <p className="flex items-center gap-2 text-gray">
                  <HourlyRate /> Hourly Rate
                </p>
                <p>{service.hourlyRate}</p>
              </div>

              {/* Location */}
              <div className="flex items-center justify-between py-3">
                <p className="flex items-center gap-2 text-gray">
                  <GrLocation className="text-2xl" /> Location
                </p>
                <p>{service.location}</p>
              </div>

              {/* Starting Price */}
              <div className="flex items-center justify-between py-8 border-t border-gray-200">
                <p className="flex items-center gap-2 text-gray">
                  <IoRocketOutline className="text-2xl" /> Starting from
                </p>
                <p>${service.startingFrom}</p>
              </div>
            </div>

            {/* Button */}
            <Link to={"/service-details"}>
              <button className="hover:bg-theme-primary cursor-pointer bg-gray-100 hover:text-white transition duration-300 ease-in-out text-black px-4 py-3 rounded-full w-full">
                See Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FreelancerMainDashboard;
