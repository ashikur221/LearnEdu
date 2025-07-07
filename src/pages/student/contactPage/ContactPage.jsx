import CommonBanner from '@/components/commonComponents/CommonBanner';
import { CommonPageWrapper } from '@/components/commonComponents/CommonPageWrapper';
import ContactForm from '@/components/student/contact/ContactForm';
import Newsletter from '@/components/student/course/Newsletter';
import { ImageProvider2 } from '@/lib/ImageProvider2';
import React from 'react';
import { ScrollRestoration } from 'react-router-dom';

const ContactPage = () => {
    return (
        <div>
            <ScrollRestoration />
            <CommonBanner bannerImg={ImageProvider2.contactBanner} title="Contact Us" />
            <CommonPageWrapper>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="flex flex-col gap-5">
                        <p className="font-merriweather font-semibold text-theme-primary text-2xl xmd:text-5xl">Get in touch</p>
                        <p className="text-gray text-sm xmd:text-lg">
                            Our platform is designed with user convenience in mind. From advanced progress tracking and interactive quizzes to real-time feedback and certificate generation, we’ve added features that make learning more engaging and effective. Our platform is designed with user convenience in mind. From advanced progress tracking and interactive quizzes to real-time feedback and certificate generation, we’ve added features that make learning more
                        </p>
                        <div className="flex gap-10 items-center">
                            <div className="">
                                <p className="font-merriweather font-semibold  text-2xl">Email</p>
                                <p className="text-sm xmd:text-lg">office@omnedu.com</p>
                            </div>
                            <div className="">
                                <p className="font-merriweather font-semibold  text-2xl">Call Us</p>
                                <p className="text-sm xmd:text-lg">+1 212 461 0547</p>
                            </div>
                        </div>
                    </div>
                    <ContactForm />
                </div>
                <Newsletter />
            </CommonPageWrapper>
        </div>
    );
};

export default ContactPage;