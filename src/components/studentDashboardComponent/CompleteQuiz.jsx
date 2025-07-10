import { Emoji } from "@/assets/icon";
import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";

const Modal = ({ isModalOpen, setIsModalOpen }) => {
  return (
    <div
      className={`${
        isModalOpen
          ? "scale-[1] opacity-100"
          : "scale-[0] opacity-0 pointer-events-none"
      } w-full h-screen fixed top-0 left-0 z-[200000000] dark:bg-black/40 bg-[#0000002a] flex items-center justify-center transition-all duration-300`}
    >
      <div className="w-[90%] md:w-[40%] mx-auto text-center dark:bg-slate-800 bg-secondary rounded-lg px-6 py-8">
        <img
          src={ImageProvider.emoji}
          alt="emoji"
          className="w-[100px] lg:w-[250px] mx-auto object-contain"
        />

        <Title level="title48" className="text-theme-primary !font-bold mt-4">
          Congratulation, you have completed your quiz.
        </Title>

        <div className="mt-6 flex justify-center">
          <CommonButton
            className="px-10 text-lg"
            onClick={() => setIsModalOpen(false)}
          >
            Done
          </CommonButton>
        </div>
      </div>
    </div>
  );
};

export default Modal;
