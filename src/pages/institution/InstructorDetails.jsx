import InstitutionBanner from "@/components/intitutionComponents/InstitutionBanner";
import InstructorBestCourse from "@/components/intitutionComponents/InstructorBestCourse";
import SingleInstructorDetails from "@/components/intitutionComponents/SingleInstructorDetails";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const InstructorDetails = () => {
  return (
    <div>
      <ScrollRestoration />
      <InstitutionBanner />
      <SingleInstructorDetails />
      <InstructorBestCourse />
    </div>
  );
};

export default InstructorDetails;
