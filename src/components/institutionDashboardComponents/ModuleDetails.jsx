import Title from "@/common/Title";
import React, { useState } from "react";
import video from "../../assets/images/video.mp4";
import CommonButton from "@/common/CommonButton";

const ModuleDetails = () => {
  const questions = [
    {
      id: 1,
      text: "Which principle is part of Hick's Law in UX?",
      options: [
        "Users are always right",
        "The more choices, the longer it takes to decide",
        "Every button should animate",
        "Design for mobile first",
      ],
    },
    {
      id: 2,
      text: "What is a persona in UX design?",
      options: [
        "A design tool",
        "A user journey map",
        "A fictional representation of your ideal user",
        "A type of UI layout",
      ],
    },
    {
      id: 3,
      text: "Which of the following is a UI design tool?",
      options: ["Google Docs", "Figma", "Excel", "Trello"],
    },
    {
      id: 4,
      text: "What does UX stand for?",
      options: [
        "User Xperience",
        "User Experience",
        "Ultimate Experience",
        "Universal Exchange",
      ],
    },
  ];
  const [setAnswered] = useState({});
  const handleAnswer = (questionId, answer) => {
    setAnswered((prev) => {
      if (prev[questionId]) return prev;
      const updated = { ...prev, [questionId]: answer };
      return updated;
    });
  };

  return (
    <div className="p-5">
      <Title
        level="title32"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Module Details
      </Title>
      <h2 className="text-[18px] lg:text-xl font-semibold py-4">
        Chapter Title
      </h2>
      <h1 className="text-[18px] lg:text-xl xl:text-3xl font-semibold py-4">
        Introduction UI/UX
      </h1>
      <h3 className="text-[18px] lg:text-xl font-semibold py-4">
        Uploaded Video
      </h3>
      <video
        src={video}
        controls
        className="w-full h-full lg:h-[400px] object-contain bg-black rounded-2xl my-4"
      />
      {/* Questions */}
      {questions.map((q, index) => (
        <div key={q.id} className="mb-6">
          <p className="font-semibold mb-2">
            Q{index + 1}. {q.text}
          </p>
          {q.options.map((opt, i) => (
            <label key={i} className="block cursor-pointer">
              <input
                type="radio"
                name={`q-${q.id}`}
                value={opt}
                onChange={() => handleAnswer(q.id, opt)}
                className="mr-2"
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
      <div className="flex items-center gap-4 my-6">
        <CommonButton
          path={`/student-dashboard/open-course-details/2`}
          className=""
        >
          Edit Module
        </CommonButton>
        <CommonButton path={`/student-dashboard/quiz-result/2`}>
          Delete Module
        </CommonButton>
      </div>
    </div>
  );
};

export default ModuleDetails;
