
import { Video } from "lucide-react";
import React, { useState } from "react";

// react icons
import { FaChevronDown } from "react-icons/fa6";

const ModuleAccordion = ({ module, onSelectVideo }) => {
    console.log(module)

    const [isAccordingOpen, setIsAccordingOpen] = useState(0);

    const handleClick = (index) =>
        setIsAccordingOpen((prevIndex) => (prevIndex === index ? null : index));

    return (
        <div className="flex gap-3 flex-col w-full">

            <article

                className="border bg-gray-200 px-4 dark:border-slate-700 border-border rounded py-3"
            >
                <div
                    className="flex gap-2 cursor-pointer items-center justify-between w-full"
                    onClick={() => handleClick(module.id)}
                >
                    <h2 className=" ">
                        {module.title}
                    </h2>
                    <p>
                        <FaChevronDown
                            className={`text-[1.2rem] dark:text-slate-600 text-text transition-all duration-300 ${isAccordingOpen === module.id &&
                                "rotate-[180deg] !text-[#3B9DF8]"
                                }`}
                        />
                    </p>
                </div>
                <div
                    className={`grid transition-all duration-300 overflow-hidden ease-in-out ${isAccordingOpen === module.id
                        ? "grid-rows-[1fr] opacity-100 mt-4"
                        : "grid-rows-[0fr] opacity-0"
                        }`}
                >
                    <p className="text-[#424242] dark:text-[#abc2d3] text-[0.9rem] overflow-hidden">
                        <ul>
                            {module.lessons.map((lesson) => (
                                <li
                                    key={lesson.id}
                                    className="cursor-pointer flex items-center gap-3  mb-1 hover:text-blue-600"
                                    onClick={() => onSelectVideo(lesson.url)}
                                >
                                    <Video />{lesson.title}
                                </li>
                            ))}
                        </ul>
                    </p>
                </div>
            </article>

        </div>
    );
};

export default ModuleAccordion;
