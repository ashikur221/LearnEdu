import BlogCardSkeleton from "@/common/skeleton/BlogSkeleton";
import CommonBanner from "@/components/commonComponents/CommonBanner";
import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import BlogCard from "@/components/homeComponents/blogComponents/BlogCard";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { ImageProvider2 } from "@/lib/ImageProvider2";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Link, ScrollRestoration } from "react-router-dom";

const AllBlogs = () => {
  const axiosPublic = useAxiosPublic();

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
  return (
    <div>
      <ScrollRestoration />
      <CommonBanner bannerImg={ImageProvider2.blogBanner} title="All Blogs" />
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
