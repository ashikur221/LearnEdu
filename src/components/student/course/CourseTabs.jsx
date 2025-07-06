


import { useState } from "react";
import OverviewSection from "./OverviewSection";
import { Link } from "react-router-dom";
import CurriculumSection from "./CurriculumSection";
import InstructorSection from "./InstructorSection";
import ReviewSection from "./ReviewSection";



const tabs = [
    { label: "Overview" },
    { label: "Curriculum" },
    { label: "Instructor" },
    { label: "Review" },
];

const firstExample = {
    size: 30,
    value: 2.5,
    edit: false,
};

export default function CourseTabs({ courseData, data2 }) {
    const BASE_URL = import.meta.env.VITE_IMG_URL;
    console.log(data2);
    const [activeTab, setActiveTab] = useState("Overview");


    const content = {
        Overview: (
            <OverviewSection courseData={courseData} />
        ),
        Curriculum: (
            <CurriculumSection courseData={courseData} />
        ),
        Instructor: (
            <InstructorSection courseData={courseData} />
        ),
        Review: (
            <div>
                <ReviewSection rattings={data2} allData={courseData} />
            </div>
        ),
    };
    return (
        <div className="  ">
            <div className="flex space-x-2 md:space-x-4 mb-4 md:mb-6 border border-black max-w-fit rounded-full p-1 overflow-x-auto no-scrollbar">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab.label)}
                        className={`px-3 py-1 md:px-5 md:py-2 rounded-full text-sm md:text-lg font-medium whitespace-nowrap transition ${activeTab === tab.label
                            ? "bg-theme-primary text-white"
                            : "text-gray-700 hover:bg-gray-100"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="bg-white  rounded-lg ">{content[activeTab]}</div>
        </div>
    );
}
