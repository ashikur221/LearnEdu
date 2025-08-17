import React from "react";
import { RxCross1 } from "react-icons/rx";
import { IoCheckmarkDoneCircleOutline } from "react-icons/io5";

const FeatureModal = ({ isOpen, onClose, title, description, details }) => {
  return (
    <div
      className={`${
        isOpen
          ? "visible opacity-100 scale-100"
          : "invisible opacity-0 scale-95"
      } fixed top-0 left-0 w-full h-screen z-[200000000] bg-black/40 flex items-center justify-center transition-all duration-300`}
    >
      <div className="w-[90%] sm:w-[80%] md:w-[30%] bg-white dark:bg-slate-800 rounded-lg p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-2xl p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full cursor-pointer"
        >
          <RxCross1 />
        </button>
        <div className="flex flex-col items-center text-center">
          <IoCheckmarkDoneCircleOutline className="text-6xl text-[#2cac9f] mb-4" />
          <h2 className="text-2xl font-bold text-theme-primary mb-2">
            {title}
          </h2>
          <p className="text-gray-700 dark:text-gray-300">{description}</p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
            {details}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeatureModal;
