import CommonBanner from "@/components/commonComponents/CommonBanner";
import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import CourseBanner from "@/components/student/course/CourseBanner";
import CourseContent from "@/components/student/course/CourseContent";
import Newsletter from "@/components/student/course/Newsletter";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const CourseDetailsPage = () => {
  return (
    <div>
      <ScrollRestoration />
      <CommonBanner
        bannerImg={ImageProvider2.courseBanner}
        title="Course Details"
      />
      <CommonPageWrapper>
        <CourseContent />
        <Newsletter />
      </CommonPageWrapper>
    </div>
  );
};

export default CourseDetailsPage;
