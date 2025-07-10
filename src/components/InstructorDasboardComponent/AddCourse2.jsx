import Title from "@/common/Title";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const AddCourse2 = () => {
  const [video, setVideo] = useState(null);
  return (
    <div className="p-5">
      <Title
        level="title48"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Chapter
      </Title>
      <div className="w-full space-y-4 my-4">
        {/* Course Name */}
        <div>
          <label className="block text-theme-primary  font-semibold mb-2">
            Tittle
          </label>
          <input
            type="text"
            placeholder="Enter your text"
            className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-theme-primary font-semibold mb-2">
            Description
          </label>
          <textarea
            rows="5"
            placeholder="Write your description..."
            className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary resize-none"
          ></textarea>
        </div>
        {/* video tittle */}
        <div>
          <label className="block text-theme-primary  font-semibold mb-2">
            Video Tittle
          </label>
          <input
            type="text"
            placeholder="Enter your text"
            className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
          />
        </div>
        {/* video link */}
        <div>
          <label className="block text-theme-primary  font-semibold mb-2">
            Live Link
          </label>
          <input
            type="text"
            placeholder="Enter your text"
            className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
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
              id="videoUpload"
              accept="video/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const videoURL = URL.createObjectURL(file);
                  setVideo(videoURL);
                }
              }}
            />
            <label
              htmlFor="videoUpload"
              className="cursor-pointer inline-block px-6 py-2 bg-theme-secondary hover:bg-theme-primary text-white rounded-xl shadow-md hover:bg-opacity-90 transition w-fit"
            >
              Upload Video
            </label>

            {video ? (
              <video
                src={video}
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

        {/* Next Button */}
        <div className="pt-4 flex gap-4">
          <button className=" bg-theme-secondary text-white hover:bg-theme-primary px-6 py-2.5 rounded-xl font-medium hover:bg-opacity-90 transition cursor-pointer">
            Add another Module
          </button>
          <Link to={`/instructor-dashboard/add-chapter1`}>
            <button className=" bg-theme-secondary text-white hover:bg-theme-primary px-6 py-2.5 rounded-xl font-medium hover:bg-opacity-90 transition cursor-pointer">
              Next
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AddCourse2;
