import CommonBanner from "@/components/commonComponents/CommonBanner";
import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import ContactForm from "@/components/student/contact/ContactForm";
import Newsletter from "@/components/student/course/Newsletter";
import useAllBanner from "@/hooks/generalHooks/useAllBanner";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import React from "react";
import { ScrollRestoration } from "react-router-dom";

const ContactPage = () => {
  const { data, isLoading } = useAllBanner();
  if (isLoading) {
    return (
      <section className="relative w-full section-padding-x h-[350px] md:h-[700px] overflow-hidden animate-pulse">
        {/* Skeleton Background */}
        <div className="absolute top-0 left-0 w-full h-full bg-gray-300" />

        {/* Dark overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/20 z-10" />

        <div className="relative z-20 flex flex-col justify-center h-full text-white px-4">
          <div className="max-w-[1315px] mx-auto text-center w-full">
            {/* Skeleton text block */}
            <div className="h-10 md:h-14 w-48 md:w-72 bg-gray-400/70 rounded mx-auto" />
          </div>
        </div>
      </section>
    );
  }
  console.log(data);
  return (
    <div>
      <ScrollRestoration />
      <CommonBanner bannerImg={data?.contact_banner} title="Contact Us" />
      <CommonPageWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-5">
            <p className="font-merriweather font-semibold text-theme-primary text-2xl xmd:text-5xl">
              Get in touch
            </p>
            <p className="text-gray text-sm xmd:text-lg">
              Our platform is designed with user convenience in mind. From
              advanced progress tracking and interactive quizzes to real-time
              feedback and certificate generation, we’ve added features that
              make learning more engaging and effective. Our platform is
              designed with user convenience in mind. From advanced progress
              tracking and interactive quizzes to real-time feedback and
              certificate generation, we’ve added features that make learning
              more
            </p>
            <div className="flex gap-10 items-center">
              <div className="">
                <p className="font-merriweather font-semibold  text-2xl">
                  Email
                </p>
                <p className="text-sm xmd:text-lg">office@omnedu.com</p>
              </div>
              <div className="">
                <p className="font-merriweather font-semibold  text-2xl">
                  Call Us
                </p>
                <p className="text-sm xmd:text-lg">+1 212 461 0547</p>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
        <Newsletter />
      </CommonPageWrapper>
    </div>
  );
};

export default ContactPage;
