import { Star, StarHalf, StarOff } from "lucide-react";
import { FaStar } from "react-icons/fa";
import { MdOutlineStarPurple500 } from "react-icons/md";
import dummy2 from "@/assets/images/dummy.png";
import dayjs from "dayjs";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ServiceReviewSection = ({ allData }) => {
    console.log(allData)
    const BASE_URL = import.meta.env.VITE_IMG_URL;

    // Create refs for different sections
    const sectionRef = useRef(null);
    const starSummaryRef = useRef(null);
    const reviewItemsRef = useRef(null);

    useGSAP(() => {
        // Step 1: Animate star summary items with stagger
        gsap.fromTo(
            starSummaryRef.current?.children,
            {
                opacity: 0,
                y: 30,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.1, // 0.1 seconds between each star rating bar
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Step 2: Animate the progress bar fills
        if (starSummaryRef.current) {
            const progressBars = starSummaryRef.current.querySelectorAll('.bg-black');
            gsap.fromTo(
                progressBars,
                {
                    width: "0%"
                },
                {
                    width: (i, target) => {
                        // Get the width from the style attribute
                        const parent = target.parentElement;
                        const percentageSpan = parent.nextElementSibling;
                        return percentageSpan?.textContent || "0%";
                    },
                    duration: 1.2,
                    stagger: 0.15, // 0.15 seconds between each progress bar
                    ease: "power2.out",
                    delay: 0.3, // Start after the star summary items appear
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        end: "bottom 20%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }

        // Step 3: Animate review items with stagger
        gsap.fromTo(
            reviewItemsRef.current?.children,
            {
                opacity: 0,
                y: 50,
                scale: 0.95
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.2, // 0.2 seconds between each review item
                ease: "power3.out",
                delay: 0.6, // Start after progress bars
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, [])

    const renderStars = (count) => {
        return Array.from({ length: 5 }).map((_, i) => (
            <MdOutlineStarPurple500
                key={i}
                className={`text-2xl ${i < count ? "text-yellow-400 fill-yellow-400 " : "text-gray-300"
                    }`}
            />
        ));
    };

    const rattings = [
        {
            starKey: 5,
            percentage: "80%"
        },
        {
            starKey: 2,
            percentage: "20%"
        },
        {
            starKey: 1,
            percentage: "10%"
        },
        {
            starKey: 4,
            percentage: "40%"
        },
        {
            starKey: 3,
            percentage: "30%"
        },
        {
            starKey: 2,
            percentage: "20%"
        },
    ]

    return (
        <div ref={sectionRef} className="px-4 py-6">
            {/* Star Summary */}
            <div className=" bg-gray-light p-5 rounded-2xl flex flex-col lg:flex-row gap-10 justify-between">
                <div ref={starSummaryRef} className=" lg:w-[70%] space-y-2 ">
                    {rattings ? (
                        rattings?.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                                <div className="flex">{renderStars(parseInt(item.starKey))}</div>
                                <div className="w-full bg-gray-200 h-2 rounded overflow-hidden">
                                    <div
                                        className="bg-black h-full"
                                        style={{ width: item.percentage }}
                                    ></div>
                                </div>
                                <span className="text-sm text-gray-500">{item.percentage}</span>
                            </div>
                        ))
                    ) : (
                        <p className="text-sm text-gray-400">No ratings available</p>
                    )}
                </div>
                <div className="lg:w-[30%] bg-white flex flex-col gap-2 items-center justify-center text-center rounded-2xl p-5">
                    <p className="text-xl">customer Reviews & Ratings</p>
                    <p className="text-5xl font-merriweather font-semibold">4.9/5.0</p>
                    <div className="flex">{renderStars(5)}</div>
                    <p className="text-sm text-gray-500">Based on 2,429 Reviews</p>
                </div>
            </div>


            {/* Total Review Section */}
            <div className=" mt-10">
                <h3 className="text-2xl text-theme-primary font-semibold font-merriweather mt-6 mb-4">Total Review</h3>
                <div ref={reviewItemsRef} className="space-y-4">
                    {[1, 2, 3, 4]?.map((review, idx) => (
                        <div
                            key={idx}
                            className="border rounded-md p-4 flex flex-col xmd:flex-row gap-3 items-center w-full"
                        >
                            {/* {console.log("review", review)} */}
                            <img
                                src={review?.user?.avatar ? BASE_URL + review?.user?.avatar : dummy2}
                                alt="avatar"
                                className=" rounded-full object-cover"
                            />
                            <div className="w-full">
                                <h4 className="font-semibold text-xl font-merriweather">Kabir Nishat</h4>
                                <div className="flex  items-center gap-4 ">
                                    <div className="flex">{renderStars(4)}</div>
                                    <p className="text-sm text-gray-500">
                                        {dayjs(review.created_at).format("DD MMM YYYY")}
                                    </p>
                                </div>

                                <p className="mt-2 text-sm sm:text-base text-gray-500 ">
                                    "I can't thank enough for the incredible courses they offer. I completed the 'Web Development Fundamentals' course, and it not only gave me the skills."
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* <RattingSection /> */}
            </div>

            {/* Reload Button */}
            {/* <div className="flex justify-end mt-4">
        <button className="px-4 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700">
          Reload
        </button>
      </div> */}
        </div>
    );
};

export default ServiceReviewSection;
