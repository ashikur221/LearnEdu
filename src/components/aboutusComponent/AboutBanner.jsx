import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ImageProvider } from "@/lib/ImageProvider";
import useAllBanner from "@/hooks/generalHooks/useAllBanner";
import { ImageUrl } from "@/utils/data";

const AboutBanner = () => {
  const textRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      textRef.current,
      {
        opacity: 0,
        y: 150,
        scale: 0.8,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.3,
      }
    );
  }, []);

  const { data, isLoading } = useAllBanner();

  if (isLoading) {
    return (
      <section className="relative w-full section-padding-x h-[350px] md:h-[700px] overflow-hidden animate-pulse">
        {/* Skeleton Background */}
        <div className="absolute top-0 left-0 w-full h-full bg-gray-300" />

        {/* Dark overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/20 z-10" />

        <div className="relative z-20 flex flex-col justify-center h-full text-white px-4">
          <div className="max-w-[1315px] mx-auto text-center w-full">
            {/* Skeleton text block */}
            <div className="h-10 md:h-14 w-48 md:w-72 bg-gray-400/70 rounded mx-auto" />
          </div>
        </div>
      </section>

    )
  }

  return (
    <section className="relative w-full section-padding-x h-[350px] md:h-[700px] overflow-hidden">
      <img
        src={ImageUrl + data?.about_banner}
        alt="Banner"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

      <div className="relative z-20 flex flex-col justify-center h-full  text-white px-4">
        <div className="max-w-[1315px]  mx-auto text-center w-full">
          <p
            ref={textRef}
            className="text-white text-3xl lg:text-5xl font-bold font-merriweather"
          >
            About Us
          </p>
        </div>
      </div>
    </section>
  );
};
export default AboutBanner;
