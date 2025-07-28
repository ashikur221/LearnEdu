import React, { useState } from 'react';
import CourseModuleSidebar from './CourseModuleSidebar';
import CourseVideoPlayer from './CourseVideoPlayer';
import courseModules from './courseModules';

const OpenCourseDetails = () => {
    // Default to first lesson of first module
    const [selectedVideo, setSelectedVideo] = useState(courseModules[0]?.lessons[0]?.url || '');

    return (
        <div className='flex gap-5 m-5'>
            <div className="w-1/4 ">
                <CourseModuleSidebar
                    modules={courseModules}
                    onSelectVideo={setSelectedVideo}
                />
            </div>
            <div className="w-3/4 border rounded-2xl">
                <CourseVideoPlayer url={selectedVideo} />
            </div>
        </div>
    );
};

export default OpenCourseDetails;