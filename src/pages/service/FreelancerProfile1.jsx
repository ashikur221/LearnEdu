import CommonBanner from "@/components/commonComponents/CommonBanner";
import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import ServiceCard from "@/components/freelancerComponents/service/ServiceCard";
import ServiceProfileCard from "@/components/freelancerComponents/serviceDetails/ServiceProfileCard";
import ProfileCard from "@/components/freelancerProfile/ProfileCard";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const skillData = [
  {
    name: "UI/UX Design",
  },
  {
    name: "Web Design",
  },
  {
    name: "Web Development",
  },
  {
    name: "SEO",
  },
  {
    name: "UI/UX Design",
  },
  {
    name: "Web Design",
  },
  {
    name: "Web Development",
  },
  {
    name: "SEO",
  },
];

const FreelancerProfile1 = () => {
  return (
    <div>
      <ScrollRestoration />
      <CommonBanner
        bannerImg={ImageProvider2.freelancerProfileBanner}
        title="Freelancer Profile"
      />
      <CommonPageWrapper>
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="lg:w-[40%] w-full">
            <ServiceProfileCard isFreelancerProfile={true} />
          </div>
          <div className="lg:w-[60%] w-full p-5 border rounded-2xl flex flex-col gap-10">
            <div className="flex flex-col gap-5">
              <p className="text-2xl font-semibold font-merriweather">
                About Us
              </p>
              <p className="text-sm lg:text-lg text-gray-500">
                As a dedicated UI/UX designer, I specialize in crafting
                intuitive, user-centered digital experiences that seamlessly
                blend aesthetic appeal with functional precision. My core
                strength lies in creating thoughtful interfaces that enhance
                usability and drive meaningful engagement across diverse devices
                and platforms. Leveraging a strong understanding of design
                principles, user behavior, and visual storytelling, I thrive in
                transforming complex requirements into elegant, accessible, and
                delightful solutions. My passion for design excellence empowers
                me to iterate, optimize, and deliver impactful user experiences
                that support business goals and exceed user expectations.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <p className="text-2xl font-semibold font-merriweather">Skill</p>

              <div className="flex flex-wrap gap-2">
                {skillData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <p className="text-sm lg:text-lg text-gray-500 bg-gray-light py-2 rounded-full px-4">
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-10">
          <p className="text-4xl font-semibold font-merriweather">
            Recent Project
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, index) => {
              return <ServiceCard key={index} />;
            })}
          </div>
        </div>
      </CommonPageWrapper>
    </div>
  );
};

export default FreelancerProfile1;
