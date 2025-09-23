/* eslint-disable no-unused-vars */
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React, { useState } from "react";
import { motion } from "framer-motion";
import FeatureModal from "@/common/FeatureModal";

const features = [
  {
    id: 1,
    icon: ImageProvider.feature3,
    title: "Video, PDF, and quiz support",
    description:
      "We offer rich content formats including videos, PDFs, and interactive quizzes to enhance learning and keep users engaged.",
    details:
      "With this feature, instructors can upload high-quality video lectures, attach supporting PDF documents for deeper study, and create quizzes to test learner understanding.",
    position: "top-left",
  },
  {
    id: 2,
    icon: ImageProvider.feature2,
    title: "Video & Communication Features",
    description:
      "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "This feature supports integrated video calls and chat.",
    position: "top",
  },
  {
    id: 3,
    icon: ImageProvider.feature4,
    title: "LMS with progress tracking and assessments",
    description:
      "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details:
      "Students benefit from progress bars, personalized feedback, and badges.",
    position: "top-right",
  },
  {
    id: 4,
    icon: ImageProvider.feature5,
    title: "Zoom/live session integration",
    description:
      "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details:
      "Instructors can schedule sessions, manage attendance, and record.",
    position: "right",
  },
  {
    id: 5,
    icon: ImageProvider.feature6,
    title: "Exam Preparation Section",
    description:
      "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "Includes instant feedback and detailed explanations.",
    position: "bottom-right",
  },
  {
    id: 6,
    icon: ImageProvider.feature7,
    title: "AI-powered exam simulation",
    description:
      "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "Adapts difficulty, gives feedback, and tracks weak areas.",
    position: "bottom",
    isHighlighted: true,
  },
  {
    id: 7,
    icon: ImageProvider.feature8,
    title: "Booking system for mentorship",
    description:
      "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "Syncs with calendars, sends reminders, supports rescheduling.",
    position: "bottom-left",
  },
  {
    id: 8,
    icon: ImageProvider.feature1,
    title: "Multi-language support",
    description:
      "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "Supports auto-detection & subtitle support.",
    position: "left",
  },
];

const OurFeature = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);

  const handleCardClick = (feature) => {
    setSelectedFeature(feature);
    setModalOpen(true);
  };

  // ✅ Reduced gaps here
  const getPositionClasses = (position) => {
    switch (position) {
      case "top-left":
        return "absolute top-64 left-34 transform -translate-x-1/2 -translate-y-1/2";
      case "top":
        return "absolute top-44 left-1/2 transform -translate-x-1/2 -translate-y-1/2";
      case "top-right":
        return "absolute top-64 right-34 transform translate-x-1/2 -translate-y-1/2";
      case "right":
        return "absolute top-1/2 right-12 transform translate-x-1/2 -translate-y-1/2";
      case "bottom-right":
        return "absolute bottom-54 right-34 transform translate-x-1/2 translate-y-1/2";
      case "bottom":
        return "absolute bottom-44 left-1/2 transform -translate-x-1/2 translate-y-1/2";
      case "bottom-left":
        return "absolute bottom-64 left-34 transform -translate-x-1/2 translate-y-1/2";
      case "left":
        return "absolute top-1/2 left-12 transform -translate-x-1/2 -translate-y-1/2";
      default:
        return "";
    }
  };

  return (
    <div className="bg-white py-16">
      <div className="section-padding-x">
        {/* Tag Button */}
        <div className="flex justify-center">
          <button className="group flex items-center gap-2 pl-1 pr-3 py-1 text-sm font-medium border border-theme-primary text-theme-secondary hover:bg-theme-secondary hover:text-white hover:border-theme-secondary rounded-full transition-all duration-300 cursor-pointer overflow-hidden">
            <span className="relative flex items-center gap-2">
              <img
                className="w-[30px] transition-all duration-300 group-hover:translate-x-2"
                src={ImageProvider.inovation3}
                alt="icon"
              />
              <span className="transition-all duration-300 group-hover:translate-x-2">
                Our Feature
              </span>
            </span>
          </button>
        </div>

        <Title level="title48" className="mt-4 text-center">
          Enhanced Features for a Better Experience
        </Title>

        <Title
          level="title18"
          className="mt-4 text-gray w-full md:w-[70%] mx-auto text-center"
        >
          Our platform is designed with user convenience in mind. From advanced
          progress tracking and interactive quizzes to real-time feedback and
          certificate generation, we’ve added features that make learning more
          engaging and effective. Whether you're a learner, instructor, or
          institution, these enhancements ensure a smooth, rewarding experience
          for everyone.
        </Title>
        <div className="relative w-full max-w-6xl mx-auto">
          <div className="relative w-full aspect-square">
            {/* Central Circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] bg-white border-2 border-yellow-400 rounded-full flex flex-col items-center justify-center z-20 shadow-lg">
              <img className="w-[230px]" src={ImageProvider.navlogo} alt="" />
            </div>

            {/* Feature Boxes */}
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={getPositionClasses(feature.position)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleCardClick(feature)}
                  className={`w-[350px] h-[230px] p-5 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:text-white ${
                    feature.isHighlighted
                      ? "bg-blue-800 text-white shadow-xl"
                      : "border border-yellow-300 shadow-lg bg-white hover:bg-blue-800"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10">
                      <img
                        src={feature.icon}
                        alt=""
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <h3
                        className={`font-bold text-lg mb-2 ${
                          feature.isHighlighted ? "text-white" : ""
                        }`}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className={`text-[15px] leading-relaxed ${
                          feature.isHighlighted
                            ? "text-gray-300"
                            : "text-gray-400"
                        }`}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}

            {/* Connecting Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
              {features.map((feature, index) => {
                const centerX = 50;
                const centerY = 50;
                let endX, endY;

                // ✅ Shorter lines here
                switch (feature.position) {
                  case "top-left":
                    endX = 29;
                    endY = 30;
                    break;
                  case "top":
                    endX = 50;
                    endY = 30;
                    break;
                  case "top-right":
                    endX = 68;
                    endY = 30;
                    break;
                  case "right":
                    endX = 70;
                    endY = 50;
                    break;
                  case "bottom-right":
                    endX = 68;
                    endY = 70;
                    break;
                  case "bottom":
                    endX = 50;
                    endY = 70;
                    break;
                  case "bottom-left":
                    endX = 29;
                    endY = 70;
                    break;
                  case "left":
                    endX = 30;
                    endY = 50;
                    break;
                  default:
                    endX = 50;
                    endY = 50;
                }

                return (
                  <line
                    key={`line-${index}`}
                    x1={`${centerX}%`}
                    y1={`${centerY}%`}
                    x2={`${endX}%`}
                    y2={`${endY}%`}
                    stroke="#F59E0B"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                  />
                );
              })}

              {/* Arrow marker definition */}
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="9"
                  refY="3.5"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3.5, 0 7" fill="#F59E0B" />
                </marker>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* Modal */}
      <FeatureModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedFeature?.title}
        description={selectedFeature?.description}
        details={selectedFeature?.details}
      />
    </div>
  );
};

export default OurFeature;
