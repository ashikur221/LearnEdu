import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { ChevronRight } from "lucide-react";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Link } from "react-router-dom";

const instructors = [
  {
    id: 1,
    name: "Zubair",
    title: "CEO, Enterloops",
    image: ImageProvider.instructor,
    social: [
      ImageProvider.facebook,
      ImageProvider.linkedin,
      ImageProvider.twitter,
      ImageProvider.behance,
    ],
  },
  {
    id: 2,
    name: "Alvi Rahman",
    title: "Senior UI Designer",
    image: ImageProvider.instructor1,
    social: [
      ImageProvider.facebook,
      ImageProvider.linkedin,
      ImageProvider.twitter,
      ImageProvider.behance,
    ],
  },
  {
    id: 3,
    name: "Rakib Hasan",
    title: "UX Research Lead",
    image: ImageProvider.instructor2,
    social: [
      ImageProvider.facebook,
      ImageProvider.linkedin,
      ImageProvider.twitter,
      ImageProvider.behance,
    ],
  },
  {
    id: 4,
    name: "Sadia Nabila",
    title: "Frontend Developer",
    image: ImageProvider.instructor3,
    social: [
      ImageProvider.facebook,
      ImageProvider.linkedin,
      ImageProvider.twitter,
      ImageProvider.behance,
    ],
  },
  {
    id: 1,
    name: "Zubair",
    title: "CEO, Enterloops",
    image: ImageProvider.instructor,
    social: [
      ImageProvider.facebook,
      ImageProvider.linkedin,
      ImageProvider.twitter,
      ImageProvider.behance,
    ],
  },
  {
    id: 2,
    name: "Alvi Rahman",
    title: "Senior UI Designer",
    image: ImageProvider.instructor1,
    social: [
      ImageProvider.facebook,
      ImageProvider.linkedin,
      ImageProvider.twitter,
      ImageProvider.behance,
    ],
  },
  {
    id: 3,
    name: "Rakib Hasan",
    title: "UX Research Lead",
    image: ImageProvider.instructor2,
    social: [
      ImageProvider.facebook,
      ImageProvider.linkedin,
      ImageProvider.twitter,
      ImageProvider.behance,
    ],
  },
  {
    id: 4,
    name: "Sadia Nabila",
    title: "Frontend Developer",
    image: ImageProvider.instructor3,
    social: [
      ImageProvider.facebook,
      ImageProvider.linkedin,
      ImageProvider.twitter,
      ImageProvider.behance,
    ],
  },
];

const OurInstructor = () => {
  return (
    <div className="section-padding-x py-6 lg:py-12">
      <button className="group flex items-center gap-2 px-3 py-1 text-sm font-medium border border-theme-primary text-theme-secondary hover:bg-theme-secondary hover:text-white hover:border-theme-secondary rounded-full transition-all duration-300 cursor-pointer overflow-hidden">
        <span className="relative flex items-center gap-2">
          <img
            className="w-[30px] transition-all duration-300 group-hover:translate-x-2"
            src={ImageProvider.inovation3}
            alt="image"
          />
          <span className="transition-all duration-300 group-hover:translate-x-2">
            Our Instructor
          </span>
        </span>
      </button>
      <Title level="title48" className="mt-2">
        Meet Our Expert Instructor
      </Title>
      <p className="text-gray mt-1">Learn From Creative Experts</p>
      <Swiper
        spaceBetween={24}
        loop
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
        grabCursor={true}
        className="mt-8"
      >
        {instructors.map((instructor) => (
          <SwiperSlide key={instructor.id}>
            <div className="w-full h-[450px] lg:h-[550px] relative overflow-hidden group cursor-pointer rounded-lg border">
              <Link to="/instructor-details">
                <img
                  src={instructor.image}
                  className="w-full h-full object-cover group-hover:scale-[1.1] transition-all duration-700"
                  alt={instructor.name}
                />
              </Link>

              <div className="absolute top-[84%] transform group-hover:translate-y-[-15%] transition-all duration-500 w-full h-full left-0 z-20 right-0 text-center pt-1.5 lg:pt-3 bg-[#FAFDFF]">
                <h1 className="text-[1.2rem] lg:text-[1.5rem] font-semibold text-center capitalize">
                  {instructor.name}
                </h1>
                <p className="text-[#C6BDBD] text-sm lg:text-base pt-1 lg:pt-2">
                  {instructor.title}
                </p>
                <div className="flex items-center justify-center gap-4 pt-5">
                  {instructor.social.map((icon, index) => (
                    <img key={index} src={icon} alt="social-icon" />
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex items-center justify-center mt-6 lg:mt-12">
        <CommonButton
          path="/select-role"
          className="w-[40%] md:w-[30%] lg:w-[14%] group flex items-center justify-center gap-2 overflow-hidden"
        >
          <span className="transform transition-all duration-300 group-hover:-translate-x-2">
            Join Us
          </span>
          <ChevronRight
            size={20}
            className="transform transition-all duration-300 group-hover:translate-x-1"
          />
        </CommonButton>
      </div>
    </div>
  );
};

export default OurInstructor;
