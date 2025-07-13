import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import AllServiceSection from "@/components/freelancerComponents/service/AllServiceSection";
import ProvidedServices from "@/components/freelancerComponents/service/ProvidedServices";
import ServiceTabs from "@/components/freelancerComponents/service/ServiceTabs";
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
      <CommonPageWrapper>
        <ProvidedServices />
        <ServiceTabs />
        <AllServiceSection />
      </CommonPageWrapper>
      <OurInstructor />
      <LatestBlog />
    </div>
  );
};

export default InstitutionDetails;
