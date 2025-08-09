import React from "react";
import { Book, Clock } from "@/assets/icon";
import { Link } from "react-router-dom";
import StarRating from "@/common/StartRating";

const CourseCard = ({ service }) => {
  return (
    <Link
      to={`/student-dashboard/open-course-details/${service.id}`}
      key={service.id}
      className="border-2 rounded-lg p-5 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
    >
      <div className="overflow-hidden">
        <img
          className="w-full h-[250px] object-cover rounded-lg hover:scale-105 transition duration-500 ease-in-out"
          src={service.image}
          alt="course"
        />
      </div>

      <div className="flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <img className="w-8 h-8" src={service.icon} alt="icon" />
          <p>{service.instructor}</p>
        </div>
        <p className="py-2 px-4 rounded-full bg-[#BDC8FF33] text-theme-primary">
          {service.tag}
        </p>
      </div>

      <p className="md:text-lg text-theme-secondary">{service.title}</p>

      <div className="flex items-center justify-between py-3">
        <div className="flex items-center gap-2">
          <Clock />
          <p className="text-gray">{service.duration}</p>
        </div>
        <div className="flex items-center gap-2">
          <Book />
          <p className="text-gray">{service.lessons}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-[#18C357] md:text-2xl font-medium">
            {service.price}
          </p>
          <p className="text-theme-secondary text-sm line-through font-medium">
            {service.oldPrice}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <p>{service.rating}</p>
          <StarRating rating={service.rating} />
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
