import useAxiosPublic from "@/hooks/useAxiosPublic";
import { ImageProvider } from "@/lib/ImageProvider";
import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, Mail } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const Newsletter = () => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const axiosPublic = useAxiosPublic();

    const subscription = useMutation({
        mutationFn: async (data) => {
            const response = await axiosPublic.post("/subscription", data);
            return response?.data;
        },
        onSuccess: (response) => {
            toast.success(response?.message || "Subscribed successfully!");
            reset();
        },
        onError: (error) => {
            const errorMessage =
                error.response?.data?.errors || "Something went wrong, try again later!!";
            toast.error(errorMessage);
        },
    });

    const onSubmit = (data) => {
        subscription.mutate(data);
    };

    return (
        <div className="rounded-xl relative bg-theme-primary lg:mx-auto my-8 w-full bg-cover bg-center bg-no-repeat min-h-[400px] sm:min-h-[500px] flex items-center">
            <div className="w-full rounded-xl">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col items-start p-6 sm:p-12 md:p-16 lg:p-20 gap-4 sm:gap-5"
                >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl text-white font-bold">
                        Subscribe Our Newsletter
                    </h1>
                    <p className="text-base sm:text-lg text-[#eeeeee] max-w-3xl md:max-w-4xl">
                        Unlock a world of learning with a wide range of expertly crafted
                        courses—all brought together in one seamless platform tailored to
                        your unique interests and goals.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl">
                        <div className="flex items-center gap-2 bg-white/90 p-2 pl-4 rounded-full w-full sm:w-auto flex-grow">
                            <Mail className="text-gray-500" size={18} />
                            <input
                                type="email"
                                placeholder="example@gmail.com"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Enter a valid email address",
                                    },
                                })}
                                className="bg-transparent border-none focus:outline-none text-gray-700 placeholder-gray-400 w-full"
                            />
                        </div>
                    </div>
                    {errors.email && (
                        <p className="text-sm text-red-500 -mt-2">{errors.email.message}</p>
                    )}

                    <button
                        type="submit"
                        disabled={subscription.isPending}
                        className="flex items-center justify-center gap-2 px-12 py-3 rounded-full text-sm sm:text-base font-medium transition duration-300 bg-[#FEEAA0] hover:bg-white text-black hover:text-black transform hover:scale-105 whitespace-nowrap disabled:opacity-70"
                    >
                        {subscription.isPending ? "Sending..." : "Send"}
                        <ArrowUpRight size={16} />
                    </button>
                </form>
                <img
                    className="hidden xlg:block absolute right-32 -top-16"
                    src={ImageProvider?.newsletter}
                    alt="Newsletter illustration"
                />
            </div>
        </div>
    );
};

export default Newsletter;
