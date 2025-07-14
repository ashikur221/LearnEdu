import React from "react";
import { useForm } from "react-hook-form";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="border px-2 border-theme-primary rounded-lg py-4">
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full outline-none"
            {...register("name")}
          />
        </div>
        <div className="border px-2 border-theme-primary rounded-lg py-4">
          <input
            type="text"
            placeholder="Enter your email address"
            className="w-full outline-none"
            {...register("email")}
          />
        </div>
        <div className="border px-2 border-theme-primary rounded-lg py-4">
          <input
            type="number"
            placeholder="Your phone number"
            className="w-full outline-none"
            {...register("phone")}
          />
        </div>
        <div className="border px-2 border-theme-primary rounded-lg py-4">
          <textarea
            placeholder="Enter your message"
            className="w-full h-32 outline-none"
            {...register("message")}
          />
        </div>
        <button
          type="submit"
          className="bg-theme-primary hover:bg-theme-secondary text-white px-4 py-4 rounded-lg cursor-pointer"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
