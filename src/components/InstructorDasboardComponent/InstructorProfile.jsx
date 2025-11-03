import Title from "@/common/Title";
import React, { useState } from "react";
import InstructorEditPassword from "./InstructorEditPassword";
import useInstructorInfo from "@/hooks/instructorHooks/useInstructorInfo";
// const steps = [
//   {
//     id: 1,
//     title: "BSC Engineer of Computer Science",
//     subtitle: "Dhaka University",
//   },
//   {
//     id: 2,
//     title: "Frontend Developer Internship",
//     subtitle: "ABC Tech Ltd.",
//   },
//   {
//     id: 3,
//     title: "React Bootcamp Graduate",
//     subtitle: "Programming Hero",
//   },
//   {
//     id: 4,
//     title: "Completed MERN Stack Project",
//     subtitle: "Portfolio Website",
//   },
// ];

const InstructorProfile = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const { data } = useInstructorInfo();

  // console.log("instructor profile", data);

  return (
    <div className="p-5">
      <Title
        level="title32"
        className="text-theme-primary !font-bold border-b pb-2"
      >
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
          <>
            <div className="bg-[#F9F9F9] p-5 rounded-lg space-y-6">
              <div className="flex flex-col md:flex-row md:items-start md:gap-x-10 gap-y-6">
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">First Name</h2>
                  <p className="text-gray mt-1">
                    {data?.userdata?.name || "Not Provided Yet"}
                  </p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Last Name</h2>
                  <p className="text-gray mt-1">
                    {data?.userdata?.last_name || "Not Provided Yet"}
                  </p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Email</h2>
                  <p className="text-gray mt-1">
                    {data?.userdata?.email || "Not Provided Yet"}
                  </p>
                </div>
              </div>

              {/* Row 2 */}
              <div className="flex flex-col md:flex-row md:items-start md:gap-x-10 gap-y-6">
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">User Name</h2>
                  <p className="text-gray mt-1">
                    {data?.userdata?.name || "Not Provided Yet"}
                  </p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Phone Number</h2>
                  <p className="text-gray mt-1">
                    {data?.userdata?.phone || "Not Provided Yet"}
                  </p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Age</h2>
                  <p className="text-gray mt-1">
                    {data?.userdata?.age || "Not Provided Yet"}
                  </p>
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex flex-col md:flex-row md:justify-start md:gap-10 gap-4">
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Gender</h2>
                  <p className="text-gray mt-1">
                    {data?.userdata?.gender || "Not Provided Yet"}
                  </p>
                </div>
                <div className="w-full md:w-[20%]">
                  <h2 className="text-lg md:text-xl">Registration Date</h2>
                  <p className="text-gray mt-1">
                    {Date(data?.userdata?.created_at) || "Not Provided Yet"}
                  </p>
                </div>
              </div>

              {/* Bio */}
              <div>
                <h2 className="text-lg md:text-xl py-2">Bio</h2>
                <p className="text-gray mt-1 w-full">
                  {data?.userdata?.bio || "Not Provided Yet"}
                </p>
              </div>
            </div>

            <div className="bg-[#F9F9F9] p-6 rounded-lg my-6">
              <Title level="title32" className="text-theme-primary">
                Education
              </Title>
              <div className="mt-8 space-y-4">
                {data?.education?.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 dark:bg-[#1f1f1f]"
                  >
                    <div className="min-w-[45px] min-h-[45px] flex items-center justify-center rounded-full bg-theme-primary text-white font-bold text-lg">
                      {step.id}
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-theme-primary mb-1">
                        {step?.title || "Not Provided Yet"}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {step?.institute || "Not Provided Yet"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* <div className="bg-[#F9F9F9] p-6 rounded-lg my-6">
              <Title level="title32" className="text-theme-primary">
                Experience
              </Title>
              <div className="mt-8 space-y-4">
                {data?.experience?.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 dark:bg-[#1f1f1f]"
                  >
                    <div className="min-w-[45px] min-h-[45px] flex items-center justify-center rounded-full bg-theme-primary text-white font-bold text-lg">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-semibold text-theme-primary mb-1">
                        {step?.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {step?.institute}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div> */}
          </>
        ) : (
          <InstructorEditPassword />
        )}
      </div>
    </div>
  );
};

export default InstructorProfile;
