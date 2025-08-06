import InstructorBanner from "@/components/instructorComponents/InstructorBanner";
import InstructorCourses from "@/components/instructorComponents/InstructorCourses";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Instructor = () => {
  return (
    <>
      <ScrollRestoration />
      <InstructorBanner />
      <InstructorCourses />
    </>
  );
};

export default Instructor;
