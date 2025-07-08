import { Star } from '@/assets/icon';
import { HourlyRate } from '@/lib/IconProvider';
import { ImageProvider } from '@/lib/ImageProvider';
import { ImageProvider2 } from '@/lib/ImageProvider2';
import { ArrowRight, Book, Clock, LocateIcon } from 'lucide-react';
import React from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa6';
import { GrLocation } from "react-icons/gr";
import { IoRocketOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const ServiceCard = () => {

    const serviceData = {
        id: 1,
        image: ImageProvider2.serviceImg,
        date: "Fed 24, 2025",
        servicePerson: ImageProvider.icon,
        servicePersonName: "John Doe",
        title: "Professional UI/UX Developer",
        rating: 5.0,
        review: 10,
        hourlyRate: '$70 /hr',
        location: 'New York, USA',
        startingFrom: '1000',
        description: `Our platform is designed with user convenience in mind. From advanced progress tracking and interactive quizzes to real-time feedback and certificate generation, we’ve added features that make learning more engaging and effective.`
    }

    return (
        <div>
            <div
                key={serviceData.id}
                className="shadow-md rounded-lg p-5 hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
            >
                <div className="overflow-hidden rounded-lg relative">
                    <img
                        className="w-full  hover:scale-105 transition duration-500 ease-in-out"
                        src={serviceData.image}
                        alt="serviceData"
                    />

                    <div className="p-2 rounded bg-white absolute top-4 right-4">

                        <FaHeart className=' text-2xl text-red-500' />
                        {/* <FaRegHeart className=' text-2xl ' /> */}
                    </div>
                </div>

                <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                        <img className="w-8 h-8" src={serviceData.servicePerson} alt="icon" />
                        <p>{serviceData.servicePersonName}</p>
                    </div>

                </div>


                <div className="flex flex-col mt-2 gap-1 xmd:gap-3">

                    <p className="md:text-2xl font-merriweather font-semibold">{serviceData.title}</p>
                    <p className='text-gray text-sm xmd:text-lg flex items-center gap-2'><Star />{serviceData.rating} ({serviceData.review} review)</p>

                    <div className="flex items-center justify-between py-3">
                        <div className="flex items-center gap-2">
                            <p className="flex items-center gap-2 text-gray"><HourlyRate /> Hourly Rate{serviceData?.duration}</p>
                        </div>
                        <div className="">
                            <p className="">{serviceData?.hourlyRate}</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between py-3">
                        <div className="flex items-center gap-2">
                            <p className="flex items-center gap-2 text-gray"><GrLocation className='text-2xl' /> Location</p>
                        </div>
                        <div className="">
                            <p className="">{serviceData?.location}</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between py-8 border-t border-gray-200">
                        <div className="flex items-center gap-2">
                            <p className="flex items-center gap-2 text-gray"><IoRocketOutline className='text-2xl' /> Starting from</p>
                        </div>
                        <div className="">
                            <p className="">${serviceData?.startingFrom}</p>
                        </div>
                    </div>
                </div>
                <Link to={"/service-details"}>
                    <button className='hover:bg-theme-primary cursor-pointer bg-gray-100 hover:text-white transition duration-300 ease-in-out text-black px-4 py-3 rounded-full w-full'>
                        See Details
                    </button>
                </Link>



            </div>
        </div>
    );
};

export default ServiceCard;