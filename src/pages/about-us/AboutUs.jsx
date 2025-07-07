import AboutBanner from "@/components/aboutusComponent/AboutBanner";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const AboutUs = () => {
  return (
    <div>
      <ScrollRestoration />
      <AboutBanner />
    </div>
  );
};

export default AboutUs;
