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
    </div>
  );
};

export default Home;
