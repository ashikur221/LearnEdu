/* eslint-disable react-hooks/rules-of-hooks */
import { CommonPageWrapper } from "@/components/commonComponents/CommonPageWrapper";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import { ScrollRestoration, useParams } from "react-router-dom";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { useQuery } from "@tanstack/react-query";
import BlogCardSkeleton from "@/common/skeleton/BlogSkeleton";

const BlogDetails = () => {
  const imgRef = useRef(null);
  const axiosPublic = useAxiosPublic();
  const { id } = useParams();

  const { data, isPending, error } = useQuery({
    queryKey: ["blogDetails", id],
    queryFn: async () => {
      const res = await axiosPublic.get(`/blog-details/${id}`);
      return res.data;
    },
  });

  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Image animation with ScrollTrigger
    gsap.fromTo(
      imgRef.current,
      {
        opacity: 0,
        y: 100,
        scale: 0.8,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Details sections animation with ScrollTrigger
    gsap.fromTo(
      ".details",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".details",
          start: "top 90%",
          end: "bottom 6%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  const updatedData = data?.data;
  if (isPending)
    return (
      <CommonPageWrapper>
        <BlogCardSkeleton />
      </CommonPageWrapper>
    );
  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <ScrollRestoration />
      <CommonPageWrapper>
        <div className="flex flex-col items-center gap-5">
          <p className="font-merriweather font-semibold text-theme-primary text-2xl">
            Blog Page
          </p>
          <p className="md:text-5xl font-merriweather font-semibold">
            {updatedData.title}
          </p>
          <p className="text-gray text-sm xmd:text-lg">
            {new Date(updatedData?.created_at).toDateString()}
          </p>
        </div>
        <img
          ref={imgRef}
          src={`${import.meta.env.VITE_IMG_URL}/${updatedData?.image}`}
          className="w-full h-[450px] object-cover rounded-2xl"
          alt="blogDetails"
        />

        <p className="">{updatedData?.short_description}</p>

        <div
          className="flex flex-col gap-10"
          dangerouslySetInnerHTML={{ __html: updatedData.content }}
        ></div>
      </CommonPageWrapper>
    </div>
  );
};

export default BlogDetails;
