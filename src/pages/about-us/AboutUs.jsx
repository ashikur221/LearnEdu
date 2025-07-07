import AboutBanner from "@/components/aboutusComponent/AboutBanner";
import Accordian from "@/components/aboutusComponent/Accordian";
import OurFeature from "@/components/aboutusComponent/OurFeature";
import OurService from "@/components/aboutusComponent/OurService";
import LatestBlog from "@/components/homeComponents/LatestBlog";
import OurInovation from "@/components/homeComponents/OurInovation";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const AboutUs = () => {
  return (
    <div>
      <ScrollRestoration />
      <AboutBanner />
      <OurInovation />
      <OurService />
      <OurFeature />
      <Accordian />
      <LatestBlog />
    </div>
  );
};

export default AboutUs;
