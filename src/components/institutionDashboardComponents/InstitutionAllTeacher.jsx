import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";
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
    id: 5,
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
    id: 6,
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
];

const InstitutionAllTeacher = () => {
  return (
    <div className="p-5">
      <div className="flex items-center justify-between">
        <Title level="title32" className="!font-bold text-theme-primary">
          Our Teachers
        </Title>
        <Link to="add-teacher">
          <CommonButton>Add Teacher</CommonButton>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
        {instructors.map((instructor) => (
          <div
            key={instructor.id}
            className="w-full h-[450px] lg:h-[550px] relative overflow-hidden group cursor-pointer rounded-lg border"
          >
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
        ))}
      </div>
    </div>
  );
};

export default InstitutionAllTeacher;
