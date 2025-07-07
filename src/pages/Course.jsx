import CourseBanner from "@/components/courseComponent/CourseBanner";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Course = () => {
  return (
    <div>
      <ScrollRestoration />
      <CourseBanner />
    </div>
  );
};

export default Course;
