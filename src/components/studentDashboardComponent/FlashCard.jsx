import { Book, Clock } from "@/assets/icon";
import StarRating from "@/common/StartRating";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";
import { Link } from "react-router-dom";

const FlashCard = () => {
  const serviceData = [
    {
      id: 1,
      image: ImageProvider.course2,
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
      image: ImageProvider.course,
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
  ];
  return (
    <div className="p-5">
      <h2 className="text-theme-primary text-xl lg:text-2xl font-bold">
        Your Flashcard Library
      </h2>
      <p className="text-[#333333] text-lg my-2">
        Manage and access your purchased flashcard books
      </p>
      <input
        type="text"
        placeholder="Search your flashcards"
        className="w-full border border-gray-600 rounded-full py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary my-2"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 my-4">
        {serviceData.map((course, index) => (
          <Link
            to={`setup-flashcard-timer/${course.id}`}
            key={index}
            className="border-2 rounded-lg p-5 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
          >
            <div className="overflow-hidden">
              <img
                className="w-full h-[250px] object-cover rounded-lg hover:scale-105 transition duration-500 ease-in-out"
                src={course.image}
                alt="course"
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <img className="w-8 h-8" src={course.icon} alt="icon" />
                <p>{course.instructor}</p>
              </div>
              <p className="py-2 px-4 rounded-full bg-[#BDC8FF33] text-theme-primary">
                {course.tag}
              </p>
            </div>

            <p className="md:text-lg text-theme-secondary">{course.title}</p>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-2">
                <Clock />
                <p className="text-gray">{course.duration}</p>
              </div>
              <div className="flex items-center gap-2">
                <Book />
                <p className="text-gray">{course.lessons}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <p className="text-[#18C357] md:text-2xl font-medium">
                  {course.price}
                </p>
                <p className="text-theme-secondary text-sm line-through font-medium">
                  {course.oldPrice}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <p>{course.rating}</p>
                <StarRating rating={course.rating} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FlashCard;
