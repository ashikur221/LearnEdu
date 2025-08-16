import Accordian from "@/components/aboutusComponent/Accordian";
import CommonBanner from "@/components/commonComponents/CommonBanner";
import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import ServiceDetailsLeft from "@/components/freelancerComponents/serviceDetails/ServiceDetailsLeft";
import ServiceDetailsRight from "@/components/freelancerComponents/serviceDetails/ServiceDetailsRight";
import ServiceReviewSection from "@/components/freelancerComponents/serviceDetails/ServiceReviewSection";
import ServiceSlider from "@/components/freelancerComponents/serviceDetails/ServiceSlider";
import ServiceSummary from "@/components/freelancerComponents/serviceDetails/ServiceSummary";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const ServiceDetails = () => {
  const serviceData = {
    title:
      "UI/UX is all about creating products that look good and feel easy to use.",
    category: "UI/UX Design",
    rating: 4,
    serviceCount: 349,
    viewCount: 339,
    loveCount: 349,
    images: [
      ImageProvider2.service1,
      ImageProvider2.service1,
      ImageProvider2.service1,
      ImageProvider2.service1,
      ImageProvider2.service1,
      ImageProvider2.service1,
      ImageProvider2.service1,
      ImageProvider2.service1,
    ],
    aboutGig: `Transform your product into a sleek, intuitive experience that keeps your users engaged — completely hassle-free! Our UI/UX design service seamlessly integrates proven design principles into every screen, ensuring a user-friendly interface that enhances usability and delights customers.
  With our hands-off process, we research your audience, craft stunning visual layouts, and deliver a fully responsive design that looks flawless across  devices. No design expertise required — simply relax while we create an experience your users will love.
  With this service, you’ll receive a polished, ready-to-implement UI/UX design that drives engagement, boosts conversions, and scales beautifully as your  product grows!`,
    whyWithMe: `I have five years of hands-on experience in UI/UX design, working across diverse industries to craft seamless user experiences. Running my own design consultancy has given me deep insight into how real users interact with products — knowledge I leverage to optimize usability and aesthetics.`,
    flexibility: `
     Every design I create is tailored to your goals and user needs. Whether you need a minimalist app interface or a bold, interactive dashboard, I adapt my process to suit your unique style and requirements.
    `,
    expertise: `With years dedicated to UI/UX best practices, I specialize in transforming complex features into intuitive layouts that enhance engagement, drive user satisfaction, and boost retention.
Direct Communication
 You’ll work directly with me throughout the project — ensuring your ideas, feedback, and priorities are heard and quickly implemented into a polished final product that truly matches your vision.`,
  };

  return (
    <div>
      <ScrollRestoration />
      <CommonBanner
        bannerImg={ImageProvider2.service2}
        title="Service Details"
      />
      <CommonPageWrapper>
        <ServiceSummary serviceData={serviceData} />
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-10">
          <div className="w-full lg:w-[60%]">
            <ServiceSlider images={serviceData.images} />
            <ServiceDetailsLeft serviceData={serviceData} />
          </div>
          <div className="w-full lg:w-[40%]">
            <ServiceDetailsRight />
          </div>
        </div>
        <ServiceReviewSection />
        <Accordian />
      </CommonPageWrapper>
    </div>
  );
};

export default ServiceDetails;
