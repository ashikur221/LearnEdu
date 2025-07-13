import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React, { useState } from "react";
import CreateQuizModal from "./CreateQuizModal";

const CreateQuiz = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const quizData = [
    {
      title: "UX/UI Design",
      price: "$300",
      image: ImageProvider.quiz1,
    },
    {
      title: "Frontend Development",
      price: "$250",
      image: ImageProvider.quiz1,
    },
    {
      title: "Backend API",
      price: "$280",
      image: ImageProvider.quiz1,
    },
    {
      title: "React Mastery",
      price: "$350",
      image: ImageProvider.quiz1,
    },
    {
      title: "Fullstack Pro",
      price: "$499",
      image: ImageProvider.quiz1,
    },
  ];
  return (
    <div className="p-5">
      <Title
        level="title32"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        Create Quiz
      </Title>
      <div className="mt-4 space-y-4">
        {quizData.map((quiz, index) => (
          <div
            key={index}
            className="flex justify-between items-center border p-5 rounded-xl shadow-sm bg-white hover:shadow-md transition duration-300"
          >
            <div className="flex items-center gap-4">
              <img
                src={quiz.image}
                alt={quiz.title}
                className="w-[80px] h-[80px] object-contain"
              />
              <div>
                <h2 className="text-[18px] text-theme-primary font-semibold mb-1">
                  {quiz.title}
                </h2>
                <p className="text-theme-secondary font-medium">{quiz.price}</p>
              </div>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-theme-secondary text-white py-2 px-5 rounded-full hover:bg-theme-primary transition cursor-pointer"
            >
              Create
            </button>
          </div>
        ))}
      </div>
      <CreateQuizModal
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
    </div>
  );
};

export default CreateQuiz;
