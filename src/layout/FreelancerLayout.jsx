import FreelancerNavbar from '@/components/freelancerDashboard/FreelancerNavbar';
import FreelancerSidebar from '@/components/freelancerDashboard/FreelancerSidebar';
import { ImageProvider } from '@/lib/ImageProvider';
import InstructorNavbar from '@/pages/InstructorDashboard/InstructorNavbar';
import InstructorSidebar from '@/pages/InstructorDashboard/InstructorSidebar';
import Footer from '@/shared/footer/Footer';
import Navbar1 from '@/shared/navbar/Navbar1';
import Navbar2 from '@/shared/navbar/Navbar2';
import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';

const FreelancerLayout = () => {
    return (
        <>
            <ScrollRestoration />
            <Navbar1 />
            <Navbar2 />
            <div className="relative text-center bg-gradient-to-r from-[#b6c0df66] to-[#ecddaf66] py-12">
                <img
                    className="absolute left-[42%] transform -translate-x-1/2"
                    src={ImageProvider.cap}
                    alt=""
                />
                <p className="text-[#000000] font-semibold text-[28px] md:text-[38px] xl:text-[48px]">
                    Dashboard
                </p>
            </div>

            <div className="section-padding-x">
                <FreelancerNavbar />
                <div className="flex gap-6 w-full">
                    <div className="w-[20%]">
                        <FreelancerSidebar />
                    </div>
                    <div className="w-[80%]">
                        <Outlet />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default FreelancerLayout;