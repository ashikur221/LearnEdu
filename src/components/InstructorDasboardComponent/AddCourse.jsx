//* eslint-disable react-hooks/exhaustive-deps */
// AddCourse.jsx
import Title from "@/common/Title";
import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import React, { useEffect, useState } from "react";
import { IoChevronDown } from "react-icons/io5";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiLoader } from "react-icons/fi";
import useCourseCategory from "@/hooks/courseHooks/useCourseCategory";
import { X } from "lucide-react";

const AddCourse = () => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedCatName, setSelectedCatName] = useState("Select Option");
  const [isLoading, setIsLoading] = useState(false);

  const { token } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { data: categories } = useCourseCategory();

  // ---------- Close dropdown when clicking outside ----------
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest(".dropdown")) setIsDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ---------- File preview ----------
  const onThumbnailChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnailFile(file);
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };

  const onVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  // ---------- FORM SUBMIT ----------
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      Object.keys(data).forEach((key) => formData.append(key, data[key]));
      if (thumbnailFile) formData.append("image", thumbnailFile);
      if (videoFile) formData.append("video", videoFile);

      const res = await axiosSecure.post("/instructor-course-add", formData, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });
      if (res.data.success) {
        toast.success(res.data.message);
      }
      reset();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-5">
      <Title
        level="title32"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Add New Course
      </Title>

      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-4 my-4">
        {/* ---------- Title ---------- */}
        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Title
          </label>
          <input
            type="text"
            placeholder="Enter course title"
            className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            {...register("title", { required: "Title is required" })}
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* ---------- Description ---------- */}
        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Description
          </label>
          <textarea
            rows={5}
            placeholder="Write course description..."
            className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary resize-none"
            {...register("description", {
              required: "Description is required",
            })}
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* ---------- Grid (Category + Prices + Date) ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ---- Category (shows name, stores id) ---- */}
          <div className="w-full">
            <label className="block text-theme-primary font-semibold mb-2">
              Select Your Category
            </label>
            <div className="relative dropdown w-full">
              <button
                type="button"
                className="bg-[#fff] dark:bg-transparent dark:border-slate-600 dark:text-[#abc2d3] border border-[#d1d1d1] rounded-xl w-full justify-between px-4 py-3 flex items-center gap-8 cursor-pointer"
                onClick={() => setIsDropdownOpen((v) => !v)}
              >
                {selectedCatName}
                <IoChevronDown
                  className={`${
                    isDropdownOpen ? "rotate-180" : "rotate-0"
                  } transition-all duration-300 text-[1.2rem]`}
                />
              </button>

              <div
                className={`${
                  isDropdownOpen
                    ? "z-[1] opacity-100 scale-100"
                    : "z-[-1] opacity-0 scale-95"
                } w-full absolute top-14 left-0 right-0 z-40 dark:bg-slate-800 bg-[#fff] rounded-xl flex flex-col overflow-hidden transition-all duration-300 ease-in-out`}
                style={{ boxShadow: "0 15px 60px -15px rgba(0,0,0,0.3)" }}
              >
                {categories?.map((cat) => (
                  <p
                    key={cat.id}
                    className="py-2 px-4 dark:hover:bg-slate-900/40 hover:bg-[#ececec] transition-all duration-200 cursor-pointer"
                    onClick={() => {
                      setSelectedCatName(cat.name);
                      setValue("category_id", cat.id);
                      setIsDropdownOpen(false);
                    }}
                  >
                    {cat.name}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* ---- Duration ---- */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              Duration
            </label>
            <input
              type="text"
              placeholder="e.g. 6 weeks"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
              {...register("duration")}
            />
          </div>

          {/* ---- Base Amount ---- */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              Base Amount
            </label>
            <input
              type="text"
              placeholder="Enter base amount"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
              {...register("base_price")}
            />
          </div>

          {/* ---- Offer Price ---- */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              Offer Price
            </label>
            <input
              type="text"
              placeholder="Enter offer price"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
              {...register("offer_price")}
            />
          </div>

          {/* ---- Deadline ---- */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              Course Deadline
            </label>
            <input
              type="date"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
              {...register("deadline")}
            />
          </div>
        </div>

        {/* ---------- Thumbnail + Video (side‑by‑side) ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* ---- Thumbnail ---- */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              Upload Thumbnail
            </label>
            <div className="flex items-center gap-4">
              <input
                type="file"
                name="image"
                id="thumb"
                accept="image/*"
                className="hidden"
                onChange={onThumbnailChange}
              />
              <label
                htmlFor="thumb"
                className="cursor-pointer inline-block px-6 py-2 bg-theme-secondary hover:bg-theme-primary text-white rounded-xl shadow-md hover:bg-opacity-90 transition"
              >
                Upload Image
              </label>

              {thumbnailPreview ? (
                <div className="relative w-[120px] h-[80px]">
                  <img
                    src={thumbnailPreview}
                    alt="thumb"
                    className="w-full h-full object-cover rounded-lg border"
                  />

                  {/* Delete button */}
                  <button
                    type="button"
                    onClick={() => {
                      setThumbnailPreview(null);
                      setThumbnailFile(null);
                      setValue("image", null);
                    }}
                    className="absolute -top-2 -right-2 bg-red-600 text-white w-4 h-4 rounded-full text-xs flex items-center justify-center shadow cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Max 2 MB | JPG/PNG</p>
              )}
            </div>
          </div>

          {/* ---- Intro Video ---- */}
          <div>
            <label className="block text-theme-primary font-semibold mb-2">
              Upload Intro Video
            </label>
            <div className="flex items-center gap-4">
              <input
                type="file"
                id="video"
                accept="video/*"
                className="hidden"
                onChange={onVideoChange}
              />
              <label
                htmlFor="video"
                className="cursor-pointer inline-block px-6 py-2 bg-theme-secondary hover:bg-theme-primary text-white rounded-xl shadow-md hover:bg-opacity-90 transition"
              >
                Upload Video
              </label>

              {videoPreview ? (
                <div className="relative w-[180px] h-[100px]">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full h-full object-cover rounded-lg border"
                  />

                  {/* Delete button */}
                  <button
                    type="button"
                    onClick={() => {
                      setVideoPreview(null);
                      setVideoFile(null);
                      setValue("video", null);
                    }}
                    className="absolute -top-2 -right-2 bg-red-600 text-white w-4 h-4 rounded-full text-xs flex items-center justify-center shadow cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <p className="text-gray-500 text-sm">Max 50 MB | MP4/WebM</p>
              )}
            </div>
          </div>
        </div>

        {/* ---------- Submit ---------- */}
        <button
          type="submit"
          className="w-full bg-theme-secondary text-white hover:bg-theme-primary py-2.5 mt-6 rounded-xl text-lg font-medium hover:bg-opacity-90 transition cursor-pointer"
        >
          {isLoading ? (
            <FiLoader className="text-[1.5rem] animate-spin text-white text-center flex justify-center w-full" />
          ) : (
            "Next"
          )}
        </button>
      </form>
    </div>
  );
};

export default AddCourse;
