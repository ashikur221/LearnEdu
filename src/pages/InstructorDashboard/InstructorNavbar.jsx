import { DoubleMan, Student, Video } from "@/assets/icon";
import { useAuth } from "@/hooks/useAuth";
import { ImageProvider } from "@/lib/ImageProvider";
import React, { useState } from "react";
import { CgProfile } from "react-icons/cg";

const InstructorNavbar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const { user } = useAuth();
  const [isImageBroken, setIsImageBroken] = useState(false);

  const imageURL = user?.avatar
    ? `${import.meta.env.VITE_IMG_URL}/${user.avatar}`
    : null;

  return (
    <div
      className="bg-theme-secondary  my-4 lg:my-8 py-2 md:py-4 lg:py-12 px-4 rounded-lg bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage: `url(${ImageProvider.instructorbanner})`,
      }}
    >
      <div className="flex items-center justify-between gap-4 px-1">
        {/* Left: Image + Info */}
        <div className="flex  sm:gap-6 gap-4">
          <div className="w-[80px] sm:w-[100px] lg:w-[120px] rounded-full aspect-square border-2 border-theme-primary overflow-hidden flex items-center justify-center bg-white">
            {imageURL && !isImageBroken ? (
              <img
                src={imageURL}
                alt="avatar"
                className="w-full h-full object-cover"
                onError={() => setIsImageBroken(true)}
              />
            ) : (
              <CgProfile className="text-[4rem] text-[#e5eaf2] dark:text-slate-500" />
            )}
          </div>

          <div className="mt-0 sm:mt-4">
            <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">
                {user?.name}
              </h2>
              <Student className="w-5 sm:w-6 lg:w-7" />
            </div>
            <p className="text-sm sm:text-base">{user?.user_role?.role}</p>

            <div className="hidden lg:flex gap-4 mt-2 sm:mt-4 flex-wrap text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <DoubleMan className="w-4 sm:w-5" />
                <p className="text-gray-800">6546 Student</p>
              </div>
              <div className="flex items-center gap-2">
                <Video className="w-4 sm:w-5" />
                <p className="text-gray-800">24 Course</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Hamburger / Cross */}
        <div className="block lg:hidden">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? (
              <svg
                className="w-6 md:w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 md:w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructorNavbar;
