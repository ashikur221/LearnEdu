import React, { useEffect, useState, useRef } from 'react';
import thumbnail from "@/assets/images/thumbnail.png"
import instructorImg from "@/assets/images/instructor.png"
import { useNavigate } from 'react-router-dom';
import { FaStar } from 'react-icons/fa6';
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

import CourseLeftSection from './CourseLeftSection';
import CourseRightSection from './CourseRightSection';
import CourseTabs from './CourseTabs';


const response = {
    "success": true,
    "data": {
        "id": 8,
        "title": "Learn UI/UX Design. Build Real Skills. Create Great Experiences.",
        "description": "Our platform is more than just an LMS — it's a mission-driven space where climate action begins with education. We focus exclusively on courses that explore the critical role of carbon markets in addressing global climate challenges.\r\nWhether you're new to the field or a seasoned professional, our expert-designed content helps you understand and navigate topics like carbon credits, emissions trading, afforestation and reforestation (ARR), biochar, clean cookstove projects, and other nature-based climate solutions.",
        "infos": `<p>What is UI/UX Design <br /> 
        Discover how working with nature can address environmental challenges sustainably.</p>\r\n<p><br />
        🌍 Carbon Markets<br /> 
        Discover how working with nature can address environmental challenges sustainably.</p>\r\n<p><br />🔥 Biochar<br /> Discover how working with nature can address environmental challenges sustainably.</p>\r\n<p><br />🌱 Reforestation<br /> Discover how working with nature can address environmental challenges sustainably. <br />🌳 Afforestation<br /> Discover how working with nature can address environmental challenges sustainably.</p>`,
        "carriculam": null,
        "slug": "course-123",
        "thumbnail": thumbnail,
        "video": 'https://lalan.softvencefsd.xyz/uploads/course/e279ba75-172a-4ce2-89ff-1086db35e877._6447.mp4',
        "lessons": 100,
        "duration": "35 day45 hr",
        "deadline": "28 Jun, 2025",
        "price": 1200,
        "offer_price": null,
        "discount": 0,
        coupon_code: "123456",
        "instructor_id": 1,
        "user_id": 1,
        "category_id": 7,
        "category": "UI/UX Basic Learning",
        "status": "active",
        "is_featured": 1,
        "deleted_at": null,
        "created_at": "2025-06-27T02:55:16.000000Z",
        "updated_at": "2025-06-29T12:02:12.000000Z",
        "instructor_course_count": 1,
        "reviews_avg_rating": 3,
        "instructor": {
            "id": 1,
            "user_id": 1,
            "name": "Rahin Ahmed",
            "designation": "XYZ company",
            "experience": "10 years",
            "description": "I'm happy to inform you that I’ve completed all the tasks as outlined in your document. The main issue was related to a server-side cache problem, which I have now successfully resolved.",
            "image": instructorImg,
            "email": "a1@gmail.com",
            "phone": "01938936017",
            "status": "active",
            "facebook_link": "http://127.0.0.1:8000/admin/instructor/create",
            "instagram_link": "http://127.0.0.1:8000/admin/instructor/create",
            "twitter_link": "http://127.0.0.1:8000/admin/instructor/create",
            "linkedin_link": "http://127.0.0.1:8000/admin/instructor/create",
            "youtube_link": "http://127.0.0.1:8000/admin/instructor/create",
            "whatsapp": "http://127.0.0.1:8000/admin/instructor/create",
            "deleted_at": null,
            "created_at": "2025-06-16T03:19:38.000000Z",
            "updated_at": "2025-06-29T10:44:39.000000Z"
        },
        "reviews": [
            {
                "id": 18,
                "course_id": 8,
                "user_id": 6,
                "rating": "3.0",
                "comment": "nice",
                "name": null,
                "email": null,
                "created_at": "2025-07-02T10:37:36.000000Z",
                "updated_at": "2025-07-02T10:37:36.000000Z",
                "user": {
                    "id": 6,
                    "name": "Rahin",
                    "last_name": null,
                    "email": "ahmedrahin660@gmail.com",
                    "email_verified_at": "2025-06-22T00:10:03.000000Z",
                    "role": "user",
                    "status": "active",
                    "avatar": null,
                    "phone": null,
                    "otp": null,
                    "otp_expiration": null,
                    "reset_token": null,
                    "last_login_at": "2025-06-30 03:22:57",
                    "created_at": "2025-06-22T00:06:38.000000Z",
                    "updated_at": "2025-06-30T03:22:57.000000Z"
                }
            }
        ],
        "course_class": [
            {
                "id": 5,
                "course_id": 8,
                "name": "New Class",
                "description": null,
                "start_date": "2025-06-30 12:00 PM",
                "end_date": null,
                "status": "active",
                "video": "uploads/class/7be7276a-a3d2-4598-a43f-42a7e64b4739._822.mp4",
                "live_link": null,
                "created_at": "2025-06-29T10:40:27.000000Z",
                "updated_at": "2025-06-29T10:40:27.000000Z"
            },
            {
                "id": 6,
                "course_id": 8,
                "name": "Class 123",
                "description": null,
                "start_date": "2025-06-29 12:00 PM",
                "end_date": null,
                "status": "active",
                "video": "",
                "live_link": null,
                "created_at": "2025-06-29T10:48:07.000000Z",
                "updated_at": "2025-06-29T10:48:07.000000Z"
            }
        ]
    },
    "review_statistics": {
        "5_star": {
            "count": 0,
            "percentage": "20%"
        },
        "4_star": {
            "count": 0,
            "percentage": "40%"
        },
        "3_star": {
            "count": 1,
            "percentage": "100%"
        },
        "2_star": {
            "count": 0,
            "percentage": "30%"
        },
        "1_star": {
            "count": 0,
            "percentage": "70%"
        }
    },
    "isEnroll": true,
    "isReview": false,
    "totalEnroll": 2,
    "instructor_course_count": 4
}

const course = response.data;


const CourseContent = () => {
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [discountInfo, setDiscountInfo] = useState();
    const [couponCode, setCouponCode] = useState("");
    const navigate = useNavigate();
    
    // Refs for GSAP animations
    const leftSectionRef = useRef(null);
    const rightSectionRef = useRef(null);

    useGSAP(() => {
        // Scroll-triggered animation for left section
        gsap.fromTo(
            leftSectionRef.current,
            {
                opacity: 0,
                x: -100,
                scale: 0.9
            },
            {
                opacity: 1,
                x: 0,
                scale: 1,
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: leftSectionRef.current,
                    start: "top 80%", // Start animation when top of element is 80% down the viewport
                    end: "bottom 20%", // End animation when bottom of element is 20% up the viewport
                    toggleActions: "play none none reverse" // Play on enter, reverse on leave
                }
            }
        );

        // Scroll-triggered animation for right section
        gsap.fromTo(
            rightSectionRef.current,
            {
                opacity: 0,
                x: 100,
                scale: 0.9
            },
            {
                opacity: 1,
                x: 0,
                scale: 1,
                duration: 1,
                ease: "power3.out",
                delay: 0.3, // Slight delay after left section
                scrollTrigger: {
                    trigger: rightSectionRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, []);

    useEffect(() => {
        setDiscountInfo({
            discount_amount: parseFloat(course.price),
            coupon_code: response.coupon_code,
        })
    }, [])
    return (
        <div>
            <div className="flex flex-col lg:flex-row gap-8 ">
                {/* left card */}
                <div ref={leftSectionRef} className="w-full lg:w-3/4 space-y-6 lg:space-y-10">
                    <CourseLeftSection course={course} />

                    <CourseTabs courseData={course} data2={response?.review_statistics} />
                </div>

                {/* right card */}
                <div ref={rightSectionRef} className='w-full lg:w-1/2 mt-6 lg:mt-0'>
                    <CourseRightSection course={course} discountInfo={discountInfo} couponCode={couponCode} setCouponCode={setCouponCode} />
                </div>
            </div>

            {/* Modal */}
            {showLoginModal && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
                    onClick={() => setShowLoginModal(false)}
                >
                    <div
                        className="bg-white p-6 rounded-lg max-w-sm w-full"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 className="text-xl font-bold mb-4">Please Login or Signup</h2>
                        <p className="mb-6">
                            You need to be logged in to enroll in this course.
                        </p>
                        <div className="flex justify-end gap-4">
                            <button
                                onClick={() => {
                                    setShowLoginModal(false);
                                    navigate("/login");
                                }}
                                className="px-4 py-2 bg-primary text-white rounded hover:text-primary/90 hover:bg-white border border-primary cursor-pointer"
                            >
                                Login
                            </button>
                            <button
                                onClick={() => setShowLoginModal(false)}
                                className="px-4 py-2 bg-white text-black rounded hover:bg-gray-100 border border-gray-300 cursor-pointer"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CourseContent;