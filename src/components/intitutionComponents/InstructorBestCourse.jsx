import Title from "@/common/Title";
import React from "react";
import ServiceCard from "../freelancerComponents/service/ServiceCard";

const InstructorBestCourse = () => {
  return (
    <div className="section-padding-x py-6 lg:pt-16">
      <Title level="title48" className="text-theme-primary w-full lg:w-1/2">
        Our teacher is enrolled in those particular classes.
      </Title>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 ">
        {Array.from({ length: 3 }).map((_, index) => {
          return <ServiceCard key={index} />;
        })}
      </div>
    </div>
  );
};

export default InstructorBestCourse;
