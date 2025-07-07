import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import CourseBanner from "@/components/student/course/CourseBanner";
import CourseContent from "@/components/student/course/CourseContent";
import Newsletter from "@/components/student/course/Newsletter";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const CourseDetailsPage = () => {
  return (
    <div>
      <ScrollRestoration />
      <CourseBanner />
      <CommonPageWrapper>
        <CourseContent />
        <Newsletter />
      </CommonPageWrapper>
    </div>
  );
};

export default CourseDetailsPage;
