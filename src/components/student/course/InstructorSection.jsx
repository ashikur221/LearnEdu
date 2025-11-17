import {
    CustomFB2,
    CustomInsta2,
    CustomVideo,
    CustomX2,
    CustomYoutube2,
    CustomLock
} from "@/lib/IconProvider";
import { ImageUrl } from "@/utils/data";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useRef } from "react";

const InstructorSection = ({ courseData }) => {

    const imgRef = useRef(null);
    const bioRef = useRef(null);

    useGSAP(() => {
        gsap.fromTo(imgRef.current, {
            opacity: 0,
            x: -100,
            scale: 0.9,
        },
            {
                opacity: 1,
                x: 0,
                scale: 1,
                duration: 1,
                ease: "power3.out",
            }
        ),
            gsap.fromTo(bioRef.current, {
                opacity: 0,
                x: 100,
                scale: 0.9,
            },
                {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    duration: 1,
                    ease: "power3.out",
                }
            )
    }, [])

    console.log("instructor sction", courseData)

    return (
        <div className="px-4 sm:px-6 py-8">
            <div className="flex flex-col  md:flex-row ">
                {/* Image Section */}
                <div ref={imgRef} className="md:w-1/2 ">
                    {courseData?.user?.avatar ? (
                        <div className=" flex justify-center md:justify-start">
                            <img
                                src={`${ImageUrl + courseData?.user?.avatar}`}
                                className="w-10/12 rounded-lg shadow-md"
                                alt={courseData?.user?.name}
                            />
                        </div>
                    ) : (
                        ""
                    )}{" "}
                </div>
                {/* Content Section */}
                <div ref={bioRef} className="md:w-1/2 space-y-4 sm:space-y-6">
                    {/* Header Section */}
                    <div className="border p-5 rounded-2xl border-black">
                        <div className="border-b pb-4 border-dashed border-gray-300">
                            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
                                {courseData?.user?.name}
                            </h2>
                            <p className="text-gray-600 text-base mt-1">
                                {courseData?.user?.instructor?.designation}
                            </p>
                            <p className="text-gray-600 text-base">
                                {courseData?.user?.instructor?.experience}
                            </p>
                        </div>
                    </div>




                    <div className="border p-5 rounded-2xl border-black">

                        <h2 className="text-sm sm:text-xl font-semibold text-gray-800">
                            About  {courseData?.user?.name}
                        </h2>
                        {/* Bio Section */}
                        <div className="space-y-3">
                            <p className="text-gray-600 text-base leading-relaxed">
                                {courseData?.instructor?.description}
                            </p>
                        </div>


                        {/* Social Links */}
                        <div

                            className="flex gap-3 sm:gap-4 flex-wrap pt-2"
                        >
                            {[
                                { icon: CustomFB2, url: courseData?.user?.instructor?.facebook_link },
                                { icon: CustomYoutube2, url: courseData?.user?.instructor?.youtube_link },
                                { icon: CustomInsta2, url: courseData?.user?.instructor?.instagram_link },
                                { icon: CustomX2, url: courseData?.user?.instructor?.twitter_link },
                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="h-10 w-10 flex items-center justify-center border border-gray-300 rounded-full group transition-colors duration-300 hover:bg-blue-500 hover:border-blue-500"
                                >
                                    <social.icon className="w-5 h-5 group-hover:text-white" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InstructorSection;