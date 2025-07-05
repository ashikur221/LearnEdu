import useAxiosPublic from '@/hooks/useAxiosPublic';
import { ImageProvider } from '@/lib/ImageProvider';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router-dom';

const Signin = () => {
    const [showPassword, setShowPassword] = useState(false);
    const axiosPublic = useAxiosPublic();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {

        console.log("Form submitted:", data);
    };
    return (
        <div className="min-h-screen flex items-center justify-center  px-4">
            <div className="w-full xmd:w-1/2 xmd:p-8 rounded-lg">
                {/* Logo */}
                <Link to={"/"}>
                    <div className="flex justify-center items-center mb-4">
                        <img src={ImageProvider.logo} alt="Logo" className="h-20" />

                    </div>
                </Link>

                {/* Heading */}
                <h2 className="text-center text-xl xmd:text-3xl font-semibold text-gray-800  mb-6 font-merriweather">
                    Welcome Back
                </h2>
                <p className="text-center text-sm text-gray-500 xmd:text-lg">
                    Login your account
                </p>

                {/* Form */}
                <form
                    className="space-y-4 xmd:w-8/12 mx-auto"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div>
                        <label className="text-sm xmd:text-lg text-black">Email</label>
                        <input
                            type="email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Invalid email address",
                                },
                            })}
                            placeholder="Enter your email"
                            className={`w-full px-4 py-2 border rounded-md  focus:outline-none focus:ring-2 ${errors.email
                                }`}
                        />
                        {errors.email && (
                            <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <div className="relative">
                        <label className="text-sm xmd:text-lg text-black">Password</label>
                        <input
                            type={showPassword ? "text" : "password"}
                            {...register("password", {
                                required: "Password is required",

                            })}
                            placeholder="Enter your password"
                            className={`w-full px-4 py-2 border rounded-md bg-gray-200 focus:outline-none focus:ring-2 ${errors.password
                                }`}
                        />
                        <div
                            className="absolute top-10 right-3 cursor-pointer"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </div>
                        {errors.password && (
                            <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
                        )}
                    </div>

                    {/* Terms */}
                    <div className="flex items-center justify-between text-theme-primary font-semibold hover:underline">
                        <div className="flex items-center gap-2">
                            <input type="checkbox" className="" />
                            <span>
                                Remember me
                            </span>

                        </div>
                        <Link
                            to="/forgot-password"
                            className="hover:underline"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-theme-primary text-white py-2 rounded-full border cursor-pointer transition transform hover:scale-105 duration-150 delay-100"
                    >
                        Login
                    </button>
                </form>

                {/* OR */}
                {/* <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-2 text-sm text-gray-500">Or login with</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div> */}

                {/* Google */}
                {/* <button className="w-8/12 mx-auto border rounded-full py-2 flex justify-center items-center gap-2 bg-gray-100 transition">
            <FcGoogle className="text-xl" />
            Continue with Google
          </button> */}

                {/* Footer */}
                <p className="text-center text-sm text-gray-600 mt-6">
                    Don't have an account?{" "}
                    <Link to="/signup" className="text-black font-bold hover:underline">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Signin;