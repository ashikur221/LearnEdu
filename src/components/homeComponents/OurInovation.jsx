import { Call } from "@/assets/icon";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";

const OurInovation = () => {
  return (
    <div className="section-padding-x py-12 lg:py-24 flex flex-col md:flex-row">
      <div className="w-full md:w-[50%] relative">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="h-[520px] w-[390px] rounded-tr-[70px] rounded-bl-[70px] overflow-hidden">
            <img
              src={ImageProvider.inovation1}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-[520px] w-[390px] rounded-br-[70px] rounded-tl-[70px] overflow-hidden mt-12 md:mt-[140px]">
            <img
              src={ImageProvider.inovation2}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-1/2 md:left-0 md:translate-x-0 -translate-x-1/2 md:w-[390px] w-[90%] bg-theme-primary h-[110px] rounded-tr-[70px] rounded-bl-[70px] flex items-center justify-center gap-4 px-4">
          <div className="bg-white h-[60px] w-[60px] rounded-full flex items-center justify-center">
            <Call className="w-6 h-6" />
          </div>
          <div className="text-white">
            <h4 className="text-lg lg:text-2xl font-semibold">
              Our Phone Number
            </h4>
            <p>+12124610547</p>
          </div>
        </div>
      </div>

      <div></div>
    </div>
  );
};

export default OurInovation;
