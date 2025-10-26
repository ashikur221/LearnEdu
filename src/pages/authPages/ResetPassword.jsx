import { ImageProvider } from "@/lib/ImageProvider";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { FiLoader } from "react-icons/fi";
import axios from "axios";
import toast from "react-hot-toast";

const ResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const email = localStorage.getItem("email") || "";
  const token = localStorage.getItem("token") || "";

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const formData = {
        email,
        reset_token: token,
        ...data,
      };
      console.log(formData);
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/reset-password`,
        formData
      );
      toast.success(res.data.message);
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full xmd:w-1/2 xmd:p-8 rounded-lg">
        <div className="flex justify-center items-center mb-4">
          <Link to={"/"}>
            <img src={ImageProvider.logo} alt="Logo" className="h-20" />
          </Link>
        </div>

        <form
          className="space-y-4 xmd:w-8/12 mx-auto"
          onSubmit={handleSubmit(onSubmit)}
        >
          <h2 className="text-center text-xl xmd:text-4xl font-merriweather font-bold text-theme-primary mb-6">
            Reset your password
          </h2>
          <p className="text-center text-lg text-gray-500 ">
            Enter a new password to continue using your account
          </p>

          <div className="relative">
            <label className="text-sm xmd:text-lg text-black">
              New Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("new_password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className={`w-full px-4 py-2 border bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.password}`}
            />
            <div
              className="absolute top-9 right-3 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="relative">
            <label className="text-sm xmd:text-lg text-black">
              Confirm Password
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              {...register("new_password_confirmation", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === watch("new_password") || "Passwords do not match",
              })}
              className={`w-full px-4 py-2 border bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.password_confirmation}`}
            />
            <div
              className="absolute top-9 right-3 cursor-pointer"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
            {errors.password_confirmation && (
              <p className="text-xs text-red-500 mt-1">
                {errors.password_confirmation.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className={`w-full bg-theme-primary cursor-pointer text-white py-2 rounded-full border transition transform hover:scale-[1.01] duration-150 delay-100 flex items-center justify-center ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? (
              <FiLoader className="text-[1.5rem] animate-spin text-white" />
            ) : (
              <>Continue</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
