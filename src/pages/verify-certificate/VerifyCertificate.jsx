import { ImageProvider } from "@/lib/ImageProvider";
import { ShieldAlert } from "lucide-react";
import React from "react";

const VerifyCertificate = () => {
  return (
    <div className="section-padding-x py-10 lg:py-20 flex flex-col lg:flex-row justify-between gap-6">
      <div className="border p-5 rounded-lg w-full lg:w-1/2">
        <img
          className="w-full h-[250px] lg:h-[350px] object-contain my-3 lg:my-4"
          src={ImageProvider.verify}
          alt="image"
        />
        <div className="border p-5 rounded-lg">
          <label className="block text-theme-primary font-semibold mb-2">
            Certificate Serial Number
          </label>
          <input
            type="text"
            className="w-full border px-4 py-3 rounded-xl outline-none "
            placeholder="Enter your serial number"
          />
          <button className="w-full bg-theme-primary text-white px-4 py-3 rounded-xl mt-4 hover:bg-theme-secondary transition-all duration-300 ease-in-out">
            Check Now
          </button>
        </div>
      </div>
      <div className="border p-5 rounded-lg w-full lg:w-1/2 flex flex-col justify-center">
        <h2 className="flex items-center gap-2 text-red-600 border p-5 rounded-lg bg-[#f2bfbc1a]">
          <ShieldAlert />
          invalid certificate number . please try again
        </h2>
      </div>
    </div>
  );
};

export default VerifyCertificate;
