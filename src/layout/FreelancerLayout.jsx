import FreelancerNavbar from "@/components/freelancerDashboard/FreelancerNavbar";
import FreelancerSidebar from "@/components/freelancerDashboard/FreelancerSidebar";
import { ImageProvider } from "@/lib/ImageProvider";
import InstructorNavbar from "@/pages/InstructorDashboard/InstructorNavbar";
import InstructorSidebar from "@/pages/InstructorDashboard/InstructorSidebar";
import Footer from "@/shared/footer/Footer";
import Navbar1 from "@/shared/navbar/Navbar1";
import Navbar2 from "@/shared/navbar/Navbar2";
import React, { useEffect, useState } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";

const FreelancerLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);
  return (
    <>
      <ScrollRestoration />
      <Navbar1 />
      <Navbar2 />
      <div className="relative text-center bg-gradient-to-r from-[#b6c0df66] to-[#ecddaf66] py-4  md:py-8 lg:py-12">
        <img
          className="hidden lg:block absolute left-[42%] transform -translate-x-1/2"
          src={ImageProvider.cap}
          alt=""
        />
        <p className="text-[#000000] font-semibold text-[28px] md:text-[38px] xl:text-[48px]">
          Dashboard
        </p>
      </div>

      <div className="lg:px-4 xl:px-[120px]">
        <FreelancerNavbar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
        <div className="flex w-full">
          <div className="hidden lg:block w-[20%]">
            <FreelancerSidebar />
          </div>
          {isSidebarOpen && (
            <div
              className="fixed inset-0 bg-black/20 z-[9] lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}

          <div
            className={`fixed z-10 top-[230px] left-0 h-full w-[80%] max-w-xs bg-white shadow-lg transform transition-transform duration-300 overflow-y-auto ${
              isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            } lg:hidden`}
          >
            <FreelancerSidebar onNavigate={() => setIsSidebarOpen(false)} />
          </div>

          <div className="w-full lg:w-[80%]">
            <Outlet />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default FreelancerLayout;
