import CustomGenderSelect from "@/common/CustomGenderSelect";
import Title from "@/common/Title";
import React from "react";
import { useForm } from "react-hook-form";

const AddTeacher = () => {
  const { register, handleSubmit, reset, setValue } = useForm();
  const onSubmit = (data) => {
    console.log(data);
    reset();
  };
  return (
    <div className="p-5">
      <Title
        level="title32"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Add Teacher
      </Title>
      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 my-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Name */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              First Name
            </label>
            <input
              {...register("firstname", { required: "First name is required" })}
              type="text"
              placeholder="Enter your first name"
              className="w-full border rounded-xl py-3 px-4"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              Last Name
            </label>
            <input
              {...register("lastname", { required: "Last name is required" })}
              type="text"
              placeholder="Enter your last name"
              className="w-full border rounded-xl py-3 px-4"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              User Name
            </label>
            <input
              {...register("username", { required: "User name is required" })}
              type="text"
              placeholder="Enter your user name"
              className="w-full border rounded-xl py-3 px-4"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              Phone number
            </label>
            <input
              {...register("number", { required: "Phone number is required" })}
              type="text"
              placeholder="Enter your phone number"
              className="w-full border rounded-xl py-3 px-4"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Gender */}
          <div className="">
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
        <div>
          <label className="block mb-1 font-medium">Bio</label>
          <textarea
            rows={4}
            placeholder="Write something about yourself"
            {...register("bio")}
            className="w-full border rounded-md px-3 py-2 resize-none"
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-theme-secondary hover:bg-theme-primary text-white px-8 py-2 rounded-xl cursor-pointer w-full text-center"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default AddTeacher;
