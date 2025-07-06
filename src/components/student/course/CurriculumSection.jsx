import { CustomLock } from '@/lib/IconProvider';
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const CurriculumSection = ({ courseData }) => {
    // Create refs for the elements you want to animate
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const curriculumItemsRef = useRef(null);

    useGSAP(() => {
        // Step 1: Animate the heading first
        gsap.fromTo(
            headingRef.current,
            {
                opacity: 0,
                y: 50,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Step 2: Animate the curriculum items with stagger
        gsap.fromTo(
            curriculumItemsRef.current.children,
            {
                opacity: 0,
                y: 30,
                scale: 0.95
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.2, // This creates the stagger effect - 0.2s between each item
                ease: "power2.out",
                delay: 0.3, // Start after the heading animation
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, []);

    return (
        <div ref={sectionRef} className="px-4 sm:px-6 py-6">
            {/* Header Section */}

            {/* Modules Section */}
            <div className="space-y-4">
                <div ref={headingRef} className="space-y-2">
                    <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
                        Course Curriculum
                    </h1>
                    <p className="text-gray-500 text-sm">
                        Our curriculum is carefully structured to build your skills step-by-step — starting with the fundamentals and advancing to real-world applications. Each module is designed to maximize learning, reinforce key concepts, and ensure you're fully prepared to succeed.
                    </p>
                </div>
                <div ref={curriculumItemsRef} className="space-y-4">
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
                            <Link to={`/preview/${courseData?.id}`}>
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
                </div>
            </div>
        </div>
    );
};

export default CurriculumSection;