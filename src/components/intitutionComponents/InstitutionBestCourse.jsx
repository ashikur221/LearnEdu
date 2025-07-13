import Title from "@/common/Title";
import React from "react";
import ServiceCard from "../freelancerComponents/service/ServiceCard";

const InstitutionBestCourse = () => {
  return (
    <div className="section-padding-x py-6 lg:pt-16">
      <Title level="title48" className="text-theme-primary">
        Our Best Course
      </Title>
      <p className="text-gray mt-4 w-full md:w-1/2">
        Explore top-rated courses from leading institutions. Whether you're
        looking to upskill, reskill, or start something new, our best courses
        offer expert content designed to help you succeed.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 ">
        {Array.from({ length: 6 }).map((_, index) => {
          return <ServiceCard key={index} />;
        })}
      </div>
    </div>
  );
};

export default InstitutionBestCourse;
