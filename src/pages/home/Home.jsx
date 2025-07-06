import CourseCard from "@/components/homeComponents/CourseCard";
import { HomeBanner } from "@/components/homeComponents/HomeBanner";
import OurInovation from "@/components/homeComponents/OurInovation";
import OurInstructor from "@/components/homeComponents/OurInstructor";
import OurRating from "@/components/homeComponents/OurRating";
import OurStudentSay from "@/components/homeComponents/OurStudentSay";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <ScrollRestoration />
      <HomeBanner />
      <OurRating />
      <OurInovation />
      <CourseCard />
      <OurInstructor />
      <OurStudentSay />
    </div>
  );
};

export default Home;
