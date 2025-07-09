import { DoubleMan, Student, Video } from "@/assets/icon";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";

const InstructorNavbar = () => {
  return (
    <div
      className="bg-theme-secondary my-8 py-12 px-4 rounded-lg bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage: `url(${ImageProvider.commonnavbar})`,
      }}
    >
      <div className="flex gap-6">
        <img src={ImageProvider.student} alt="image" />
        <div className="mt-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-semibold">Kabir Nishat</h2>
            <Student />
          </div>
          <p>Instructor</p>
          <div className="flex gap-4 mt-4">
            <div className="flex items-center gap-2">
              <DoubleMan />
              <p className="text-gray">6546 Student</p>
            </div>
            <div className="flex items-center gap-2">
              <Video />
              <p className="text-gray">24 Course</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorNavbar;
