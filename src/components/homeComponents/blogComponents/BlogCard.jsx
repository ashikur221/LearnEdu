import { HalfStar } from '@/assets/icon';
import { ImageProvider } from '@/lib/ImageProvider';
import { ImageProvider2 } from '@/lib/ImageProvider2';
import { ArrowRight, Book, Clock, Star } from 'lucide-react';
import React from 'react';

const BlogCard = () => {

    const blogData = {
        id: 1,
        image: ImageProvider2.blogImage,
        date: "Fed 24, 2025",
        icon: ImageProvider.icon,
        title: "Enhanced Features for a Better Experience",
        description: `Our platform is designed with user convenience in mind. From advanced progress tracking and interactive quizzes to real-time feedback and certificate generation, we’ve added features that make learning more engaging and effective.`
    }

    return (
        <div>
            <div
                key={blogData.id}
                className="shadow-md rounded-lg p-5 hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
            >
                <div className="overflow-hidden">
                    <img
                        className="w-full hover:scale-105 transition duration-500 ease-in-out"
                        src={blogData.image}
                        alt="blogData"
                    />
                </div>


                <div className="flex flex-col mt-2 gap-1 xmd:gap-3">

                    <p className='text-gray text-sm xmd:text-lg'>{blogData.date}</p>
                    <p className="md:text-2xl font-merriweather font-semibold">{blogData.title}</p>
                    <p className='text-gray text-sm xmd:text-lg'>{blogData.description}</p>
                </div>
                <button className='flex items-center gap-2 text-gray hover:scale-105 transition duration-500 ease-in-out text-sm xmd:text-lg py-2 rounded-md'>Learn More <ArrowRight /></button>




            </div>
        </div>
    );
};

export default BlogCard;