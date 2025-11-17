// CourseReviewForm.jsx
import { useAuth } from "@/hooks/useAuth";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiLoader } from "react-icons/fi";
import { useParams } from "react-router-dom";

const CourseReviewForm = ({ refetch, isReview }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const { token } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    if (isReview) {
      toast.error("You have already submitted a review for this course!");
      return;
    }

    setIsLoading(true);
    try {
      await axiosSecure.post(`/give-review/${id}`, data, {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });
      if (refetch) {
        refetch();
      }
      toast.success("Review submitted successfully!");
      reset();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full mt-12 p-6 border border-gray-200 dark:border-slate-700 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-theme-primary mb-6">
        Give Your Review
      </h2>

      {/* Show warning if already reviewed */}
      {isReview && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">
            You have already submitted a review for this course.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Rating Field */}
        <div>
          <label
            htmlFor="rating"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Your Rating (1-5)
          </label>
          <input
            type="number"
            id="rating"
            min="1"
            max="5"
            step="0.1"
            disabled={isReview}
            {...register("rating", {
              required: "Rating is required",
              min: {
                value: 1,
                message: "Rating must be at least 1",
              },
              max: {
                value: 5,
                message: "Rating cannot exceed 5",
              },
            })}
            className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-transparent dark:bg-slate-800 dark:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            placeholder="Enter rating from 1 to 5"
          />
          {errors.rating && (
            <p className="text-red-500 text-sm mt-1">{errors.rating.message}</p>
          )}
        </div>

        {/* Comment Field */}
        <div>
          <label
            htmlFor="comment"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            Your Review
          </label>
          <textarea
            id="comment"
            rows="4"
            disabled={isReview}
            {...register("comment", {
              required: "Review comment is required",
              minLength: {
                value: 10,
                message: "Review must be at least 10 characters",
              },
            })}
            className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-transparent dark:bg-slate-800 dark:text-white transition-colors resize-vertical disabled:opacity-50 disabled:cursor-not-allowed"
            placeholder="Share your experience with this course..."
          />
          {errors.comment && (
            <p className="text-red-500 text-sm mt-1">
              {errors.comment.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isReview || isLoading}
          className="w-full bg-theme-primary text-white py-3 px-6 rounded-lg font-medium hover:bg-theme-secondary transition-colors duration-300 focus:ring-2 focus:ring-offset-2 focus:ring-theme-primary cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <FiLoader className="text-[1.5rem] animate-spin text-white text-center flex justify-center w-full" />
          ) : isReview ? (
            "Already Reviewed"
          ) : (
            "Submit Review"
          )}
        </button>
      </form>
    </div>
  );
};

export default CourseReviewForm;
