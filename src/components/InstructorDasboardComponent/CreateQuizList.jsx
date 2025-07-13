import React, { useState } from "react";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import { Clock } from "@/assets/icon";
import CreateQuizModal from "./CreateQuizModal";

const CreateQuizList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [questions, setQuestions] = useState([
    {
      question: "What is UI Design?",
      options: [
        "User Interface",
        "User Experience",
        "User Interaction",
        "Universal Interface",
      ],
    },
    {
      question: "What is React?",
      options: ["A library", "A framework", "A database", "A CSS tool"],
    },
    {
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "Home Tool Markup Language",
        "Hyperlink Text Markup Language",
        "HyperText Markdown Language",
      ],
    },
    {
      question: "What is CSS used for?",
      options: [
        "Styling web pages",
        "Structuring content",
        "Making APIs",
        "Writing backend code",
      ],
    },
    {
      question: "Which one is a JavaScript framework?",
      options: ["Angular", "Laravel", "Django", "Tailwind CSS"],
    },
  ]);

  const handleDelete = (index) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="p-5">
      <Title
        level="title32"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        My Create Quiz Lists
      </Title>
      <div className="border rounded-lg mt-4">
        {/* Quiz Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between rounded-t-lg px-4 md:px-6 py-4 gap-4 lg:gap-10 bg-gray-100 text-theme-primary">
          {/* Left Side - Quiz Info */}
          <div className="flex items-start md:items-center gap-4 flex-1">
            <img
              src={ImageProvider.quiz1}
              alt="quiz"
              className="object-contain"
            />
            <div>
              <h1 className="font-semibold text-base md:text-xl">
                UX/UI Design
              </h1>
              <p className="text-sm md:text-base">
                {questions.length.toString().padStart(2, "0")}/10 Questions
              </p>
            </div>
          </div>

          {/* Center - Time Info */}
          <div className="flex flex-col items-start md:items-end text-sm md:text-base">
            <h2 className="font-semibold md:text-lg">Total Time</h2>
            <p className="flex items-center gap-2">
              <Clock />
              00:04:15 / 00:15:00
            </p>
          </div>

          {/* Right Side - Buttons */}
          <div className="flex gap-3 md:gap-4 flex-wrap md:flex-nowrap justify-end">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-theme-secondary hover:bg-theme-primary text-white rounded-lg cursor-pointer"
            >
              Add
            </button>
            <button className="px-4 py-2 bg-theme-secondary hover:bg-theme-primary text-white rounded-lg cursor-pointer">
              Delete
            </button>
          </div>
        </div>

        {/* Questions Preview - Always show */}
        <div className="my-4 space-y-4 mx-2 md:mx-4">
          {questions.map((q, idx) => (
            <div
              key={idx}
              className="border rounded-lg p-4 shadow-sm bg-white transform transition-all duration-300 ease-in-out"
            >
              <details className="group transition-all duration-300 ease-in-out">
                <summary className="font-semibold cursor-pointer text-theme-primary">
                  {idx + 1}. {q.question}
                </summary>
                <div className="pl-4 mt-2 space-y-1 transition-all duration-300 ease-in-out group-open:mt-4 group-open:opacity-100 opacity-0">
                  {q.options.map((opt, i) => (
                    <label key={i} className="block text-gray-700">
                      <input
                        type="radio"
                        name={`question-${idx}`}
                        className="mr-2"
                        disabled
                      />
                      {opt}
                    </label>
                  ))}
                  <div className="flex gap-4">
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="mt-2 px-4 py-1 bg-theme-secondary hover:bg-theme-primary text-white rounded-lg cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(idx)}
                      className="mt-2 px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <CreateQuizModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
    </div>
  );
};

export default CreateQuizList;
