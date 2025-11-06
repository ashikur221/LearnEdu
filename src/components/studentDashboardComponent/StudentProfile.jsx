//* eslint-disable no-unused-vars */
import Title from "@/common/Title";
import React, { useState } from "react";
import StudentEditPassword from "./StudentEditPassword";
import { ImageProvider } from "@/lib/ImageProvider";
import { useAuth } from "@/hooks/useAuth";

const StudentProfile = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const { user } = useAuth();

  return (
    <div className="p-5">
      <Title level="title32" className="text-theme-primary !font-bold">
        My Profile
      </Title>
      <div className="bg-white my-5 rounded-lg mx-auto">
        <div className=" mb-6">
          <nav className="flex space-x-4" aria-label="Tabs">
            <button
              onClick={() => setActiveTab("profile")}
              className={`py-2 text-lg lg:text-xl font-medium border-b-2 cursor-pointer ${
                activeTab === "profile"
                  ? "border-theme-secondary text-theme-secondary"
                  : "border-transparent text-gray-500"
              }`}
            >
              Profile
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`px-4 py-2 text-lg lg:text-xl font-medium border-b-2 cursor-pointer ${
                activeTab === "security"
                  ? "border-theme-secondary text-theme-secondary"
                  : "border-transparent text-gray-500"
              }`}
            >
              Password
            </button>
          </nav>
        </div>

        {activeTab === "profile" ? (
          <div className="relative bg-[#F9F9F9] p-5 rounded-lg space-y-6">
            <img
              className="absolute top-0 right-0 w-26 md:w-auto"
              src={ImageProvider.oldbook}
              alt="image"
            />

            {/* Row 1 */}
            <div className="flex flex-col md:flex-row md:items-start md:gap-x-10 gap-y-6">
              <div className="w-full md:w-[20%]">
                <h2 className="text-lg  font-medium">First Name</h2>
                <p className="text-gray mt-1 lg:text-lg">
                  {user?.name || "Not Provided Yet"}
                </p>
              </div>
              <div className="w-full md:w-[20%]">
                <h2 className="text-lg font-medium">Last Name</h2>
                <p className="text-gray lg:text-lg">
                  {user?.last_name || "Not Provided Yet"}
                </p>
              </div>
              <div className="w-full md:w-[20%]">
                <h2 className="text-lg font-medium">Email</h2>
                <p className="text-gray mt-1 lg:text-lg">
                  {user?.email || "Not Provided Yet"}
                </p>
              </div>
            </div>

            {/* Row 2 */}
            <div className="flex flex-col md:flex-row md:items-start md:gap-x-10 gap-y-6">
              <div className="w-full md:w-[20%]">
                <h2 className="text-lg font-medium">User Name</h2>
                <p className="text-gray mt-1 lg:text-lg">
                  {user?.last_name || "Not Provided Yet"}
                </p>
              </div>
              <div className="w-full md:w-[20%]">
                <h2 className="text-lg font-medium">Phone Number</h2>
                <p className="text-gray mt-1 lg:text-lg">
                  {user?.phone || "Not Provided Yet"}
                </p>
              </div>
              <div className="w-full md:w-[20%]">
                <h2 className="text-lg font-medium">Age</h2>
                <p className="text-gray mt-1 lg:text-lg">
                  {user?.age || "Not Provided Yet"}
                </p>
              </div>
            </div>

            {/* Row 3 */}
            <div className="flex flex-col md:flex-row md:justify-start md:gap-10 gap-4">
              <div className="w-full md:w-[20%]">
                <h2 className="text-lg font-medium">Gender</h2>
                <p className="text-gray mt-1 lg:text-lg">
                  {user?.gender || "Not Provided Yet"}
                </p>
              </div>
              <div className="w-full md:w-[20%]">
                <h2 className="text-lg font-medium">Registration Date</h2>
                <p className="text-gray mt-1 lg:text-lg">
                  {new Date(user?.created_at).toLocaleDateString() ||
                    "Not Provided Yet"}
                </p>
              </div>
            </div>

            {/* Bio */}
            <div>
              <h2 className="text-lg font-medium py-2">Bio</h2>
              <p className="text-gray mt-1 w-full lg:text-lg ">
                {user?.bio || "Not Provided Yet"}
              </p>
            </div>
          </div>
        ) : (
          <StudentEditPassword />
        )}
      </div>
    </div>
  );
};

export default StudentProfile;
