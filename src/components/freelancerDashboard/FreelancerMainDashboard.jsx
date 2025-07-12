import { ImageProvider } from "@/lib/ImageProvider";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React, { useState } from "react";
import CourseCard from "../studentDashboardComponent/CourseCard";
const tabs = ["All", "Pending", "Delivered", "Cancel"];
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
    status: "Pending", // 👈 added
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
    status: "Delivered", // 👈 added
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
    status: "Cancel", // 👈 added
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
    status: "Pending",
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
    status: "Delivered",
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
    status: "Cancel",
  },
];

const FreelancerMainDashboard = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredOrders =
    activeTab === "All"
      ? serviceData
      : serviceData.filter((order) => order.status === activeTab);
  return (
    <div className="p-5">
      {/* Tabs */}
      <div className="grid lg:grid-cols-4 grid-cols-2 gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-10 py-5 rounded-lg text-lg transition cursor-pointer ${
              activeTab === tab
                ? "bg-yellow-500 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* my service  List */}
      <div>
        <h2 className="text-2xl lg:text-[32px] font-semibold mb-4">
          My Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-4">
          {filteredOrders.map((service) => (
            <CourseCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FreelancerMainDashboard;
