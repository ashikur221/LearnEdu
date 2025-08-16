import { Correct, InCorrect, Total } from "@/assets/icon";
import CommonButton from "@/common/CommonButton";
import { FileText, RotateCw } from "lucide-react";
import React from "react";

const QuizResult = () => {
  return (
    <div className="m-3 sm:m-5 border rounded-2xl">
      <h2 className="p-4 sm:p-5 text-xl sm:text-2xl font-semibold">
        What is UI/UX Design
      </h2>

      {/* Quiz Result */}
      <div className="border p-4 sm:p-5 rounded-2xl m-3 sm:m-5 text-center">
        <h2 className="text-lg sm:text-xl font-semibold">Quiz Result</h2>
        <p className="text-xl sm:text-2xl my-3 sm:my-4 font-semibold">3/5</p>
        <div className="flex flex-col sm:flex-row sm:justify-between gap-4 sm:gap-8 my-4 sm:my-5 pt-4 sm:w-[80%] md:w-[60%] mx-auto">
          {/* Correct */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <Correct />
              <span className="font-medium text-[#00C566]">Correct</span>
            </div>
            <p className="text-[#00C566] font-semibold text-base sm:text-lg">
              3
            </p>
          </div>

          {/* Incorrect */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <InCorrect />
              <span className="font-medium text-[#E53935]">Incorrect</span>
            </div>
            <p className="text-[#E53935] font-semibold text-base sm:text-lg">
              2
            </p>
          </div>

          {/* Total */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <Total />
              <span className="font-medium">Total</span>
            </div>
            <p className="font-semibold text-base sm:text-lg">5</p>
          </div>
        </div>
      </div>

      {/* Answer Review */}
      <div className="border p-4 sm:p-5 rounded-2xl m-3 sm:m-5">
        <h2 className="text-lg sm:text-xl font-semibold">Answer Review</h2>

        {/* Incorrect Answer */}
        <div className="border p-4 sm:p-5 rounded-2xl my-4 sm:my-5 bg-[#E539351A]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
            <h4 className="text-base sm:text-lg font-medium my-2">
              Q1. Which principle is part of Hick’s Law in UX?
            </h4>
            <div className="flex items-center gap-2 mb-1">
              <InCorrect />
              <span className="text-[#E53935]">Incorrect</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between gap-4 my-3">
            <div>
              <h4 className="text-theme-primary text-sm sm:text-[15px] font-medium">
                Your Answer :
              </h4>
              <h3 className="font-semibold text-[#E53935] text-sm sm:text-base">
                Every button should animate
              </h3>
            </div>
            <div>
              <h4 className="text-theme-primary text-sm sm:text-[15px] font-medium">
                Correct Answer :
              </h4>
              <h3 className="font-semibold text-[#00C566] text-sm sm:text-base">
                The more choices, the longer it takes to decide
              </h3>
            </div>
          </div>
        </div>

        {/* Correct Answer */}
        <div className="border p-4 sm:p-5 rounded-2xl my-4 sm:my-5 bg-[#00C5661A]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
            <h4 className="text-base sm:text-lg font-medium my-2">
              Q2. What is a persona in UX design?
            </h4>
            <div className="flex items-center gap-2 mb-1">
              <Correct />
              <span className="font-medium text-[#00C566]">Correct</span>
            </div>
          </div>

          <div className="my-3 sm:my-4">
            <h4 className="text-theme-primary text-sm sm:text-[15px] font-medium">
              Correct Answer :
            </h4>
            <h3 className="font-semibold text-[#00C566] text-sm sm:text-base">
              A fictional representation of your ideal user
            </h3>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 my-4">
          <CommonButton
            path={`/student-dashboard/all-quiz/2`}
            className="flex items-center gap-1 w-full sm:w-auto justify-center"
          >
            <RotateCw size={18} />
            Retake Quiz
          </CommonButton>
          <CommonButton
            path={`/student-dashboard/open-course-details/2`}
            className="flex items-center gap-1 w-full sm:w-auto justify-center"
          >
            <FileText size={18} />
            Back to Course
          </CommonButton>
        </div>
      </div>
    </div>
  );
};

export default QuizResult;
