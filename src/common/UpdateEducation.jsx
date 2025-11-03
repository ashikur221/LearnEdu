import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiLoader } from "react-icons/fi";

const UpdateEducation = () => {
  const { register, handleSubmit } = useForm();
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();
  const axiosSecure = useAxiosSecure();
  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const newData = {
        ...data,
        type: "education",
      };
      const res = await axiosSecure.post(
        "/instructor-work-information",
        newData,
        {
          headers: {
            authorization: `Bearer ${token}`,
          },
        }
      );
      toast.success(res.data.message);
    } catch (error) {
      toast.error(error?.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <h2 className="text-lg md:text-2xl font-semibold my-4">
        Update Education
      </h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="my-4">
          <label className="block mb-1 font-medium">Education Title</label>
          <input
            type="text"
            placeholder="Enter your education title"
            {...register("title", { required: "Title is required" })}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Institutions Name</label>
          <input
            type="text"
            placeholder="Enter your institutions name"
            {...register("institute", { required: "Institute is required" })}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>
        <button
          type="submit"
          className="bg-theme-secondary hover:bg-theme-primary text-white px-8 py-2 rounded-xl cursor-pointer w-full text-center my-2"
        >
          {loading ? (
            <FiLoader className="text-[1.5rem] animate-spin text-white text-center flex justify-center items-center w-full" />
          ) : (
            "Update Education"
          )}
        </button>
      </form>
    </div>
  );
};

export default UpdateEducation;
