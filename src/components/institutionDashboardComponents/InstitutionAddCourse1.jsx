import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Title from "@/common/Title";
import { AiOutlinePlus } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import CommonButton from "@/common/CommonButton";
import { CirclePlus } from "lucide-react";

const InstitutionAddCourse1 = () => {
  const { register, handleSubmit } = useForm();
  const [video, setVideo] = useState("");

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };
  const handleVideoUpload = () => {
    document.getElementById("video_input").click();
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const videoURL = URL.createObjectURL(file);
      setVideo(videoURL);
    }
  };

  return (
    <div className="p-5">
      <Title
        level="title32"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Add Chapter
      </Title>
      {/* chapter title */}
      <form>
        <div>
          <label className="block text-theme-primary font-semibold mt-4 mb-2">
            Chapter Title
          </label>
          <input
            {...register("title", { required: "Title is required" })}
            type="text"
            placeholder="Enter your chapter name..."
            className="w-full border rounded-xl py-3 px-4"
          />
        </div>
      </form>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <h2 className="font-bold text-theme-primary border-b py-4 text-xl">
          Add Module
        </h2>

        {/* Module Name */}
        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Module Name
          </label>
          <input
            {...register("module", { required: "Module is required" })}
            type="text"
            placeholder="Enter your module name..."
            className="w-full border rounded-xl py-3 px-4"
          />
        </div>

        {/* Upload Video */}
        <div>
          <label className="block text-theme-primary font-semibold my-4">
            Upload Video
          </label>
          <input
            type="file"
            accept="video/*"
            id="video_input"
            className="hidden"
            {...register("video", { required: "Video is required" })}
            onChange={handleVideoChange}
          />

          {video === "" ? (
            <div
              onClick={handleVideoUpload}
              className="w-full flex flex-col items-center justify-center bg-white border-2 border-dashed border-theme-secondary rounded-xl py-10 cursor-pointer hover:bg-green-50 transition"
            >
              <AiOutlinePlus className="text-[2rem] text-theme-primary" />
              <p className="mt-2 text-theme-primary font-medium">
                Upload your video
              </p>
            </div>
          ) : (
            <div className="relative w-full h-[250px]">
              <video
                src={video}
                controls
                className="w-full h-full object-cover rounded"
              />
              <MdDelete
                className="text-[2rem] text-white bg-[#bf0b0bad] p-1 absolute top-0 right-0 cursor-pointer rounded-lg"
                onClick={() => setVideo("")}
              />
            </div>
          )}
        </div>
      </form>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <h2 className="font-bold text-theme-primary border-b py-3 text-lg">
          Add Quiz
        </h2>
        {/* Question Name */}
        <div>
          <label className="block text-theme-primary font-meduium mb-2">
            Question Name
          </label>
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            placeholder="Enter your question name..."
            className="w-full border rounded-xl py-3 px-4"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-theme-primary font-medium mb-2">
              Option1
            </label>
            <input
              type="text"
              placeholder="Enter your opton1"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>
          <div>
            <label className="block text-theme-primary font-medium mb-2">
              Option2
            </label>
            <input
              type="text"
              placeholder="Enter your opton2"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>
          <div>
            <label className="block text-theme-primary font-medium mb-2">
              Option3
            </label>
            <input
              type="text"
              placeholder="Enter your opton3"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>
          <div>
            <label className="block text-theme-primary font-medium mb-2">
              Option4
            </label>
            <input
              type="text"
              placeholder="Enter your opton4"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>
        </div>
        <div className="flex justify-end my-4">
          <CommonButton className="flex items-center gap-2">
            <CirclePlus />
            Add Quiz
          </CommonButton>
        </div>
      </form>
      <div className="border-b-2 pb-4">
        <CommonButton className="flex items-center gap-2">
          <CirclePlus />
          Add Module
        </CommonButton>
      </div>
      <CommonButton className="w-full my-6 flex items-center justify-center gap-2 !text-center">
        <CirclePlus />
        Add Chapter
      </CommonButton>
    </div>
  );
};

export default InstitutionAddCourse1;
