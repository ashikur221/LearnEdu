import FeatureModal from '@/common/FeatureModal';
import { ImageProvider } from '@/lib/ImageProvider';
import React, { useState } from 'react';

const OurFeatureMobile = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedFeature, setSelectedFeature] = useState(null);

    const handleCardClick = (feature) => {
        setSelectedFeature(feature);
        setModalOpen(true);
    };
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

    return (
        <div className='section-padding-x grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {features.map((feature, index) => (
                <div
                    key={feature.id}
                >
                    <div

                        onClick={() => handleCardClick(feature)}
                        className={` h-[230px] p-5 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 ${feature.isHighlighted
                            ? "bg-blue-800 text-white shadow-xl"
                            : "bg-white border border-yellow-300 shadow-lg"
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
                                    className={`font-bold text-lg mb-2 ${feature.isHighlighted ? "text-white" : "text-black"
                                        }`}
                                >
                                    {feature.title}
                                </h3>
                                <p
                                    className={`text-[15px] leading-relaxed ${feature.isHighlighted
                                        ? "text-gray-300"
                                        : "text-gray-500"
                                        }`}
                                >
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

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

export default OurFeatureMobile;