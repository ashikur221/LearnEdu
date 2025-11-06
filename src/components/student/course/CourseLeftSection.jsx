import { ImageUrl } from '@/utils/data';
import dayjs from 'dayjs';
import React from 'react';
import { FaStar } from 'react-icons/fa6';



const CourseLeftSection = ({ course }) => {

    console.log('course data', course);

    return (
        <div>
            {/* banner */}
            <div className="space-y-4 md:space-y-5">
                <img
                    src={ImageUrl + course?.thumbnail}
                    className="w-full max-h-[500px] object-cover"
                    alt={course?.title}
                />
            </div>

            {/* summary */}
            <div className="space-y-4 md:space-y-5 mt-4">
                {/* <button className='bg-theme-primary text-sm lg:text-xl text-white px-4 py-2 rounded-full'>
                    {course?.slug}
                </button> */}
                <p className="text-xl md:text-4xl font-merriweather font-semibold">{course?.title}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-4 items-center ">
                    <div className="flex items-center gap-2 ">
                        <img
                            src={`${course?.instructor?.image}`}
                            alt="Instructor"
                            className="w-12 h-12 md:w-20 md:h-20 rounded-full"
                        />
                        <div>
                            <p className="text-sm md:text-lg text-gray-400">
                                {course?.instructor?.experience}
                            </p>
                            <p className="text-base md:text-lg font-medium">
                                {course?.instructor?.name || "Instructor Name"}
                            </p>
                        </div>
                    </div>

                    <div className=''>
                        <p className="text-sm md:text-lg text-gray-400">Last Update</p>
                        <p>{dayjs(course?.updated_at).format("DD-MM-YYYY")}</p>
                    </div>

                    <div className=''>
                        <p className="text-sm md:text-lg text-gray-400">Available</p>
                        <p className="text-base md:text-lg font-medium">24 Students</p>
                    </div>

                    <div className=''>
                        <p className="text-sm md:text-lg text-gray-400">
                            ({course?.reviews_avg_rating}/5 Rating)
                        </p>
                        <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                                <FaStar
                                    key={i}
                                    size={20}
                                    className={
                                        i < Math.round(course?.reviews_avg_rating || 0)
                                            ? "text-yellow-500"
                                            : "text-gray-300"
                                    }
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseLeftSection;