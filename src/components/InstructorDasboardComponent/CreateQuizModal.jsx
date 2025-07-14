import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import React from "react";
import { Link } from "react-router-dom";

const CreateQuizModal = ({ isModalOpen, setIsModalOpen }) => {
  return (
    <div
      className={`${
        isModalOpen
          ? "scale-[1] opacity-100"
          : "scale-[0] opacity-0 pointer-events-none"
      } w-full h-screen fixed top-0 left-0 z-[200000000] dark:bg-black/40 bg-[#0000002a] flex items-center justify-center transition-all duration-300`}
    >
      <div className="w-[90%] md:w-[40%] mx-auto bg-white rounded-lg px-6 py-2">
        <Title level="title32" className="text-theme-primary !font-bold my-4">
          Create Quiz
        </Title>
        <div className="w-full space-y-4">
          <div>
            <label className="block text-theme-primary  font-semibold mb-2">
              Question
            </label>
            <input
              type="text"
              placeholder="Enter your text"
              className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-theme-primary  font-semibold mb-2">
                Option1
              </label>
              <input
                type="text"
                placeholder="Enter your text"
                className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
              />
            </div>
            <div>
              <label className="block text-theme-primary  font-semibold mb-2">
                Option2
              </label>
              <input
                type="text"
                placeholder="Enter your text"
                className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-theme-primary  font-semibold mb-2">
                Option3
              </label>
              <input
                type="text"
                placeholder="Enter your text"
                className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
              />
            </div>
            <div>
              <label className="block text-theme-primary  font-semibold mb-2">
                Option4
              </label>
              <input
                type="text"
                placeholder="Enter your text"
                className="w-full border border-gray-300 rounded-xl py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-theme-primary"
              />
            </div>
          </div>
        </div>

        <Link
          to="/instructor-dashboard/create-quiz/my-quiz-list"
          className="my-6 flex justify-end gap-6"
        >
          <CommonButton
            className="px-10 text-lg"
            onClick={() => setIsModalOpen(false)}
          >
            Done
          </CommonButton>
        </Link>
      </div>
    </div>
  );
};

export default CreateQuizModal;
