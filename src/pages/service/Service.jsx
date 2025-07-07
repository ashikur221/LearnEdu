import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import AllServiceSection from "@/components/freelancerComponents/service/AllServiceSection";
import ProvidedServices from "@/components/freelancerComponents/service/ProvidedServices";
import ServiceBanner from "@/components/freelancerComponents/service/ServiceBanner";
import ServiceTabs from "@/components/freelancerComponents/service/ServiceTabs";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Service = () => {
  return (
    <div>
      <ScrollRestoration />
      <ServiceBanner />
      <CommonPageWrapper>
        <ProvidedServices />
        <ServiceTabs />
        <AllServiceSection />
      </CommonPageWrapper>
    </div>
  );
};

export default Service;
