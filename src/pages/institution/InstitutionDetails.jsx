import LatestBlog from "@/components/homeComponents/LatestBlog";
import OurInstructor from "@/components/homeComponents/OurInstructor";
import InstitutionBestCourse from "@/components/intitutionComponents/InstitutionBestCourse";
import InstitutionDetailsBanner from "@/components/intitutionComponents/InstitutionDetailsBanner";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const InstitutionDetails = () => {
  return (
    <div>
      <ScrollRestoration />
      <InstitutionDetailsBanner />
      <InstitutionBestCourse />
      <OurInstructor />
      <LatestBlog />
    </div>
  );
};

export default InstitutionDetails;
