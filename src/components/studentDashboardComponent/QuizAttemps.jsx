import { Clock } from "@/assets/icon";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React, { useState } from "react";
import Modal from "./CompleteQuiz";
const currentQuestionIndex = 0;

const questions = [
  {
    id: 1,
    question: "What is UI design?",
    options: [
      "User Experience",
      "User Interface",
      "Web Development",
      "App Development",
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    question: "What does UX stand for?",
    options: [
      "Ultimate Experience",
      "User Xperience",
      "User Experience",
      "Universal Exchange",
    ],
    correctAnswer: 2,
  },
  {
    id: 3,
    question: "Which tool is commonly used for UI design?",
    options: ["React", "Figma", "Node.js", "MongoDB"],
    correctAnswer: 1,
  },
  {
    id: 4,
    question: "Which property is used in CSS for spacing inside an element?",
    options: ["Margin", "Border", "Padding", "Gap"],
    correctAnswer: 2,
  },
  {
    id: 5,
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    correctAnswer: 1,
  },
  {
    id: 6,
    question: "What does responsive design mean?",
    options: [
      "Quick loading",
      "Mobile-friendly layout",
      "Backend performance",
      "SEO optimization",
    ],
    correctAnswer: 1,
  },
  {
    id: 7,
    question: "Which of these improves accessibility?",
    options: [
      "Using divs only",
      "Adding alt text",
      "More animations",
      "CSS resets",
    ],
    correctAnswer: 1,
  },
  {
    id: 8,
    question: "Which is NOT a UI design principle?",
    options: ["Consistency", "Feedback", "Server response time", "Affordance"],
    correctAnswer: 2,
  },
  {
    id: 9,
    question: "What tag is used for headings in HTML?",
    options: ["<p>", "<div>", "<head>", "<h1>"],
    correctAnswer: 3,
  },
  {
    id: 10,
    question: "Which option is a CSS framework?",
    options: ["Next.js", "Bootstrap", "React", "Express"],
    correctAnswer: 1,
  },
];

const QuizAttemps = () => {
  const totalQuestions = questions.length;
  const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="p-5">
      <Title level="title32" className="text-theme-primary !font-bold">
        My Quiz Attemps
      </Title>
      <div className="bg-[#F1F1F1] p-5 rounded-xl mt-6 flex flex-col md:flex-row justify-between md:items-center gap-2">
        <div className="flex items-center gap-4">
          <img src={ImageProvider.quiz} alt="image" />
          <p className="text-theme-primary  text-[17px] lg:text-xl font-semibold">
            About UX/UI Design
          </p>
        </div>
        <div className="">
          <p className="text-theme-primary text-[17px] lg:text-[20px] font-semibold">
            Total Time
          </p>
          <p className="text-gray flex items-center gap-2">
            <Clock /> 00:04:15/00:15:00
          </p>
        </div>
      </div>
      <div className="border p-5 rounded-xl mt-6 space-y-6">
        {/* Header with Progress Info */}
        <div className="flex justify-between items-center">
          <p className="text-theme-primary text-xl font-semibold">
            Quiz Progress
          </p>
          <p className="text-gray">
            Question {currentQuestionIndex + 1} out of {totalQuestions}
          </p>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className="bg-theme-primary h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div>
          <h2 className="text-theme-primary text-lg md:text-2xl font-semibold mb-4">
            {questions[currentQuestionIndex].question}
          </h2>
          <ul className="space-y-3">
            {questions[currentQuestionIndex].options.map((option, idx) => (
              <li key={idx}>
                <label className="flex items-center space-x-3 cursor-pointer text-gray-700">
                  <input
                    type="radio"
                    name="quiz-option"
                    value={option}
                    className="form-radio !text-theme-primary !focus:ring-theme-primary"
                    onChange={() => console.log("Selected:", option)}
                  />
                  <span>{option}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex justify-end mt-4">
        <button
          className="bg-theme-secondary text-white px-6 py-2 rounded-xl cursor-pointer hover:scale-105 transition-all duration-300"
          onClick={() => setIsModalOpen(true)}
        >
          Next
        </button>
      </div>
      <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
    </div>
  );
};

export default QuizAttemps;
