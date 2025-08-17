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
    title: "Video, PDF, and quiz support",
    description: "We offer rich content formats including videos, PDFs, and interactive quizzes to enhance learning and keep users engaged.",
    details: "With this feature, instructors can upload high-quality video lectures, attach supporting PDF documents for deeper study, and create quizzes to test learner understanding. Quizzes can be timed, scored instantly, and include multiple question types like MCQs, true/false, and short answers. All results are tracked, giving students immediate feedback and helping instructors assess performance.",
    position: "top-left",
  },
  {
    id: 2,
    icon: ImageProvider.feature2,
    title: "Video & Communication Features",
    description: "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "This feature supports integrated video calls for live classes or meetings, making it easy to engage in real-time. There's also a direct messaging tool that allows students to reach out to instructors or peers, plus group chats for team-based learning. Notifications ensure users never miss a message, and communication is seamless across desktop and mobile devices.",
    position: "top",
  },
  {
    id: 3,
    icon: ImageProvider.feature4,
    title: "LMS with progress tracking and assessments",
    description: "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "The LMS dashboard offers real-time tracking of user progress, displaying course completion, quiz scores, and time spent on modules. Instructors can assign weekly or module-based assessments, set grading criteria, and generate reports. Students benefit from progress bars, personalized feedback, and badges to celebrate milestones.",
    position: "top-right",
  },
  {
    id: 4,
    icon: ImageProvider.feature5,
    title: "Zoom/live session integration",
    description: "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "Learners can attend live sessions straight from the course page. Instructors can schedule sessions, set reminders, and manage attendance. Sessions can be recorded automatically and added as video content later. Integrated calendar syncing and real-time Q&A during sessions enhance interactivity.",
    position: "right",
  },
  {
    id: 5,
    icon: ImageProvider.feature6,
    title: "Exam Preparation Section",
    description: "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "Students can access a large bank of previous exam questions and practice tests. Exams can be timed, auto-graded, and categorized by topic or difficulty. The system gives instant feedback, explanations for correct answers, and ranks students based on performance, helping them identify areas to improve.",
    position: "bottom-right",
  },
  {
    id: 6,
    icon: ImageProvider.feature7,
    title: "AI-powered exam simulation",
    description: "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "This intelligent simulation tool mimics real exam conditions, adapts difficulty based on your performance, and provides insights on weak areas. Perfect for practicing under pressure and improving retention. Includes time tracking, answer reviews, and question-wise analytics.",
    position: "bottom",
    isHighlighted: true,
  },
  {
    id: 7,
    icon: ImageProvider.feature8,
    title: "Booking system for mentorship",
    description: "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "This booking system allows students to view mentor availability, book sessions, and receive automated confirmation and reminders. Mentors can manage their calendar, set session limits, and view student profiles ahead of time. It syncs with tools like Google Calendar and supports rescheduling or cancellations.",
    position: "bottom-left",
  },
  {
    id: 8,
    icon: ImageProvider.feature1,
    title: "Multi-language support",
    description: "Our platform supports multiple languages, making learning accessible and comfortable for users from diverse backgrounds.",
    details: "Users can switch the platform's language with a single click. The system auto-detects browser language settings and adjusts accordingly. Instructors can provide content in several languages and even add subtitles to videos. This feature ensures inclusivity and wider accessibility for users from different regions.",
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

  const getPositionClasses = (position) => {
    switch (position) {
      case "top-left":
        return "absolute top-8 left-8 transform -translate-x-1/2 -translate-y-1/2";
      case "top":
        return "absolute top-4 left-1/2 transform -translate-x-1/2 -translate-y-1/2";
      case "top-right":
        return "absolute top-8 right-8 transform translate-x-1/2 -translate-y-1/2";
      case "right":
        return "absolute top-1/2 right-4 transform translate-x-1/2 -translate-y-1/2";
      case "bottom-right":
        return "absolute bottom-8 right-8 transform translate-x-1/2 translate-y-1/2";
      case "bottom":
        return "absolute bottom-4 left-1/2 transform -translate-x-1/2 translate-y-1/2";
      case "bottom-left":
        return "absolute bottom-8 left-8 transform -translate-x-1/2 translate-y-1/2";
      case "left":
        return "absolute top-1/2 left-4 transform -translate-x-1/2 -translate-y-1/2";
      default:
        return "";
    }
  };

  return (
    <div className="bg-white py-16">
      <div className="section-pasding-x">
        {/* Top Text */}
        <p className="text-gray-400 text-center mb-8 text-sm">
          institution, these enhancements ensure a smooth, rewarding experience for everyone.
        </p>

                 {/* Circular Diagram Container */}
         <div className="relative w-full max-w-5xl mx-auto">
           <div className="relative w-full aspect-square max-w-3xl mx-auto">
            
            {/* Central Circle */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white border-2 border-yellow-400 rounded-full flex flex-col items-center justify-center z-20 shadow-lg">
              <div className="text-4xl font-bold text-blue-600 mb-2">MNEDU</div>
              <div className="text-sm text-blue-600">Instructio pro omnibus</div>
            </div>

            {/* Feature Boxes */}
            {features.map((feature, index) => (
              <div key={feature.id} className={getPositionClasses(feature.position)}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleCardClick(feature)}
                                     className={`w-56 p-3 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 ${
                     feature.isHighlighted 
                       ? "bg-blue-800 text-white shadow-xl" 
                       : "bg-white border border-yellow-300 shadow-lg"
                   }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-12 h-12">
                      <img src={feature.icon} alt="" className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-bold text-sm mb-2 ${
                        feature.isHighlighted ? "text-white" : "text-black"
                      }`}>
                        {feature.title}
                      </h3>
                      <p className={`text-xs leading-relaxed ${
                        feature.isHighlighted ? "text-gray-300" : "text-gray-500"
                      }`}>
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
                 
                 switch (feature.position) {
                   case "top-left":
                     endX = 20; endY = 20; break;
                   case "top":
                     endX = 50; endY = 15; break;
                   case "top-right":
                     endX = 80; endY = 20; break;
                   case "right":
                     endX = 85; endY = 50; break;
                   case "bottom-right":
                     endX = 80; endY = 80; break;
                   case "bottom":
                     endX = 50; endY = 85; break;
                   case "bottom-left":
                     endX = 20; endY = 80; break;
                   case "left":
                     endX = 15; endY = 50; break;
                   default:
                     endX = 50; endY = 50;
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
                  <polygon
                    points="0 0, 10 3.5, 0 7"
                    fill="#F59E0B"
                  />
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
