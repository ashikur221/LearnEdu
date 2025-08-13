import React, { useState } from "react";
import CourseModuleSidebar from "./CourseModuleSidebar";
import CourseVideoPlayer from "./CourseVideoPlayer";
import courseModules from "./courseModules";
import image from "../../../assets/images/thumbnail1.png";

const OpenCourseDetails = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [activeLessonId, setActiveLessonId] = useState(null);

  const handleSelectVideo = (lesson) => {
    if (lesson?.url) {
      setSelectedVideo(lesson.url);
      setActiveLessonId(lesson.id);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-5 m-5">
      <div className="w-full lg:w-1/4">
        <CourseModuleSidebar
          modules={courseModules}
          activeLessonId={activeLessonId}
          onSelectLesson={handleSelectVideo}
        />
      </div>
      <div className="w-full lg:w-3/4 xl:mt-18">
        <CourseVideoPlayer
          url={selectedVideo}
          showThumbnail={!selectedVideo}
          thumbnail={image}
        />
      </div>
    </div>
  );
};

export default OpenCourseDetails;
