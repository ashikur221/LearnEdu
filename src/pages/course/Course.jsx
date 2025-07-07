import CourseBanner from "@/components/courseComponent/CourseBanner";
import FeatureCard from "@/components/courseComponent/FeatureCard";
import LatestBlog from "@/components/homeComponents/LatestBlog";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Course = () => {
  return (
    <div>
      <ScrollRestoration />
      <CourseBanner />
      <FeatureCard />
      <LatestBlog />
    </div>
  );
};

export default Course;
