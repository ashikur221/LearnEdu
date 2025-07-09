import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";

const InstructorEditPassword = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Security form data:", data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block font-medium mb-2">Current Password</label>
        <input
          type="password"
          placeholder="enter your current password"
          {...register("currentPassword", {
            required: "Current password is required",
          })}
          className="w-full border text-gray rounded-lg px-3 py-2"
        />
        {errors.currentPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.currentPassword.message}
          </p>
        )}
      </div>

      <div>
        <label className="block font-medium mb-2">New Password</label>
        <input
          type="password"
          placeholder="enter your new password"
          {...register("newPassword", {
            required: "New password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
          className="w-full border text-gray rounded-lg px-3 py-2"
        />
        {errors.newPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.newPassword.message}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <label className="block font-medium mb-2">Re-enter Password</label>
        <input
          type="password"
          placeholder="enter your re-enter password"
          {...register("confirmPassword", {
            required: "Please confirm your password",
            validate: (value, formValues) =>
              value === formValues.newPassword || "Passwords do not match",
          })}
          className="w-full border text-gray     rounded-lg px-3 py-2"
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>
      {/* <div className="flex justify-end">
        <Link
          to={"/instructor-dashboard/forget-password"}
          className="text-sm text-theme-secondary hover:underline cursor-pointer"
        >
          Forget Password
        </Link>
      </div> */}

      <div className="">
        <button
          type="submit"
          className="bg-theme-secondary hover:bg-theme-primary  text-white px-6 py-2 rounded-lg cursor-pointer"
        >
          reset your password
        </button>
      </div>
    </form>
  );
};

export default InstructorEditPassword;
