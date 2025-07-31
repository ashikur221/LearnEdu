import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Title from "@/common/Title";
import { Link } from "react-router-dom";

const InstitutionAddCourse1 = () => {
  const { register, handleSubmit, reset } = useForm();
  const [videoPreview, setVideoPreview] = useState(null);
  const [chapters, setChapters] = useState([]);

  const onSubmit = (data) => {
    const newChapter = {
      ...data,
      videoPreview,
    };

    setChapters((prev) => [...prev, newChapter]);
    reset();
    setVideoPreview(null);
  };

  const handleDelete = (index) => {
    setChapters((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="p-5">
      <Title
        level="title32"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Chapter
      </Title>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 my-4">
        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Title
          </label>
          <input
            {...register("title", { required: "Title is required" })}
            type="text"
            placeholder="Enter your text"
            className="w-full border rounded-xl py-3 px-4"
          />
        </div>

        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Description
          </label>
          <textarea
            {...register("description", {
              required: "Description is required",
            })}
            rows="5"
            placeholder="Write your description..."
            className="w-full border rounded-xl py-3 px-4 resize-none"
          />
        </div>

        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Video Title
          </label>
          <input
            {...register("videoTitle", { required: "Video Title is required" })}
            type="text"
            placeholder="Enter your text"
            className="w-full border rounded-xl py-3 px-4"
          />
        </div>

        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Live Link
          </label>
          <input
            {...register("liveLink", { required: "Live Link is required" })}
            type="text"
            placeholder="Enter your text"
            className="w-full border rounded-xl py-3 px-4"
          />
        </div>

        {/* Video Upload */}
        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Upload a Video
          </label>
          <div className="flex flex-col lg:flex-row items-center gap-4">
            <input
              type="file"
              accept="video/*"
              className="hidden"
              id="videoUpload"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const url = URL.createObjectURL(file);
                  setVideoPreview(url);
                }
              }}
            />
            <label
              htmlFor="videoUpload"
              className="cursor-pointer inline-block px-6 py-2 bg-theme-secondary hover:bg-theme-primary text-white rounded-xl"
            >
              Upload Video
            </label>
            {videoPreview ? (
              <video
                src={videoPreview}
                controls
                className="w-full max-w-md rounded-lg border"
              />
            ) : (
              <p className="text-gray-500 text-sm">
                Max 50MB | MP4, WebM, etc.
              </p>
            )}
          </div>
        </div>

        <div className="pt-4 flex justify-center lg:justify-end gap-6">
          <button
            type="submit"
            className="bg-theme-secondary text-white hover:bg-theme-primary px-6 py-2.5 rounded-xl cursor-pointer"
          >
            Add Module
          </button>
          <Link to={"/institution-dashboard/add-course"}>
            <button
              type="button"
              disabled={chapters.length === 0}
              onClick={() => {
                console.log("Saving chapters:", chapters);
              }}
              className={`px-6 py-2.5 rounded-xl font-medium transition ${
                chapters.length === 0
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-theme-secondary text-white hover:bg-theme-primary cursor-pointer"
              }`}
            >
              Save
            </button>
          </Link>
        </div>
      </form>

      {/* Chapter List */}
      {chapters.length > 0 && (
        <>
          <Title level="title32" className="font-semibold text-theme-primary">
            Your Added Chapters
          </Title>
          <div className="mt-2 grid grid-cols-1 lg:grid-cols-2 gap-4">
            {chapters.map((chapter, idx) => (
              <div
                key={idx}
                className="border border-gray-300 rounded-xl p-4 space-y-2 bg-white shadow-sm"
              >
                <h3 className="text-xl font-semibold text-theme-primary">
                  {chapter.title}
                </h3>
                <p className="text-gray-600">{chapter.description}</p>
                <p className="text-sm font-medium text-gray-800">
                  📺 {chapter.videoTitle} | 🔗{" "}
                  <a
                    href={chapter.liveLink}
                    className="text-blue-500 underline"
                  >
                    {chapter.liveLink}
                  </a>
                </p>
                {chapter.videoPreview && (
                  <video
                    src={chapter.videoPreview}
                    controls
                    className="w-full max-w-md rounded-lg"
                  />
                )}
                <button
                  onClick={() => handleDelete(idx)}
                  className="mt-2 px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition cursor-pointer"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default InstitutionAddCourse1;
