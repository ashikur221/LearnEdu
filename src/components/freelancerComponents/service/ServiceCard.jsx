import { ImageProvider } from '@/lib/ImageProvider';
import { ImageProvider2 } from '@/lib/ImageProvider2';
import { ArrowRight } from 'lucide-react';
import React from 'react';

const ServiceCard = () => {

    const serviceData = {
        id: 1,
        image: ImageProvider2.serviceImg,
        date: "Fed 24, 2025",
        servicePerson: ImageProvider.icon,
        servicePersonName: "John Doe",
        title: "Enhanced Features for a Better Experience",
        description: `Our platform is designed with user convenience in mind. From advanced progress tracking and interactive quizzes to real-time feedback and certificate generation, we’ve added features that make learning more engaging and effective.`
    }

    return (
        <div>
            <div
                key={serviceData.id}
                className="shadow-md rounded-lg p-5 hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
            >
                <div className="overflow-hidden rounded-lg">
                    <img
                        className="w-full hover:scale-105 transition duration-500 ease-in-out"
                        src={serviceData.image}
                        alt="serviceData"
                    />
                </div>

                <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                        <img className="w-8 h-8" src={serviceData.servicePerson} alt="icon" />
                        <p>{serviceData.servicePersonName}</p>
                    </div>
                   
                </div>


                <div className="flex flex-col mt-2 gap-1 xmd:gap-3">

                    <p className='text-gray text-sm xmd:text-lg'>{serviceData.date}</p>
                    <p className="md:text-2xl font-merriweather font-semibold">{serviceData.title}</p>
                    <p className='text-gray text-sm xmd:text-lg'>{serviceData.description}</p>
                </div>
                <button className='flex items-center gap-2 text-gray hover:scale-105 transition duration-500 ease-in-out text-sm xmd:text-lg py-2 rounded-md'>Learn More <ArrowRight /></button>




            </div>
        </div>
    );
};

export default ServiceCard;