import React, { useState } from "react";
import CourseVideoPlayer from "./CourseVideoPlayer";

const VideoWithTabs = ({ videoUrl, thumbnail }) => {
  const [activeTab, setActiveTab] = useState("Overview");

  // Tab content data
  const tabContent = {
    Overview:
      "This comprehensive UI/UX Design course is designed for beginners and intermediate learners aiming to build a strong foundation in user-centered design. Through a blend of theory, hands-on projects, and real-world case studies, you'll learn to create intuitive, visually appealing, and functional digital experiences.",
    Notebook:
      "Your course notes and annotations will appear here. Take notes as you watch the videos to reinforce your learning.",
    Transcript:
      "Video transcript will be displayed here. Follow along with the spoken content of the video lessons.",
  };

  return (
    <div className="w-full bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow">
      {/* Video Player */}
      <CourseVideoPlayer
        url={videoUrl}
        showThumbnail={!videoUrl}
        thumbnail={thumbnail}
      />

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <ul className="flex flex-wrap -mb-px">
          {Object.keys(tabContent).map((tabName) => (
            <li key={tabName} className="mr-2">
              <button
                onClick={() => setActiveTab(tabName)}
                className={`inline-block p-4 border-b-2 rounded-t-lg ${
                  activeTab === tabName
                    ? "text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500"
                    : "border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                }`}
              >
                {tabName}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tab Content */}
      <div className="p-6 bg-white dark:bg-gray-800">
        <p className="text-gray-700 dark:text-gray-300">
          {tabContent[activeTab]}
        </p>
      </div>
    </div>
  );
};

export default VideoWithTabs;
