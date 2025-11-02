import CommonButton from "@/common/CommonButton";
import { ImageProvider } from "@/lib/ImageProvider";
import { X } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const roles = ["Learner", "Instructor", "Institution", "Freelancer"];

const roleImages = {
  Learner: ImageProvider.learner,
  Instructor: ImageProvider.instructors,
  Institution: ImageProvider.institutions,
  Freelancer: ImageProvider.seller,
};

const SelectYourRole = () => {
  const [selectedRole, setSelectedRole] = useState("Learner");
  console.log(selectedRole);

  return (
    <div className="relative section-padding-x section-padding-y">
      <h1 className="text-2xl lg:text-4xl font-semibold mb-6">
        Select Your Role
      </h1>

      <Link
        to={"/"}
        className="absolute top-6 right-6 cursor-pointer bg-blue-200 p-2 rounded-full"
      >
        <X size={24} />
      </Link>

      <div className="flex flex-wrap gap-4">
        {roles.map((role) => {
          const isSelected = selectedRole === role;
          return (
            <div
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`cursor-pointer flex items-center gap-3 px-4 py-2 rounded-xl border transition-all duration-200 min-w-[140px] 
              ${
                isSelected
                  ? "border-theme-primary text-theme-primary"
                  : "border-gray-300 text-gray-800 hover:border-theme-primary hover:text-theme-primary"
              }`}
            >
              <div
                className={`w-5 h-5 border-2 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isSelected ? "border-theme-primary" : "border-gray-400"
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    isSelected ? "bg-theme-primary" : "bg-transparent"
                  }`}
                ></div>
              </div>
              <span className="font-medium">{role}</span>
            </div>
          );
        })}
      </div>

      {selectedRole && (
        <div className="mt-20 flex items-center justify-center">
          <img
            src={roleImages[selectedRole]}
            alt={`${selectedRole} image`}
            className="rounded-xl"
          />
        </div>
      )}
      <Link
        state={{ role: selectedRole }}
        to={`/signup`}
        className="flex justify-center mt-18"
      >
        <CommonButton type="submit" className="w-[10%]">
          Done
        </CommonButton>
      </Link>
    </div>
  );
};

export default SelectYourRole;
