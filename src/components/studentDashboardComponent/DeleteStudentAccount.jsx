import CommonButton from "@/common/CommonButton";
import Title from "@/common/Title";
import React from "react";

const DeleteStudentAccount = ({ isModalOpen, setIsModalOpen }) => {
  return (
    <div
      className={`${
        isModalOpen
          ? "scale-[1] opacity-100"
          : "scale-[0] opacity-0 pointer-events-none"
      } w-full h-screen fixed top-0 left-0 z-[200000000] dark:bg-black/40 bg-[#0000002a] flex items-center justify-center transition-all duration-300`}
    >
      <div className="w-[90%] md:w-[40%] mx-auto text-center dark:bg-slate-800 bg-secondary rounded-lg px-6 py-8">
        <Title level="title48" className="text-theme-primary !font-bold my-4">
          Do you really want to delete your account
        </Title>

        <div className="mt-8 flex justify-center gap-6">
          <CommonButton
            className="w-[32%] lg:w-[18%] text-lg"
            onClick={() => setIsModalOpen(false)}
          >
            Yes
          </CommonButton>
          <CommonButton
            className="w-[32%] lg:w-[18%] text-lg"
            onClick={() => setIsModalOpen(false)}
          >
            No
          </CommonButton>
        </div>
      </div>
    </div>
  );
};

export default DeleteStudentAccount;
