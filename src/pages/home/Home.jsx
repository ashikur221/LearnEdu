import { HomeBanner } from "@/components/homeComponents/HomeBanner";
import OurRating from "@/components/homeComponents/OurRating";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <ScrollRestoration />
      <HomeBanner />
      <OurRating />
    </div>
  );
};

export default Home;
