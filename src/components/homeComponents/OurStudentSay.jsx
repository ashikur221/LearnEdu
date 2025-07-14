import { HalfStar, Star } from "@/assets/icon";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { MoveLeft, MoveRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "I can't thank enough for the incredible courses they offer. I completed the 'Web Development Fundamentals' course, and it gave me the skills.",
    name: "Kabir Nishat",
    title: "Web Developer",
    image: ImageProvider.icon,
  },
  {
    id: 2,
    text: "The UI/UX course was a game changer. The instructors explained everything clearly and I got real projects to work on.",
    name: "Alvi Rahman",
    title: "UI/UX Designer",
    image: ImageProvider.icon1,
  },
  {
    id: 3,
    text: "From frontend to backend, I learned more in one course than in months of self study. Highly recommend it!",
    name: "Sadik Ahmed",
    title: "Full Stack Developer",
    image: ImageProvider.icon2,
  },
  {
    id: 4,
    text: "They made complex topics feel simple. The support and community were top-notch!",
    name: "Zakir Hossain",
    title: "Product Designer",
    image: ImageProvider.icon3,
  },
];

const OurStudentSay = () => {
  return (
    <div className="section-padding-x section-padding-y">
      <div className="relative">
        <img
          className="hidden lg:block absolute left-[45%] bottom-12"
          src={ImageProvider.mat}
          alt="image"
        />
        <img
          className="hidden lg:block absolute left-[42%] -top-20"
          src={ImageProvider.batch}
          alt="image"
        />
        <img
          className="hidden lg:block absolute right-0 bottom-0"
          src={ImageProvider.rocket}
          alt="image"
        />
        <Title level="title48" className="text-center !font-medium py-4">
          What Our Student <br /> Have To Say
        </Title>
        <p className="text-gray mt-2 lg:mt-6 w-full md:w-[60%] mx-auto text-center">
          Our students are at the core of everything we do. We create simple,
          effective learning that builds skills, boosts confidence, and delivers
          real results. Their success stories inspire us every day.
        </p>
      </div>
      <div className="section-padding-x">
        <Swiper
          modules={[Navigation]}
          loop={true}
          spaceBetween={24}
          slidesPerView={2}
          grabCursor={true}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
          }}
          navigation={{
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
          }}
          className="mt-6 lg:mt-12 mx-10"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id} className="py-10">
              <div className="bg-white p-8 rounded-lg shadow border min-h-[280px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 py-3">
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <HalfStar />
                  </div>
                  <p className="md:text-[20px] py-2 text-[#141414] font-medium">
                    "{item.text}"
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <img className="w-12 h-12" src={item.image} alt="icon" />
                  <div>
                    <h2 className="font-semibold md:text-lg">{item.name}</h2>
                    <p className="text-gray text-sm">{item.title}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="flex justify-center gap-4 mt-2">
        <button className="prev-btn border border-theme-primary text-theme-primary p-3  rounded-full hover:bg-theme-primary hover:text-white transform transition-all duration-200 ease-in-out cursor-pointer">
          <MoveLeft size={20} />
        </button>
        <button className="next-btn border border-theme-primary text-theme-primary p-3  rounded-full hover:bg-theme-primary hover:text-white transform transition-all duration-200 ease-in-out cursor-pointer">
          <MoveRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default OurStudentSay;
