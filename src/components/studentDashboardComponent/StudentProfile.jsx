import Title from "@/common/Title";
import React, { useState } from "react";
import StudentEditPassword from "./StudentEditPassword";
import { ImageProvider } from "@/lib/ImageProvider";

const StudentProfile = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [editMode, setEditMode] = useState(false);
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
          editMode ? (
            <p>hello000000</p>
          ) : (
            <div className="relative bg-[#F9F9F9] p-5 rounded-lg space-y-6">
              <img
                className="absolute top-0 right-0 w-26 md:w-auto"
                src={ImageProvider.oldbook}
                alt="image"
              />

              {/* Row 1 */}
              <div className="flex flex-col md:flex-row md:items-start md:gap-x-10 gap-y-6">
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">First Name</h2>
                  <p className="text-gray mt-1">Kabir Nishat</p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Last Name</h2>
                  <p className="text-gray mt-1">Kabir Nishat</p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Email</h2>
                  <p className="text-gray mt-1">office@omnedu.com</p>
                </div>
              </div>

              {/* Row 2 */}
              <div className="flex flex-col md:flex-row md:items-start md:gap-x-10 gap-y-6">
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">User Name</h2>
                  <p className="text-gray mt-1">kabirsuca</p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Phone Number</h2>
                  <p className="text-gray mt-1">(303) 555-5551</p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Age</h2>
                  <p className="text-gray mt-1">24</p>
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex flex-col md:flex-row md:justify-start md:gap-10 gap-4">
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Gender</h2>
                  <p className="text-gray mt-1">Male</p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Registration Date</h2>
                  <p className="text-gray mt-1">12/12/2025</p>
                </div>
              </div>

              {/* Bio */}
              <div>
                <h2 className="text-lg md:text-xl py-2">Bio</h2>
                <p className="text-gray mt-1 w-full">
                  I’m a Computer Science student with a strong interest in UI/UX
                  design and web development. I enjoy turning ideas into
                  user-friendly designs and functional apps using tools like
                  Figma, React.js, Laravel, and MySQL. I'm passionate about
                  learning, teamwork, and building real-world solutions through
                  hands-on experience.
                </p>
              </div>
            </div>
          )
        ) : (
          <StudentEditPassword />
        )}
      </div>
    </div>
  );
};

export default StudentProfile;
