import BlogCardSkeleton from "@/common/skeleton/BlogSkeleton";
import CommonBanner from "@/components/commonComponents/CommonBanner";
import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import BlogCard from "@/components/homeComponents/blogComponents/BlogCard";
import useAllBanner from "@/hooks/generalHooks/useAllBanner";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import { ImageUrl } from "@/utils/data";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Link, ScrollRestoration } from "react-router-dom";

const AllBlogs = () => {
  const axiosPublic = useAxiosPublic();
  const { data: allBanners, isLoading } = useAllBanner();

  console.log('all banner data', allBanners);


  const { data, isPending, error } = useQuery({
    queryKey: ["blogs"],
    queryFn: async () => {
      const res = await axiosPublic.get(`/blogs`);
      return res.data;
    },
  });
  if (isPending) {
    return (
      <CommonPageWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <BlogCardSkeleton key={i} />
          ))}
        </div>
      </CommonPageWrapper>
    );
  }
  if (error) {
    return <p>{error.message}</p>;
  }
  const updatedData = data?.data;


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
    <div>
      <ScrollRestoration />
      <CommonBanner bannerImg={allBanners?.blog_banner} title="All Blogs" />
      <CommonPageWrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {updatedData?.map((blog, index) => (
            <Link to={`/blog-details/${blog.id}`} key={index}>
              <BlogCard blogData={blog} />
            </Link>
          ))}
        </div>
      </CommonPageWrapper>
    </div>
  );
};

export default AllBlogs;
