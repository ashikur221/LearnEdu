import {
    CustomFB2,
    CustomInsta2,
    CustomVideo,
    CustomX2,
    CustomYoutube2,
} from "@/lib/IconProvider";


import { useState } from "react";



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

export default function CourseTabs({ data, data2 }) {
    const BASE_URL = import.meta.env.VITE_IMG_URL;
    console.log(data2);
    const [activeTab, setActiveTab] = useState("Overview");

    
    const content = {
        Overview: (
            <div className="space-y-5">
                <div className="">
                    <h2 className="text-lg md:text-3xl font-semibold mb-2">
                        Course Overview
                    </h2>
                    <div className="text-gray-500 text-sm md:text-base">
                        <p className=""></p>
                        <p className="">{data?.description}</p>
                    </div>
                </div>
                <div className="space-y-5">
                    <h2 className="text-lg md:text-3xl font-semibold mb-2">
                        Course Overview
                    </h2>
                    <div dangerouslySetInnerHTML={{ __html: data?.infos }}></div>
                </div>
            </div>
        ),
        Curriculum: (
            <div className="px-4 sm:px-6 py-6">
                {/* Header Section */}
                <div className="mb-6">
                    {
                        data?.carriculam ? (
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-2">
                                Course Curriculum
                            </h2>
                        ) : (
                            <h2 className="sm:text-lg text-gray-400">
                                No Carriculam Found
                            </h2>
                        )
                    }

                    <p
                        className="text-gray-600 text-base leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: data?.carriculam }}
                    ></p>
                </div>

                {/* Modules Section */}
                {/* <div className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
            Introduction to: 🌿 Nature-Based Solutions
          </h2>
          <div className="bg-white shadow-sm rounded-full flex flex-col sm:flex-row justify-between items-center p-4 border border-gray-200">
            <div className="flex items-center w-full sm:w-auto mb-3 sm:mb-0">
              <CustomLock className="mr-3" />
              <p className="text-gray-700 font-medium text-base sm:text-lg truncate">
                Introduction to Nature-Based Solutions
              </p>
            </div>
            <div className="flex gap-2 sm:gap-3 w-full sm:w-auto justify-end">
              <button className="px-3 py-1 sm:px-4 sm:py-2 border rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition bg-white text-black hover:bg-black hover:text-white">
                Live
              </button>
              <Link to={`/preview/${data?.id}`}>
                <button className="px-3 py-1 sm:px-4 sm:py-2 border rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition bg-black text-white hover:bg-white hover:text-black">
                  Preview
                </button>
              </Link>
            </div>
          </div>
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-gray-50  flex flex-col sm:flex-row justify-between items-center p-4 border rounded-full border-gray-200"
            >
              <div className="flex items-center w-full sm:w-auto mb-3 sm:mb-0">
                <CustomLock className="mr-3" />
                <p className="text-gray-700 font-medium text-base sm:text-lg truncate">
                  Introduction to Nature-Based Solutions
                </p>
              </div>
              <div className="flex gap-2 sm:gap-3 w-full sm:w-auto justify-end">
                <button className="px-3 py-1 sm:px-4 sm:py-2 border rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition bg-white text-black hover:bg-black hover:text-white">
                  Live
                </button>
                <Link to={"/preview"}>
                  <button className="px-3 py-1 sm:px-4 sm:py-2 border rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition bg-black text-white hover:bg-white hover:text-black">
                    Preview
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div> */}
            </div>
        ),
        Instructor: (
            <div className="px-4 sm:px-6 py-8">
                <div className="flex flex-col md:flex-row ">
                    {/* Image Section */}
                    {data?.instructor?.image ? (
                        <div className=" flex justify-center md:justify-start">
                            <img
                                src={`${BASE_URL}${data?.instructor?.image}`}
                                className="w-full max-w-md md:w-3/4 rounded-lg shadow-md"
                                alt={data?.instructor?.name}
                            />
                        </div>
                    ) : (
                        ""
                    )}{" "}
                    {/* Content Section */}
                    <div className="md:w-1/2 space-y-4 sm:space-y-6">
                        {/* Header Section */}
                        <div className="border-b pb-4 border-dashed border-gray-300">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
                                {data?.instructor?.name}
                            </h2>
                            <p className="text-gray-600 text-base mt-1">
                                {data?.instructor?.designation}
                            </p>
                            <p className="text-gray-600 text-base">
                                {data?.instructor?.experience}
                            </p>
                        </div>

                        {/* Stats Section */}
                        <div className="flex flex-col sm:flex-row justify-between gap-4 py-3">
                            <p className="text-gray-700 font-medium">
                                ( {data?.reviews_avg_rating}/5 Rating )
                            </p>
                            <p className="flex items-center gap-2 text-gray-700">
                                <CustomVideo className="w-5 h-5" />
                                <span>{data?.lessons} Lessons</span>
                            </p>
                        </div>

                        {/* Bio Section */}
                        <div className="space-y-3">
                            <p className="text-gray-600 text-base leading-relaxed">
                                {data?.instructor?.description}
                            </p>
                        </div>


                        {/* Social Links */}
                        <div

                            className="flex gap-3 sm:gap-4 flex-wrap pt-2"
                        >
                            {[
                                { icon: CustomFB2, url: data?.instructor?.facebook_link },
                                { icon: CustomYoutube2, url: data?.instructor?.youtube_link },
                                { icon: CustomInsta2, url: data?.instructor?.instagram_link },
                                { icon: CustomX2, url: data?.instructor?.twitter_link },
                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="h-10 w-10 flex items-center justify-center border border-gray-300 rounded-full group transition-colors duration-300 hover:bg-blue-500 hover:border-blue-500"
                                >
                                    <social.icon className="w-5 h-5 group-hover:text-white" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        ),
        Review: (
            <div>
                {/* <ReviewSection rattings={data2} allData={data} /> */}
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
                            ? "bg-black text-white"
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
