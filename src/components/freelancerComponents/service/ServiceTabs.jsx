import React, { useRef, useState } from "react";
import "./ServiceTabs.css";
import { ArrowLeft, ArrowRight } from "lucide-react";

const ServiceTabs = () => {
    const tabs = [
        { label: "All" },
        { label: "Web Development" },
        { label: "Mobile Development" },
        { label: "UI/UX Design" },
        { label: "Graphic Design" },
        { label: "Digital Marketing" },
        { label: "SEO" },
        { label: "Content Writing" },
        { label: "Video Editing" },
        { label: "Audio Editing" },
        { label: "Cloud Computing" },
        { label: "Project Management" },
        { label: "Cybersecurity" },
        { label: "Blockchain" },
        { label: "AI/ML" },
    ];

    const [activeTab, setActiveTab] = useState("All");
    const scrollRef = useRef(null);

    // Drag-to-scroll state
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    // Mouse events
    const onMouseDown = (e) => {
        isDragging.current = true;
        startX.current = e.pageX - scrollRef.current.offsetLeft;
        scrollLeft.current = scrollRef.current.scrollLeft;
    };

    const onMouseMove = (e) => {
        if (!isDragging.current) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = x - startX.current;
        scrollRef.current.scrollLeft = scrollLeft.current - walk;
    };

    const onMouseUp = () => {
        isDragging.current = false;
    };

    // Touch events
    const onTouchStart = (e) => {
        isDragging.current = true;
        startX.current = e.touches[0].pageX - scrollRef.current.offsetLeft;
        scrollLeft.current = scrollRef.current.scrollLeft;
    };

    const onTouchMove = (e) => {
        if (!isDragging.current) return;
        const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
        const walk = x - startX.current;
        scrollRef.current.scrollLeft = scrollLeft.current - walk;
    };

    const onTouchEnd = () => {
        isDragging.current = false;
    };

    // Arrow scroll
    const scroll = (direction) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: direction === "left" ? -150 : 150,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="relative w-full">
            <button
                className="absolute -left-12 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-1"
                onClick={() => scroll("left")}
                style={{ display: "block" }}
            >
                <ArrowLeft />
            </button>
            <button
                className="absolute -right-12 top-1/2 -translate-y-1/2 z-10 bg-white shadow rounded-full p-1"
                onClick={() => scroll("right")}
                style={{ display: "block" }}
            >
                <ArrowRight />
            </button>
            <div
                ref={scrollRef}
                className="overflow-x-auto hide-scrollbar px-8 cursor-grab active:cursor-grabbing"
                style={{ scrollBehavior: "smooth", userSelect: "none" }}
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                onMouseLeave={onMouseUp}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                <div className="flex flex-nowrap min-w-fit gap-3">
                    {tabs.map((tab, index) => (
                        <button
                            key={`${tab.label}-${index}`}
                            onClick={() => setActiveTab(tab.label)}
                            className={`flex-shrink-0 px-4 py-2 rounded text-sm bg-gray-100 md:text-base font-medium transition ${activeTab === tab.label
                                ? "bg-theme-primary text-white"
                                : "text-gray-700 hover:bg-gray-200"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ServiceTabs;