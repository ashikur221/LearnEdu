import { Book, Clock, HalfStar, Star } from "@/assets/icon";
import SkeletonCourseCard from "@/common/skeleton/SkeletonCourseCard ";
import StarRating from "@/common/StartRating";
import Title from "@/common/Title";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { ImageProvider } from "@/lib/ImageProvider";
import { ImageUrl } from "@/utils/data";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Link } from "react-router-dom";
// const courses = [
//   {
//     id: 1,
//     image: ImageProvider.course,
//     icon: ImageProvider.icon,
//     title: "Create Amazing Colour Schemes for Your UX Design Projects",
//     instructor: "Kabit Nishat",
//     tag: "UI/UX",
//     duration: "8h 32min",
//     lessons: "25 Lesson",
//     price: "355$",
//     oldPrice: "499$",
//     rating: "3.9",
//   },
//   {
//     id: 2,
//     image: ImageProvider.course,
//     icon: ImageProvider.icon1,
//     title: "Mastering Typography in Design",
//     instructor: "Alvi Rahman",
//     tag: "Design",
//     duration: "6h 20min",
//     lessons: "18 Lesson",
//     price: "299$",
//     oldPrice: "399$",
//     rating: "4.8",
//   },
//   {
//     id: 3,
//     image: ImageProvider.course,
//     icon: ImageProvider.icon2,
//     title: "Complete Figma Guide for Beginners",
//     instructor: "Sadia Nabila",
//     tag: "UI/UX",
//     duration: "5h 45min",
//     lessons: "20 Lesson",
//     price: "199$",
//     oldPrice: "299$",
//     rating: "4.7",
//   },
//   {
//     id: 4,
//     image: ImageProvider.course,
//     icon: ImageProvider.icon3,
//     title: "Webflow for Designers: Zero to Hero",
//     instructor: "Sakib Hasan",
//     tag: "No-Code",
//     duration: "7h 10min",
//     lessons: "22 Lesson",
//     price: "325$",
//     oldPrice: "420$",
//     rating: "4.8",
//   },
//   {
//     id: 5,
//     image: ImageProvider.course,
//     icon: ImageProvider.icon,
//     title: "UX Writing Fundamentals for Designers",
//     instructor: "Tania Akter",
//     tag: "UX",
//     duration: "4h 30min",
//     lessons: "15 Lesson",
//     price: "149$",
//     oldPrice: "249$",
//     rating: "4.6",
//   },
//   {
//     id: 6,
//     image: ImageProvider.course,
//     icon: ImageProvider.icon1,
//     title: "Build Landing Pages That Convert",
//     instructor: "Arman Hossain",
//     tag: "Marketing",
//     duration: "3h 45min",
//     lessons: "12 Lesson",
//     price: "199$",
//     oldPrice: "299$",
//     rating: "4.9",
//   },
//   {
//     id: 7,
//     image: ImageProvider.course,
//     icon: ImageProvider.icon2,
//     title: "Advanced UI Design: Trends and Tactics",
//     instructor: "Farhan Alam",
//     tag: "UI/UX",
//     duration: "9h 15min",
//     lessons: "30 Lesson",
//     price: "399$",
//     oldPrice: "499$",
//     rating: "4.9",
//   },
//   {
//     id: 8,
//     image: ImageProvider.course,
//     icon: ImageProvider.icon3,
//     title: "Learn Motion Design in After Effects",
//     instructor: "Nashit Nawaz",
//     tag: "Motion",
//     duration: "10h 00min",
//     lessons: "28 Lesson",
//     price: "429$",
//     oldPrice: "599$",
//     rating: "4.8",
//   },
// ];

const CourseCard = () => {
  const axiosPublic = useAxiosPublic();

  const { data, isLoading } = useQuery({
    queryKey: ["coursesData"],
    queryFn: async () => {
      const res = await axiosPublic.get(`/courses?limit=8`);
      return res?.data?.data;
    },
  });
  if (isLoading) {
    return <SkeletonCourseCard />;
  }
  return (
    <div className="section-padding-x  lg:py-12">
      <div className="relative">
        <img
          className="hidden lg:block absolute left-8 -bottom-6 -z-10"
          src={ImageProvider.featuer}
          alt="image"
        />
        <img
          className="hidden lg:block absolute right-[29%] bottom-12 -z-10"
          src={ImageProvider.feature1}
          alt="image"
        />
        <Title level="title48" className="text-theme-primary text-center">
          Find Your From The <br className="hidden md:block" /> Feature Courses
        </Title>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">
        {data?.slice(0, 4).map((course) => (
          <Link
            to={`/course-details/${course.id}`}
            key={course.id}
            className="border-2 rounded-lg p-5 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] hover:shadow-lg transform transition-all duration-500 ease-in-out cursor-pointer"
          >
            <div className="overflow-hidden">
              <img
                className="w-full h-[250px] object-cover rounded-lg hover:scale-105 transition duration-500 ease-in-out"
                src={ImageUrl + course.thumbnail}
                alt="course"
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <p>{course.instructor}</p>
              </div>
            </div>

            <p className="md:text-lg text-theme-secondary">{course.title}</p>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-2">
                <Clock />
                <p className="text-gray">{course.duration}</p>
              </div>
              <div className="flex items-center gap-2">
                <Book />
                <p className="text-gray">{course.lessons}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <p className="text-[#18C357] md:text-2xl font-medium">
                  {course?.offer_price}
                </p>
                <p className="text-theme-secondary text-sm line-through font-medium">
                  {course?.price}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <p>{course.reviews_avg_rating}</p>
                <StarRating rating={course.reviews_avg_rating} />
              </div>
            </div>
          </Link>
        ))}
      </div>
      <div className="flex items-center justify-end mt-6">
        <Link
          to={`/course`}
          className="px-6 py-2 md:py-3.5 text-sm font-medium rounded-full text-theme-primary border border-theme-primary hover:bg-theme-secondary hover:text-white hover:border-theme-secondary transition cursor-pointer"
        >
          View All
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;
