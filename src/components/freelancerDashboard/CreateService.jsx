import CommonImageUploader from "@/common/CommonImageUploader";
import Title from "@/common/Title";
import React from "react";
import { useForm } from "react-hook-form";

const CreateService = () => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Profile form submitted:", data);
  };
  return (
    <div className="p-5">
      <Title level="title32" className="text-theme-primary !font-bold">
        Create Service
      </Title>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* service title */}
          <div>
            <label className="block mb-1 font-medium">Service Title</label>
            <input
              type="text"
              placeholder="enter your service tittle name"
              {...register("serviceTitle")}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {/*price*/}
          <div>
            <label className="block mb-1 font-medium">Price</label>
            <input
              type="text"
              placeholder="enter your service price"
              {...register("price")}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          {/* What Can I Do For Starter About This Gig */}
          <div>
            <label className="block mb-1 font-medium">
              What Can I Do For Starter About This Gig
            </label>
            <textarea
              rows={4}
              placeholder="enter your service tittle name"
              {...register("firstGig")}
              className="w-full border rounded-md px-3 py-2 resize-none"
            ></textarea>
          </div>
          {/* About this Gig */}
          <div>
            <label className="block mb-1 font-medium">About this Gig</label>
            <textarea
              rows={4}
              placeholder="About this Gig"
              {...register("firstGig")}
              className="w-full border rounded-md px-3 py-2 resize-none"
            ></textarea>
          </div>
        </div>

        {/* Why Work With Me */}
        <div>
          <label className="block mb-1 font-medium">Why Work With Me</label>
          <textarea
            rows={4}
            placeholder="say about this here"
            {...register("bio")}
            className="w-full border rounded-md px-3 py-2 resize-none"
          ></textarea>
        </div>

        {/* Image Uploader */}
        <div className="mt-4 space-y-4">
          <label className="block font-medium">Upload Image</label>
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
    </div>
  );
};

export default CreateService;
