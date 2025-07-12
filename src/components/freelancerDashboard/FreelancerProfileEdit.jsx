import React, { useState } from "react";
import { useForm } from "react-hook-form";
import DeleteStudentAccount from "../studentDashboardComponent/DeleteStudentAccount";
import CommonImageUploader from "@/common/CommonImageUploader";
import CustomGenderSelect from "@/common/CustomGenderSelect";

const FreelancerProfileEdit = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Profile form submitted:", data);
  };

  return (
    <div className="p-5">
      <div className="mb-6 flex items-center justify-between border-b pb-4">
        <h2 className="text-xl md:text-2xl font-semibold text-[#1f1f1f]">
          Edit Profile
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          type="button"
          className="bg-theme-secondary hover:bg-theme-primary text-white px-6 py-2 rounded-xl cursor-pointer"
        >
          Delete Account
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Grid Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Name */}
          <div>
            <label className="block mb-1 font-medium">First Name</label>
            <input
              type="text"
              placeholder="Enter your first name"
              {...register("firstName")}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-1 font-medium">Last Name</label>
            <input
              type="text"
              placeholder="Enter your last name"
              {...register("lastName")}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* User Name */}
          <div>
            <label className="block mb-1 font-medium">User Name</label>
            <input
              type="text"
              placeholder="Enter your user name"
              {...register("userName")}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block mb-1 font-medium">Phone Number</label>
            <input
              type="text"
              placeholder="Enter your phone number"
              {...register("phone")}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Gender */}
          <div className="mt-4">
            <CustomGenderSelect register={register} setValue={setValue} />
          </div>

          {/* Registration Date */}
          <div>
            <label className="block mb-1 font-medium">Registration Date</label>
            <input
              type="date"
              {...register("registrationDate")}
              className="w-full border rounded-md px-3 py-2 text-gray"
            />
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="block mb-1 font-medium">Bio</label>
          <textarea
            rows={4}
            placeholder="Write something about yourself"
            {...register("bio")}
            className="w-full border rounded-md px-3 py-2 resize-none"
          ></textarea>
        </div>
        {/* Document Uploader */}
        <div className="mt-2 space-y-4">
          <label className="block font-medium">Document Upload</label>
          <CommonImageUploader name="profileImage" setValue={setValue} />
        </div>

        {/* Buttons */}
        <button
          type="submit"
          className="bg-theme-secondary hover:bg-theme-primary text-white px-8 py-2 rounded-xl cursor-pointer w-full text-center"
        >
          Save
        </button>
      </form>
      <DeleteStudentAccount
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
    </div>
  );
};

export default FreelancerProfileEdit;
