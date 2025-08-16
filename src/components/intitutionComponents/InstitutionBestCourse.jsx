import Title from "@/common/Title";
import React from "react";
import { ImageProvider } from "@/lib/ImageProvider";
import { Link } from "react-router-dom";
import { Book, Clock } from "@/assets/icon";
import StarRating from "@/common/StartRating";
const courses = [
  {
    id: 1,
    image: ImageProvider.course,
    icon: ImageProvider.icon,
    title: "Create Amazing Colour Schemes for Your UX Design Projects",
    instructor: "Kabit Nishat",
    tag: "UI/UX",
    duration: "8h 32min",
    lessons: "25 Lesson",
    price: "355$",
    oldPrice: "499$",
    rating: "3.9",
  },
  {
    id: 2,
    image: ImageProvider.course1,
    icon: ImageProvider.icon1,
    title: "Mastering Typography in Design",
    instructor: "Alvi Rahman",
    tag: "Design",
    duration: "6h 20min",
    lessons: "18 Lesson",
    price: "299$",
    oldPrice: "399$",
    rating: "4.8",
  },
  {
    id: 3,
    image: ImageProvider.course2,
    icon: ImageProvider.icon2,
    title: "Complete Figma Guide for Beginners",
    instructor: "Sadia Nabila",
    tag: "UI/UX",
    duration: "5h 45min",
    lessons: "20 Lesson",
    price: "199$",
    oldPrice: "299$",
    rating: "4.7",
  },
  {
    id: 4,
    image: ImageProvider.course3,
    icon: ImageProvider.icon3,
    title: "Advanced JavaScript Patterns for Modern Development",
    instructor: "Alex Johnson",
    tag: "Programming",
    duration: "10h 15min",
    lessons: "30 Lesson",
    price: "425$",
    oldPrice: "599$",
    rating: "4.5",
  },
  {
    id: 5,
    image: ImageProvider.course1,
    icon: ImageProvider.icon1,
    title: "Mobile App Design from Scratch to Prototype",
    instructor: "Maria Garcia",
    tag: "UI/UX",
    duration: "7h 40min",
    lessons: "22 Lesson",
    price: "349$",
    oldPrice: "449$",
    rating: "4.2",
  },
  {
    id: 6,
    image: ImageProvider.course2,
    icon: ImageProvider.icon2,
    title: "Data Visualization with D3.js",
    instructor: "David Kim",
    tag: "Data Science",
    duration: "9h 10min",
    lessons: "28 Lesson",
    price: "375$",
    oldPrice: "525$",
    rating: "4.9",
  },
  {
    id: 7,
    image: ImageProvider.course3,
    icon: ImageProvider.icon3,
    title: "Complete Python Bootcamp for Beginners",
    instructor: "Sarah Williams",
    tag: "Programming",
    duration: "12h 00min",
    lessons: "35 Lesson",
    price: "199$",
    oldPrice: "299$",
    rating: "4.6",
  },
  {
    id: 8,
    image: ImageProvider.course1,
    icon: ImageProvider.icon1,
    title: "Advanced React Patterns and Performance Optimization",
    instructor: "Michael Chen",
    tag: "Web Development",
    duration: "6h 50min",
    lessons: "18 Lesson",
    price: "399$",
    oldPrice: "499$",
    rating: "4.7",
  },
];

const InstitutionBestCourse = () => {
  return (
    <div className="section-padding-x py-6 lg:pt-16">
      <Title level="title48" className="text-theme-primary w-full lg:w-1/2">
        Our Institutions Best Course
      </Title>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Link to={`/course-details`} className="block">
            <div className="border-2 rounded-lg min-h-[370px] sm:min-h-[460px] md:min-h-[510px] p-4 sm:p-5 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer">
              {/* Image */}
              <div className="overflow-hidden rounded-lg">
                <img
                  className="w-full h-40 sm:h-48 md:h-56 lg:h-64 object-cover rounded-lg hover:scale-105 transition duration-500 ease-in-out"
                  src={course.image}
                  alt="course"
                />
              </div>

              {/* Instructor + Tag */}
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center gap-2 sm:gap-3">
                  <img
                    className="w-7 h-7 sm:w-8 sm:h-8"
                    src={course.icon}
                    alt="icon"
                  />
                  <p className="text-sm sm:text-base">{course.instructor}</p>
                </div>
                <p className="py-1 px-3 sm:py-2 sm:px-4 rounded-full bg-[#BDC8FF33] text-theme-primary text-xs sm:text-sm">
                  {course.tag}
                </p>
              </div>

              {/* Title */}
              <p className="text-base sm:text-lg md:text-xl font-medium text-theme-secondary line-clamp-2">
                {course.title}
              </p>

              {/* Duration + Lessons */}
              <div className="flex items-center justify-between py-3 text-xs sm:text-sm md:text-base">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                  <p className="text-gray">{course.duration}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Book className="w-4 h-4 sm:w-5 sm:h-5" />
                  <p className="text-gray">{course.lessons}</p>
                </div>
              </div>

              {/* Price + Rating */}
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-2">
                  <p className="text-[#18C357] text-lg sm:text-xl md:text-2xl font-medium">
                    {course.price}
                  </p>
                  <p className="text-theme-secondary text-xs sm:text-sm line-through font-medium">
                    {course.oldPrice}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm sm:text-base">
                  <p>{course.rating}</p>
                  <StarRating rating={course.rating} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default InstitutionBestCourse;
