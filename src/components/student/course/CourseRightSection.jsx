/* eslint-disable no-constant-condition */
import React, { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CustomDuration, CustomLesson } from "@/lib/IconProvider";
import useAxiosSecure from "@/hooks/useAxiosSecure";
import { useAuth } from "@/hooks/useAuth";
import { FiLoader } from "react-icons/fi";
import toast from "react-hot-toast";

const CourseRightSection = ({
  course,
  discountInfo,
  couponCode,
  setCouponCode,
}) => {
  const axiosSecure = useAxiosSecure();
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);

  const payment = async () => {
    try {
      setLoading(true);

      const res = await axiosSecure.post(
        `/enroll-course/${course.id}`,
        {},
        {
          headers: {
            authorization: `Bearer ${token}`,
          },
        }
      );

      const redirectUrl = res?.data?.url;
      if (redirectUrl) {
        window.open(redirectUrl, "_blank");
      } else {
        console.error("Payment URL not found");
      }
    } catch (error) {
      console.error("Payment error:", error);
      toast.error(error?.response?.data?.message + ' Please Log in first');
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <div className="">
        <Card>
          <CardHeader>
            {course?.video ? (
              <video
                src={`${course?.video}`}
                controls
                className="w-full h-[350px] object-cover rounded-xl"
              ></video>
            ) : (
              <div className="w-full h-[350px] flex items-center justify-center border border-dashed rounded-xl text-gray-500 text-lg bg-gray-50">
                Video not uploaded
              </div>
            )}
          </CardHeader>

          <CardContent>
            {/* Price Section */}
            <div className="mb-6">
              {/* discountInfo */}
              {course?.offer_price ? (
                <div className="space-y-1">
                  <p className="text-xl text-gray-500 line-through">
                    ${course?.price.toFixed(2)}
                  </p>
                  <p className="text-4xl font-bold text-green-600">
                    ${course?.offer_price.toFixed(2)}{" "}
                    {/* <span className="text-sm text-red-500">
                      (${course?.offer_price} off)
                    </span> */}
                  </p>
                  {/* <p className="text-sm text-green-500">
                    Coupon applied: {discountInfo.coupon_code}
                  </p> */}
                </div>
              ) : (
                <div className="space-y-1 flex justify-between items-center">
                  <p className="text-2xl lg:text-4xl  text-black font-merriweather font-semibold">
                    ${course?.price.toFixed(2)}
                  </p>
                  <button
                    onClick={payment}
                    className="bg-theme-primary hover:bg-theme-secondary text-white px-8 py-4 rounded-full cursor-pointer"
                  >
                    {loading ? (
                      <FiLoader className="text-[1.5rem] animate-spin text-white text-center" />
                    ) : (
                      <span> Enroll Now</span>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Course Features */}
            <div className="space-y-5">
              <p className="text-2xl  text-black font-semibold">
                This Course Includes
              </p>

              <div className="flex justify-between text-gray-600">
                <p className="flex items-center gap-2">
                  <CustomLesson /> Lessons
                </p>
                <p>{course?.lessons}</p>
              </div>

              <div className="flex justify-between text-gray-600 border-y border-dashed py-4">
                <p className="flex items-center gap-2">
                  <CustomDuration /> Duration
                </p>
                <p>{course?.duration}</p>
              </div>

              <div className="flex justify-between text-gray-600">
                <p>Deadline</p>
                <p>{course?.deadline}</p>
              </div>
            </div>

            {/* Coupon & Enroll Button */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              {!discountInfo && (
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <input
                    type="text"
                    id="coupon"
                    name="coupon"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon code"
                    className={`px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition w-full sm:w-40 }`}
                  />
                  {/* <div onClick={applyCoupon}>
  
              <CelebrationButton />
          </div> */}
                  <button
                    // onClick={applyCoupon}
                    type="button"
                    // disabled={CouponMutation.isLoading}
                    className={`px-5 py-2 rounded-md font-medium text-sm md:text-base border transition cursor-pointer duration-300 bg-black text-white hover:bg-green-500 hover:text-white
              `}
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default CourseRightSection;
