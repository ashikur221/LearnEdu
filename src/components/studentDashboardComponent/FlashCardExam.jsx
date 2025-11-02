/* eslint-disable no-unused-vars */
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Clock1,
  RefreshCcw,
  X,
} from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GrNext } from "react-icons/gr";

const FlashCardExam = () => {
  const questions = [
    {
      question: "What does HTML stand for?",
      options: [
        "A) Hyperlinks and Text Markup Language",
        "B) Hyper Text Markup Language",
        "C) Home Tool Markup Language",
        "D) Hyperlinking Text Machine Language",
      ],
      answer: "B) Hyper Text Markup Language",
      explanation:
        "HTML stands for Hyper Text Markup Language, used for structuring web pages.",
    },
    {
      question: "Which CSS property controls the text color?",
      options: ["A) font-style", "B) text-color", "C) color", "D) font-color"],
      answer: "C) color",
      explanation: "The 'color' property in CSS sets the color of text.",
    },
    {
      question: "What does JS stand for?",
      options: [
        "A) JavaScript",
        "B) JavaSource",
        "C) JustScript",
        "D) JSONScript",
      ],
      answer: "A) JavaScript",
      explanation:
        "JS stands for JavaScript, the programming language for web development.",
    },
    {
      question: "Which HTML tag is used for creating a clickable link?",
      options: ["A) <link>", "B) <a>", "C) <href>", "D) <button>"],
      answer: "B) <a>",
      explanation: "The <a> tag defines a hyperlink in HTML.",
    },
    {
      question: "What is the purpose of the 'alt' attribute in images?",
      options: [
        "A) To style the image",
        "B) To provide alternative text for accessibility",
        "C) To add animation",
        "D) To resize the image",
      ],
      answer: "B) To provide alternative text for accessibility",
      explanation:
        "The 'alt' attribute helps screen readers and shows text if the image fails to load.",
    },
    {
      question: "Which of the following is a CSS framework?",
      options: ["A) React", "B) Bootstrap", "C) Node.js", "D) Express"],
      answer: "B) Bootstrap",
      explanation:
        "Bootstrap is a popular CSS framework for responsive web design.",
    },
    {
      question: "What does UX stand for in web design?",
      options: [
        "A) User Xperience",
        "B) User Experience",
        "C) Ultimate Experience",
        "D) User Execution",
      ],
      answer: "B) User Experience",
      explanation:
        "UX stands for User Experience, focusing on improving usability and satisfaction.",
    },
    {
      question: "Which HTML element is used to create a list with bullets?",
      options: ["A) <ol>", "B) <ul>", "C) <li>", "D) <list>"],
      answer: "B) <ul>",
      explanation: "<ul> defines an unordered list with bullet points.",
    },
    {
      question: "Which JavaScript method is used to select an element by ID?",
      options: [
        "A) getElementByClass()",
        "B) getElementByTag()",
        "C) getElementById()",
        "D) querySelectorAll()",
      ],
      answer: "C) getElementById()",
      explanation:
        "document.getElementById() selects a single HTML element by its ID.",
    },
    {
      question: "In UI design, what does 'responsive design' mean?",
      options: [
        "A) Design adapts to different screen sizes",
        "B) Design responds to user clicks",
        "C) Design uses animations",
        "D) Design is static",
      ],
      answer: "A) Design adapts to different screen sizes",
      explanation:
        "Responsive design ensures layouts work on mobile, tablet, and desktop screens.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const handleNext = () => {
    if (!showAnswer) {
      setShowAnswer(true);
    } else {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setShowAnswer(false);
      }
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setShowAnswer(false);
    }
  };

  const currentQuestion = questions[currentIndex];

  return (
    <div className="bg-gray-100 w-full lg:w-[60%] mx-auto rounded-lg mt-6 lg:mt-12">
      {/* Header */}
      <div className="p-6 bg-[#EFF5FF] rounded-t-lg border">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-2xl lg:text-[26px]">
            Flashcard Session
          </h2>
          <div className="flex items-center gap-2">
            <Clock1 />
            <p className="text-xl font-semibold">19:36</p>
          </div>
        </div>
        {/* Progress */}
        <div className="flex items-center justify-between mt-4 mb-2">
          <p className="font-semibold text-gray-600 text-lg">Progress</p>
          <p className="font-semibold text-gray-800 text-lg">
            {Math.round(((currentIndex + 1) / questions.length) * 100)}%
          </p>
        </div>
        <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            key={currentIndex}
            className="h-2.5 rounded-full bg-theme-primary transition-all duration-500"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      <div className="p-6 relative mt-12">
        <div className="relative h-60">
          {[...Array(3)].map((_, i) => (
            <div
              key={`stack-${i}`}
              className="absolute inset-0 bg-[#EFF5FF] rounded-lg border"
              style={{
                transform: `translateY(${-i * 20}px) translateX(${
                  i * 4 - 4
                }px)`,
                zIndex: 10 - i,
                opacity: 1 - i * 0.2,
                boxShadow: `0 ${-8 - i * 6}px ${12 + i * 8}px rgba(0,0,0,0.1)`,
              }}
            />
          ))}

          {/* Main card with flip effect */}
          <div
            className="relative w-full h-full cursor-pointer"
            style={{ perspective: "1000px", zIndex: 20 }}
          >
            <motion.div
              className="relative w-full h-full"
              animate={{ rotateY: showAnswer ? 180 : 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front side (Question) */}
              <div
                className="absolute inset-0 bg-[#EFF5FF] rounded-lg shadow-xl p-6 flex flex-col"
                style={{ backfaceVisibility: "hidden" }}
              >
                <h2 className="text-xl font-semibold mb-4">
                  {currentQuestion.question}
                </h2>
                <div className="space-y-3">
                  {currentQuestion.options.map((opt, idx) => (
                    <div key={idx} className="">
                      <p className="font-medium">{opt}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Back side (Answer) */}
              <div
                className="absolute inset-0 bg-[#EFF5FF] rounded-lg shadow-xl p-6 flex flex-col justify-center"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <h2 className="text-xl font-semibold mb-4 text-green-600 text-center">
                  Correct Answer: {currentQuestion.answer}
                </h2>
                <div className="my-4 text-center">
                  <p className="font-medium mb-2">Explanation:</p>
                  <p className="text-gray-700">{currentQuestion.explanation}</p>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAnswer("right");
                    }}
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm shadow-md transition-colors ${
                      selectedAnswer === "right"
                        ? "bg-green-700 text-white"
                        : "bg-[#00C566] text-white hover:bg-green-600"
                    }`}
                  >
                    <Check size={18} /> Yes, I Was Right
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAnswer("wrong");
                    }}
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 text-sm shadow-md transition-colors ${
                      selectedAnswer === "wrong"
                        ? "bg-red-700 text-white"
                        : "bg-[#E53935] text-white hover:bg-red-600"
                    } `}
                  >
                    <X size={18} /> No, I Was Wrong
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between p-2">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="border p-1.5 rounded-full aspect-square disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft />
        </button>
        {currentIndex === questions.length - 1 && showAnswer ? (
          <Link to={`/student-dashboard/flash-card/flash-card-exam-result`}>
            <button className="border p-1.5 rounded-full aspect-square flex items-center justify-center cursor-pointer">
              <ChevronRight />
            </button>
          </Link>
        ) : (
          <button
            onClick={handleNext}
            className="border p-1.5 rounded-full aspect-square flex items-center justify-center cursor-pointer"
          >
            {showAnswer ? (
              <ChevronRight />
            ) : (
              <div className="text-2xl">
                <RefreshCcw size={20} />
              </div>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default FlashCardExam;
