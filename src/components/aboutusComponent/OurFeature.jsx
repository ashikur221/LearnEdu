/* eslint-disable no-unused-vars */
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { zoomIn } from "@/animation/Animation";
import FeatureModal from "@/common/FeatureModal";

const features = [
  {
    id: 1,
    icon: ImageProvider.feature3,
    title: "Video, PDF, and Quiz Support",
    description:
      "Deliver a dynamic learning experience through videos, downloadable resources, and interactive quizzes.",
    details:
      "With this feature, instructors can upload high-quality video lectures, attach supporting PDF documents for deeper study, and create quizzes to test learner understanding. Quizzes can be timed, scored instantly, and include multiple question types like MCQs, true/false, and short answers. All results are tracked, giving students immediate feedback and helping instructors assess performance.",
    position: "col-start-1 row-start-1",
    hoverColor: "hover:bg-blue-500",
  },
  {
    id: 2,
    icon: ImageProvider.feature2,
    title: "Video & Communication Tools",
    description:
      "Boost collaboration through real-time video conferencing and built-in messaging features.",
    details:
      "This feature supports integrated video calls for live classes or meetings, making it easy to engage in real-time. There's also a direct messaging tool that allows students to reach out to instructors or peers, plus group chats for team-based learning. Notifications ensure users never miss a message, and communication is seamless across desktop and mobile devices.",
    position: "col-start-2 row-start-1",
    hoverColor: "hover:bg-emerald-500",
  },
  {
    id: 3,
    icon: ImageProvider.feature4,
    title: "LMS with Tracking & Assessments",
    description:
      "A powerful learning management system with real-time progress analytics and assessments.",
    details:
      "The LMS dashboard offers real-time tracking of user progress, displaying course completion, quiz scores, and time spent on modules. Instructors can assign weekly or module-based assessments, set grading criteria, and generate reports. Students benefit from progress bars, personalized feedback, and badges to celebrate milestones.",
    position: "col-start-3 row-start-1",
    hoverColor: "hover:bg-purple-500",
  },
  {
    id: 4,
    icon: ImageProvider.feature5,
    title: "Multi-language Support",
    description:
      "Empower global learners by offering content in multiple languages with localization tools.",
    details:
      "Users can switch the platform’s language with a single click. The system auto-detects browser language settings and adjusts accordingly. Instructors can provide content in several languages and even add subtitles to videos. This feature ensures inclusivity and wider accessibility for users from different regions.",
    position: "col-start-1 row-start-2",
    hoverColor: "hover:bg-orange-500",
  },
  {
    id: 5,
    icon: ImageProvider.feature6,
    title: "Zoom/Live Session Integration",
    description:
      "Host and join live classes without leaving the platform, powered by Zoom or other tools.",
    details:
      "Learners can attend live sessions straight from the course page. Instructors can schedule sessions, set reminders, and manage attendance. Sessions can be recorded automatically and added as video content later. Integrated calendar syncing and real-time Q&A during sessions enhance interactivity.",
    position: "col-start-3 row-start-2",
    hoverColor: "hover:bg-pink-500",
  },
  {
    id: 6,
    icon: ImageProvider.feature7,
    title: "1-on-1 Mentorship Booking",
    description:
      "Book personalized sessions with mentors using a built-in scheduling system.",
    details:
      "This booking system allows students to view mentor availability, book sessions, and receive automated confirmation and reminders. Mentors can manage their calendar, set session limits, and view student profiles ahead of time. It syncs with tools like Google Calendar and supports rescheduling or cancellations.",
    position: "col-start-1 row-start-3",
    hoverColor: "hover:bg-teal-500",
  },
  {
    id: 7,
    icon: ImageProvider.feature8,
    title: "Exam Preparation Tools",
    description:
      "Practice effectively using mock tests, past papers, and instant feedback features.",
    details:
      "Students can access a large bank of previous exam questions and practice tests. Exams can be timed, auto-graded, and categorized by topic or difficulty. The system gives instant feedback, explanations for correct answers, and ranks students based on performance, helping them identify areas to improve.",
    position: "col-start-3 row-start-3",
    hoverColor: "hover:bg-indigo-500",
  },
];
const aiFeature = {
  id: 999,
  icon: ImageProvider.feature9,
  title: "AI-powered exam simulation",
  description:
    "Experience real exam environments with instant feedback, adaptive difficulty, and detailed performance analytics tailored to boost your confidence and readiness.",
  details:
    "This intelligent simulation tool mimics real exam conditions, adapts difficulty based on your performance, and provides insights on weak areas. Perfect for practicing under pressure and improving retention. Includes time tracking, answer reviews, and question-wise analytics.",
};

const OurFeature = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);

  const handleCardClick = (feature) => {
    setSelectedFeature(feature);
    setModalOpen(true);
  };
  return (
    <div className="bg-gray-50">
      <div className="section-pasding-x py-8 md:py-12">
        <div className="flex items-center justify-center">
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

        <Title level="title48" className="mt-2 text-center">
          Enhanced Features for a Better Experience
        </Title>

        <p className="text-gray mt-1 w-full md:w-[70%] mx-auto text-center">
          Our platform is designed with user convenience in mind. From advanced
          progress tracking and interactive quizzes to real-time feedback and
          certificate generation, we’ve added features that make learning more
          engaging and effective. Whether you're a learner, instructor, or
          institution, these enhancements ensure a smooth, rewarding experience
          for everyone.
        </p>

        <div className="py-12">
          <div className="section-padding-x">
            {/* Grid Container */}
            <div className="grid grid-cols-3 grid-rows-3 gap-6 lg:gap-16 h-[900px]">
              {/* Feature Cards */}
              {features.map((feature) => (
                <div
                  onClick={() => handleCardClick(feature)}
                  key={feature.id}
                  className={`group ${feature.position} bg-white rounded-2xl p-6 shadow-lg border border-theme-secondary
               transition-all duration-300 ease-in-out cursor-pointer
               hover:scale-105 hover:shadow-2xl hover:-translate-y-2
               ${feature.hoverColor} hover:border-white/20
               flex flex-col justify-center`}
                >
                  <div className="mb-4 transition-transform duration-300 group-hover:scale-110">
                    <img src={feature.icon} alt="" />
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-gray-800 group-hover:text-white transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed group-hover:text-white transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
              ))}

              <div className="col-start-2 row-start-2 bg-white rounded-full shadow-xl border-4 border-theme-secondary flex items-center justify-center z-10 relative">
                <div className="text-center">
                  <img
                    className="w-full"
                    src={ImageProvider.navlogo}
                    alt="logo"
                  />
                </div>
              </div>
              <div
                onClick={() => handleCardClick(aiFeature)}
                className="col-start-2 row-start-3 bg-theme-primary
           rounded-2xl p-6 shadow-lg text-white
           transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:-translate-y-2
           hover:from-blue-700 hover:to-blue-900
           flex flex-col justify-center cursor-pointer"
              >
                <div className="mb-4">
                  <img src={aiFeature.icon} alt="AI-powered exam simulation" />
                </div>
                <h3 className="text-lg font-bold mb-3">{aiFeature.title}</h3>
                <p className="text-sm text-blue-100 leading-relaxed">
                  {aiFeature.description}
                </p>
              </div>
            </div>

            {/* Connection Lines - Optional decorative elements */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full" viewBox="0 0 800 600">
                <defs>
                  <linearGradient
                    id="lineGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                {/* Decorative connecting lines */}
                <path
                  d="M200 150 Q400 200 600 150"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M150 300 Q400 250 650 300"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  fill="none"
                />
                <path
                  d="M200 450 Q400 400 600 450"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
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
