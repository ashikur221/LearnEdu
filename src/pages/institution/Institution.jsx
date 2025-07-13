import LatestBlog from "@/components/homeComponents/LatestBlog";
import InstitutionBanner from "@/components/intitutionComponents/InstitutionBanner";
import InstitutionCard from "@/components/intitutionComponents/InstitutionCard";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Institution = () => {
  return (
    <div>
      <ScrollRestoration />
      <InstitutionBanner />
      <InstitutionCard />
      <LatestBlog />
    </div>
  );
};

export default Institution;
