import Title from "@/common/Title";
import { ChevronRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
const quizTopics = [
  { id: 1, title: "About UX/UI Design", questions: 6 },
  { id: 2, title: "Frontend Development", questions: 10 },
  { id: 3, title: "JavaScript Fundamentals", questions: 8 },
  { id: 4, title: "Responsive Design", questions: 7 },
  { id: 5, title: "React Basics", questions: 9 },
  { id: 6, title: "Web Accessibility", questions: 5 },
  { id: 7, title: "HTML & CSS", questions: 12 },
  { id: 8, title: "Performance Optimization", questions: 4 },
];

const MyQuizList = () => {
  return (
    <div className="p-5">
      <Title level="title32" className="text-theme-primary !font-bold">
        My Quiz text
      </Title>
      <div className="space-y-3 mt-6 mb-6">
        {quizTopics.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center bg-[#F2F2F2] text-theme-primary hover:bg-theme-primary hover:text-white py-5 px-6 rounded-xl transition-all duration-300 group"
          >
            <div>
              <h2 className="text-lg lg:text-2xl font-semibold mb-2">
                {item.title}
              </h2>
              <p className="text-[15px] md:text-base text-gray">
                Number of question : {String(item.questions).padStart(2, "0")}
              </p>
            </div>

            <div className="bg-theme-secondary w-8 md:w-12 h-8 md:h-12 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-all duration-300 ease-in-out">
              <Link to="/student-dashboard/quiz-attemps">
                <ChevronRight className="text-white" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyQuizList;
