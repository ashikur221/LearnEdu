import { Star, StarHalf, StarOff } from "lucide-react";
import { FaStar } from "react-icons/fa";
import { MdOutlineStarPurple500 } from "react-icons/md";
import dummy2 from "@/assets/images/dummy.png";
import dayjs from "dayjs";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

const ReviewSection = ({ rattings, allData }) => {
    console.log(allData)
    const BASE_URL = import.meta.env.VITE_IMG_URL;
    const reviewList = allData?.reviews;

    const reviewRef = useRef(null);

    useGSAP(() => {
        gsap.fromTo(reviewRef.current, {
            opacity: 0,
            y: 100,
            scale: 0.9
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            scale: 1,
            ease: "power3.out",
        }
    )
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

    // const reviewList = Array(4).fill({
    //     name: 'Suchana Dey Suchi',
    //     date: '15/04/2025',
    //     rating: 4,
    //     comment:
    //         "I can't thank enough for the incredible courses they offer. I completed the 'Web Development Fundamentals' course, and it not only gave me the skills.",
    //     avatar: 'https://via.placeholder.com/40',
    // });

    return (
        <div className="px-4 py-6">
            {/* Star Summary */}
            <div className="space-y-2 lg:w-3/4">
                {rattings ? (
                    Object.entries(rattings).map(([starKey, item]) => (
                        <div key={starKey} className="flex items-center gap-2">
                            <div className="flex">{renderStars(parseInt(starKey))}</div>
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

            {/* Total Review Section */}
            <div className="lg:w-3/4">
                <h3 className="text-xl font-semibold mt-6 mb-4">Total Review</h3>
                <div className="space-y-4" ref={reviewRef}>
                    {reviewList?.map((review, idx) => (
                        <div
                            key={idx}
                            className="border rounded-md p-4 flex gap-3 items-start w-full"
                        >
                            {/* {console.log("review", review)} */}
                            <img
                                src={review?.user?.avatar ? BASE_URL + review?.user?.avatar : dummy2}
                                alt="avatar"
                                className=" rounded-full object-cover"
                            />
                            <div className="w-full">
                                <h4 className="font-semibold">{review?.user?.name}</h4>
                                <div className="flex flex-col items-start justify-between ">
                                    <div className="flex">{renderStars(review.rating)}</div>
                                </div>
                                <p className="text-sm text-gray-500">
                                    {dayjs(review.created_at).format("DD MMM YYYY")}
                                </p>
                                <p className="mt-2 text-sm sm:text-base text-[#002D2D] font-semibold">
                                    {review.comment}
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

export default ReviewSection;
