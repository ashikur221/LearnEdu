import React from "react";
import { useForm } from "react-hook-form";

const SendEmail = () => {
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-5">
      <div className="sm:col-span-2">
        <label className="block font-medium mb-2">Re-enter Password</label>
        <input
          type="text"
          placeholder="enter your email"
          {...register("email", {
            required: "Please confirm your password",
            validate: (value, formValues) =>
              value === formValues.newPassword || "email",
          })}
          className="w-full border text-gray     rounded-lg px-3 py-2"
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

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

export default SendEmail;
