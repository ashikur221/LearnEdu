import React from "react";
import { Bag, Loact, Love, Plain, Star } from "@/assets/icon";
import { Link } from "react-router-dom";

const EnrolledCourseCard = ({ service }) => {
    return (
        <div className="relative flex flex-col h-full shadow-md rounded-lg p-5 hover:shadow-lg transition-all duration-500 bg-white cursor-pointer">
            {/* Love Icon */}
            <div className="absolute top-5 right-5 z-10 border p-1.5 rounded-md bg-white">
                <Love className="w-6 h-6" />
            </div>

            {/* Image */}
            <div className="overflow-hidden rounded-lg">
                <img
                    className="w-full h-[200px] object-cover hover:scale-105 transition duration-500 ease-in-out"
                    src={service.image}
                    alt={service.title}
                />
            </div>

            {/* User Info */}
            <div className="flex items-center gap-3 py-4">
                <img
                    className="w-10 h-10 rounded-full object-cover"
                    src={service.servicePerson}
                    alt={service.servicePersonName}
                />
                <p className="font-medium text-gray-700">{service.servicePersonName}</p>
            </div>

            {/* Flex-1 Middle Content */}
            <div className="flex flex-col gap-3 flex-1">
                <h2 className="text-xl font-merriweather font-semibold text-gray-900">
                    {service.title}
                </h2>

                <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Star className="text-yellow-500" />
                    <p>
                        {service.rating} ({service.reviews} reviews)
                    </p>
                </div>

                <div className="flex justify-between items-center text-[15px]">
                    <div className="flex items-center gap-2 text-gray-600">
                        <Bag className="w-4 h-4" />
                        <p>Hourly Rate</p>
                    </div>
                    <p className="font-semibold text-black">${service.hourlyRate}/hr</p>
                </div>

                <div className="flex justify-between items-center text-[15px]">
                    <div className="flex items-center gap-2 text-gray-600">
                        <Loact className="w-4 h-4" />
                        <p>Location</p>
                    </div>
                    <p className="font-semibold text-black">{service.location}</p>
                </div>

                <div className="flex justify-between items-center border-t pt-3 text-[15px]">
                    <div className="flex items-center gap-2 text-gray-600">
                        <Plain className="w-4 h-4" />
                        <p>Starting From</p>
                    </div>
                    <p className="font-semibold text-black">${service.startingFrom}</p>
                </div>
            </div>

            {/* Button always at bottom */}
            <Link to={'/student-dashboard/open-course-details/3454334'}>
                <button className="w-full mt-5 border border-gray-300 py-2 rounded-full text-sm bg-theme-secondary hover:bg-theme-primary text-white hover:text-white transition cursor-pointer transform duration-100 ease-in-out">
                    Open
                </button>
            </Link>
        </div>
    );
};

export default EnrolledCourseCard;