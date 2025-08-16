import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { ArrowUpRight, MoveLeft, MoveRight } from "lucide-react";

const services = [
  {
    title: "Personalized Learning",
    description:
      "Unlock your full potential with customized learning experiences tailored to your goals. Our services adapt to your pace and style, helping you learn smarter, not harder.",
    image: ImageProvider.service,
  },
  {
    title: "Freelancer Enablement",
    description:
      "Build your freelance career with targeted resources, upskilling paths, and project-based learning. Get matched with clients and grow sustainably.",
    image: ImageProvider.service1,
  },
  {
    title: "Instructor Tools",
    description:
      "Empower your teaching with a suite of tools for content creation, student engagement, and performance tracking—all in one place.",
    image: ImageProvider.service2,
  },
  {
    title: "Skill-Based Courses",
    description:
      "Gain real-world skills through expertly crafted lessons, practical assignments, and certification to help you stand out in your field.",
    image: ImageProvider.service,
  },
  {
    title: "Collaborative Learning",
    description:
      "Connect with peers, join study groups, and engage in discussion-driven learning to boost retention and motivation.",
    image: ImageProvider.service1,
  },
  {
    title: "Career Advancement",
    description:
      "Access career-focused tracks, mentorship, and resume-building support designed to help you land your next big opportunity.",
    image: ImageProvider.service2,
  },
];

const OurService = () => {
  useEffect(() => {
    setTimeout(() => {
      const next = document.querySelector(".swiper-button-next-custom");
      const prev = document.querySelector(".swiper-button-prev-custom");
      if (!next || !prev) {
        console.warn("Custom Swiper arrows not found");
      }
    }, 500);
  }, []);

  return (
    <div className="section-padding-x lg:py-8 mb-6 relative">
      <img
        className="hidden lg:block absolute -top-80 right-0 -z-10"
        src={ImageProvider.ourservice}
        alt="image"
      />

      {/* Tag Button */}
      <button className="group flex items-center gap-2 pl-1 pr-3 py-1 text-sm font-medium border border-theme-primary text-theme-secondary hover:bg-theme-secondary hover:text-white hover:border-theme-secondary rounded-full transition-all duration-300 cursor-pointer overflow-hidden">
        <span className="relative flex items-center gap-2">
          <img
            className="w-[30px] transition-all duration-300 group-hover:translate-x-2"
            src={ImageProvider.inovation3}
            alt="icon"
          />
          <span className="transition-all duration-300 group-hover:translate-x-2">
            Our Service
          </span>
        </span>
      </button>

      <Title level="title48" className="mt-4">
        The main services we provide are:
      </Title>

      <Title level="title18" className="mt-4 text-gray w-full md:w-[70%]">
        Our LMS platform offers tailored services for all users. Learners can
        access and track courses easily. Instructors can create and manage
        content efficiently. Institutions get scalable tools for managing and
        analyzing performance. Freelancers can share their expertise and grow
        independently.
      </Title>

      {/* Arrows outside swiper flow */}
      <div className="flex justify-end gap-4 mt-4">
        <div className="swiper-button-prev-custom py-2.5 px-3 rounded-xl shadow border border-theme-primary hover:bg-theme-primary hover:text-white cursor-pointer z-10">
          <MoveLeft size={20} />
        </div>
        <div className="swiper-button-next-custom py-2.5 px-3 rounded-xl shadow border border-theme-primary hover:bg-theme-primary hover:text-white cursor-pointer z-10">
          <MoveRight size={20} />
        </div>
      </div>

      {/* Swiper */}
      <div className="mt-8">
        <Swiper
          modules={[Navigation]}
          loop
          slidesPerView={1}
          spaceBetween={16}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
        >
          {services.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="relative group overflow-hidden w-full h-[380px] lg:h-[430px] rounded-lg border">
                {/* Image */}
                <img
                  src={item.image}
                  alt={`service-${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Slide-in Card */}
                <div className="absolute top-0 right-0 h-full w-[60%] bg-white translate-x-[100%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out shadow-xl p-5 flex flex-col justify-center gap-4">
                  <span className="text-theme-primary border border-theme-primary px-4 py-1 rounded-sm w-[15%] text-center font-semibold text-lg">
                    {`${i + 1 < 10 ? `${i + 1}` : i + 1}`}
                  </span>
                  <h3 className="text-xl font-semibold text-theme-secondary">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {item.description}
                  </p>
                  <button className="mt-2 px-6 py-2 flex items-center gap-2 bg-theme-primary text-white rounded-full w-fit hover:bg-theme-secondary transition cursor-pointer">
                    Enroll Now <ArrowUpRight />
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default OurService;
