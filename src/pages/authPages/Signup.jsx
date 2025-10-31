import { useAuth } from "@/hooks/useAuth";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { ImageProvider } from "@/lib/ImageProvider";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { FiLoader } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const location = useLocation();
  const role = location.state?.role;
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { handleAuthSuccess } = useAuth();
  const axiosPublic = useAxiosPublic();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const formData = {
        ...data,
        role,
      };
      const res = await axiosPublic.post(`/register`, formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      handleAuthSuccess({
        token: res.data.token,
        user: { email: data.email, role },
      });
      toast.success(res.data.message);
      navigate("/verify-otp");
    } catch (error) {
      toast.error(error.response.data.error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full md:w-3/4 lg:w-2/3 xl:w-1/2 xmd:p-8 rounded-lg">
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
            Welcome to OMNEDU
          </h2>
          <p className="text-center text-lg text-gray-500 ">
            Register to create your first account start exploring the photo
            gallery in Graphos.
          </p>

          <div>
            <label className="text-sm xmd:text-lg text-black ">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              {...register("name", { required: "Full name is required" })}
              className={`w-full px-4 py-2 border bg-gray-200 rounded-md placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.name}`}
            />
            {errors.name && (
              <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="text-sm xmd:text-lg text-black">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Invalid email address",
                },
              })}
              className={`w-full px-4 py-2 border placeholder:text-gray-400 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.email}`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="relative">
            <label className="text-sm xmd:text-lg text-black">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              className={`w-full px-4 py-2 border placeholder:text-gray-400 bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.password}`}
            />
            <div
              className="absolute top-10 right-3 cursor-pointer"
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
              {...register("password_confirmation", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              className={`w-full px-4 py-2 placeholder:text-gray-400 border bg-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.password_confirmation}`}
            />
            <div
              className="absolute top-10 right-3 cursor-pointer"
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

          <div className="flex items-start space-x-2 text-sm text-gray-600">
            <input
              type="checkbox"
              {...register("terms", {
                required: "You must agree to the terms",
              })}
              className="mt-1"
            />
            <span>
              I have read, and agree with{" "}
              <a className="font-semibold text-theme-primary" href="#">
                Terms of services
              </a>{" "}
              &{" "}
              <a className="text-theme-primary font-semibold" href="#">
                Privacy policy
              </a>
            </span>
          </div>
          {errors.terms && (
            <p className="text-xs text-red-500 mt-1">{errors.terms.message}</p>
          )}

          <button
            type="submit"
            className={`w-full bg-theme-primary text-white py-2 rounded-md hover:bg-theme-secondary transition duration-300 ease-in-out flex items-center justify-center cursor-pointer ${
              loading ? "bg-gray-400 cursor-not-allowed" : ""
            }`}
          >
            {loading ? (
              <FiLoader className="text-[1.5rem] animate-spin text-white text-center" />
            ) : (
              <>Register</>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to={"/signin"} className="text-black font-bold hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
