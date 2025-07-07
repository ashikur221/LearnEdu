import { CommonPageWrapper } from '@/components/commonComponents/CommonPageWrapper';
import { ImageProvider2 } from '@/lib/ImageProvider2';
import React from 'react';
import { ScrollRestoration } from 'react-router-dom';

const BlogDetails = () => {

    const blogDetails = {
        id: 1,
        image: ImageProvider2.blogDetailImages,
        date: "Fed 24, 2025",
        time: "8:57 PM",
        title: "Enhanced Features for a Better Experience",
        description: `Our platform is designed with user convenience in mind. From advanced progress tracking and interactive quizzes to real-time feedback and certificate generation, we’ve added features that make learning more engaging and effective.`
    }

    return (
        <div>
            <ScrollRestoration />
            <CommonPageWrapper>
                <div className="flex flex-col items-center gap-5">
                    <p className="font-merriweather font-semibold text-theme-primary text-2xl">Blog Page</p>
                    <p className="md:text-5xl font-merriweather font-semibold">{blogDetails.title}</p>
                    <p className="text-gray text-sm xmd:text-lg">{blogDetails.date} - {blogDetails.time}</p>
                </div>
                <img src={blogDetails.image} className='w-full h-full object-cover rounded-2xl' alt="blogDetails" />

            </CommonPageWrapper>

        </div>
    );
};

export default BlogDetails;