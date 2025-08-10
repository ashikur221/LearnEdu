import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { useState } from "react";

const Quiz = () => {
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

  const totalQuestions = questions.length;
  const [answered, setAnswered] = useState({});
  const [progress, setProgress] = useState(0);

  const handleAnswer = (questionId, answer) => {
    setAnswered((prev) => {
      if (prev[questionId]) return prev;
      const updated = { ...prev, [questionId]: answer };
      const answeredCount = Object.keys(updated).length;
      setProgress((answeredCount / totalQuestions) * 100);
      return updated;
    });
  };

  return (
    <div className="p-5">
      <Title level="title32" className="mb-4">
        All Quizzes
      </Title>
      <p className="font-semibold mb-4"> What is UI/UX Design</p>
      {/* Progress bar + counter in one row */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative bg-gray-200 h-[10px] flex-1 rounded-full">
          <div
            className="absolute top-0 left-0 bg-theme-secondary h-full rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm font-medium whitespace-nowrap">
          {Object.keys(answered).length} / {totalQuestions}
        </p>
      </div>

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
          Skip Quiz
        </CommonButton>
        <CommonButton path={`/student-dashboard/quiz-result/2`}>
          Submit Quiz
        </CommonButton>
      </div>
    </div>
  );
};

export default Quiz;
