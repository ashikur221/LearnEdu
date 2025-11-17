import CommonBanner from "@/components/commonComponents/CommonBanner";
import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import CourseBanner from "@/components/student/course/CourseBanner";
import CourseContent from "@/components/student/course/CourseContent";
import Newsletter from "@/components/student/course/Newsletter";
import useSingleCourseData from "@/hooks/courseHooks/useSingleCourseData";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import { ImageUrl } from "@/utils/data";
import React from "react";
import { ScrollRestoration, useParams } from "react-router-dom";

const CourseDetailsPage = () => {
  const { id } = useParams();
  const { data: courseData, refetch } = useSingleCourseData(id);
  console.log("from Course Details", id, courseData);

  return (
    <div>
      <ScrollRestoration />
      <CommonBanner
        bannerImg={courseData?.data?.thumbnail}
        title={courseData?.data?.title}
      />
      <CommonPageWrapper>
        <CourseContent courseData={courseData} refetch={refetch} />
        <Newsletter />
      </CommonPageWrapper>
    </div>
  );
};

export default CourseDetailsPage;
