import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiLoader } from "react-icons/fi";

const UpdateSocialLink = () => {
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();
  const axiosSecure = useAxiosSecure();

  const onSubmit = (data) => {
    console.log(data);
    setLoading(true);
    axiosSecure
      .post("/instructor-information-update", data, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        toast.success(res.data.message);
      })
      .then(() => {
        reset();
      })
      .catch((error) => {
        toast.error(error?.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <div>
      <h2 className="text-lg md:text-2xl font-semibold my-4">
        Update Social Link
      </h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="my-4">
            <label className="block mb-1 font-medium">Add Designation</label>
            <input
              type="text"
              placeholder="Enter your destination"
              {...register("designation", {
                required: "Destination is required",
              })}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          <div className="my-4">
            <label className="block mb-1 font-medium">Year Experience</label>
            <input
              type="number"
              placeholder="Enter your experience"
              {...register("experience", {
                required: "Experience is required",
              })}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="my-4">
            <label className="block mb-1 font-medium">Facebook Link</label>
            <input
              type="text"
              placeholder="Enter your facebook link"
              {...register("facebook_link", {
                required: "Facebook link is required",
              })}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          <div className="my-4">
            <label className="block mb-1 font-medium">Instagram Link</label>
            <input
              type="text"
              placeholder="Enter your instagram link"
              {...register("instagram_link", {
                required: "Instagram link is required",
              })}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="my-4">
            <label className="block mb-1 font-medium">Twitter Link</label>
            <input
              type="text"
              placeholder="Enter your twitter link"
              {...register("twitter_link", {
                required: "Twitter link is required",
              })}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          <div className="my-4">
            <label className="block mb-1 font-medium">Youtube Link</label>
            <input
              type="text"
              placeholder="Enter your youtube link"
              {...register("youtube_link", {
                required: "Youtube link is required",
              })}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="my-4">
            <label className="block mb-1 font-medium">Linkedin Link</label>
            <input
              type="text"
              placeholder="Enter your linkedin link"
              {...register("linkedin_link", {
                required: "Linkedin link is required",
              })}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          {/* <div className="my-4">
            <label className="block mb-1 font-medium">WhatsUp Link</label>
            <input
              type="text"
              placeholder="Enter your whatsup link"
              {...register("whatsapp", { required: "Whatsup is required" })}
              className="w-full border rounded-md px-3 py-2"
            />
          </div> */}
        </div>
        <button
          type="submit"
          className="bg-theme-secondary hover:bg-theme-primary text-white px-8 py-2 rounded-xl cursor-pointer w-full text-center my-2"
        >
          {loading ? (
            <FiLoader className="text-[1.5rem] animate-spin text-white text-center flex justify-center items-center w-full" />
          ) : (
            "Update Social Link"
          )}
        </button>
      </form>
    </div>
  );
};

export default UpdateSocialLink;
