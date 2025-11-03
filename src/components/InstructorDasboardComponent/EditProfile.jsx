/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import DeleteStudentAccount from "../studentDashboardComponent/DeleteStudentAccount";
import CustomGenderSelect from "@/common/CustomGenderSelect";
import { CgProfile } from "react-icons/cg";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import toast from "react-hot-toast";
import useGetProfile from "@/hooks/generalHooks/useGetProfile";
import useUpdateProfile from "@/hooks/generalHooks/useUpdateProfile";
import { FiLoader } from "react-icons/fi";
import { ImageUrl } from "@/utils/data";
import UpdateEducation from "@/common/UpdateEducation";
import UpdateSocialLink from "@/common/UpdateSocialLink";

const EditProfile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const { register, handleSubmit, setValue } = useForm();
  const axiosSecure = useAxiosSecure();
  const [isImageBroken, setIsImageBroken] = useState(false);

  const { data } = useGetProfile();
  const { mutate: updateProfile } = useUpdateProfile();

  useEffect(() => {
    if (data) {
      setValue("name", data.name);
      setValue("last_name", data.last_name);
      setValue("age", data.age);
      setValue("email", data.email);
      setValue("phone", data.phone);
      setValue("gender", data.gender);
      setValue("address", data.address);
      setValue("bio", data.bio);
      setImage(ImageUrl + data.avatar);
    }
  }, [data, setValue]);

  const onSubmit = async (data) => {
    updateProfile(data);
  };

  const [image, setImage] = useState("");
  console.log(image);

  const handleUploadImage = () => {
    document.getElementById("image_input").click();
  };

  const handleFileChange = async (e) => {
    e.preventDefault();
    const file = e.target.files[0];
    if (file) {
      const toastId = toast.loading("Uploading profile image...");

      try {
        const res = await axiosSecure.post(
          "/profile-image",
          { avatar: file },
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        if (res) {
          toast.success(res?.data?.message, { id: toastId });
        }
      } catch (error) {
        toast.error(error?.response?.data?.error, { id: toastId });
      }

      setProfileImage(file);
      const imageURL = URL.createObjectURL(file);
      setImage(imageURL);
      setIsImageBroken(false);
    }
  };

  return (
    <div className="p-5">
      <div className="mb-6 flex items-center justify-between border-b pb-4">
        <h2 className="text-xl md:text-2xl font-semibold text-[#1f1f1f] mb-6">
          Edit Profile
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          type="button"
          className="bg-theme-secondary hover:bg-theme-primary text-white px-6 py-2 rounded-xl"
        >
          Delete Account
        </button>
      </div>

      <div className="text-center flex flex-col items-center">
        <input
          type="file"
          name="image"
          id="image_input"
          className="hidden"
          onChange={handleFileChange}
        />
        <div className="w-[150px] h-[150px] rounded-full dark:border-slate-700 border border-[#e5eaf2] flex items-center justify-center overflow-hidden">
          {image === "" || isImageBroken ? (
            <CgProfile className="text-[10rem] text-[#e5eaf2] dark:text-slate-500" />
          ) : (
            <img
              src={image}
              alt="profile"
              className="w-full h-full object-cover rounded-full"
              onError={() => setIsImageBroken(true)}
            />
          )}
        </div>

        <button
          className="px-4 py-2 bg-theme-primary text-white rounded-md mt-5 cursor-pointer"
          onClick={handleUploadImage}
        >
          Upload profile
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Profile image */}
        <div className="mb-6 flex items-center flex-col gap-5 justify-center"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* First Name */}
          <div>
            <label className="block mb-1 font-medium">First Name</label>
            <input
              type="text"
              placeholder="Enter your first name"
              {...register("name")}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-1 font-medium">Last Name</label>
            <input
              type="text"
              placeholder="Enter your last name"
              {...register("last_name")}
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

          {/* Age */}
          <div>
            <label className="block mb-1 font-medium">Your Age</label>
            <input
              type="number"
              placeholder="Enter your Age"
              {...register("age")}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/* Gender */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="">
            <CustomGenderSelect register={register} setValue={setValue} />
          </div>

          {/* Location */}
          <div>
            <label className="block mb-1 font-medium">Location</label>
            <input
              type="text"
              placeholder="Enter your location"
              {...register("address")}
              className="w-full border rounded-md px-3 py-2"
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

        {/* Buttons */}
        <button
          type="submit"
          className="bg-theme-secondary hover:bg-theme-primary text-white px-8 py-2 rounded-xl cursor-pointer w-full text-center"
        >
          {updateProfile?.isLoading ? (
            <FiLoader className="text-[1.5rem] animate-spin text-white text-center" />
          ) : (
            "Save"
          )}
        </button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-10">
        <UpdateEducation />
        <UpdateSocialLink />
      </div>

      <DeleteStudentAccount
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
    </div>
  );
};

export default EditProfile;
