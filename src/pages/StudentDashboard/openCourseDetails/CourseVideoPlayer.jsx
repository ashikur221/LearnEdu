import React, { useState } from "react";

const CourseVideoPlayer = ({ url, showThumbnail, thumbnail }) => {
  const [activeTab, setActiveTab] = useState("overview");

  // Tab content data
  const tabContent = {
    overview: {
      title: "Overview",
      content:
        "This comprehensive UI/UX Design course is designed for beginners and intermediate learners aiming to build a strong foundation in user-centered design. Through a blend of theory, hands-on projects, and real-world case studies, you'll learn to create intuitive, visually appealing, and functional digital experiences.",
    },
    notes: {
      title: "Notes",
      content:
        "Your personal notes will appear here. Add key takeaways, reminders, and important concepts as you progress through the course material.",
    },
    transcript: {
      title: "Transcript",
      content:
        "Full video transcript will be displayed here. Follow along with the spoken content and refer back to specific sections as needed.",
    },
  };

  return (
    <div className="w-full rounded-2xl overflow-hidden">
      <div className="min-h-[200px] lg:min-h-[350px] xl:h-[500px]">
        {showThumbnail ? (
          <img
            src={thumbnail}
            alt="Course Thumbnail"
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <video
            src={url}
            controls
            className="w-full h-full object-contain bg-black rounded-2xl"
          />
        )}
      </div>

      {!showThumbnail && (
        <>
          <ul className="flex items-center justify-between lg:gap-5 mt-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              {Object.keys(tabContent).map((tabKey) => (
                <li
                  key={tabKey}
                  className={`${
                    activeTab === tabKey
                      ? "!border-theme-secondary !text-theme-secondary"
                      : ""
                  } px-4 lg:px-6 py-2 text-lg font-medium border-b-2 dark:text-[#abc2d3] text-[#424242] transition duration-300 border-transparent cursor-pointer`}
                  onClick={() => setActiveTab(tabKey)}
                >
                  {tabContent[tabKey].title}
                </li>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button className="bg-theme-primary text-sm text-white px-4 py-2 rounded-xl hover:bg-theme-secondary transition-all duration-300 ease-in-out cursor-pointer">
                PDF
              </button>
              <button className="bg-theme-primary text-sm text-white px-4 py-2 rounded-xl hover:bg-theme-secondary transition-all duration-300 ease-in-out cursor-pointer">
                Live link
              </button>
            </div>
          </ul>

          {/* Tab Content */}
          <div className="p-3 lg:p-4 bg-white dark:bg-gray-800">
            <p className="text-gray-700 dark:text-gray-300">
              {tabContent[activeTab].content}
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default CourseVideoPlayer;
