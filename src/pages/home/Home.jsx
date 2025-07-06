import CourseCard from "@/components/homeComponents/CourseCard";
import { HomeBanner } from "@/components/homeComponents/HomeBanner";
import OurInovation from "@/components/homeComponents/OurInovation";
import OurRating from "@/components/homeComponents/OurRating";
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
    </div>
  );
};

export default Home;
