/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { slideInBottom } from "@/animation/Animation";
import Title from "@/common/Title";
import Marquee from "react-fast-marquee";
import React from "react";

const OurPartners = () => {
  const Data = [
    {
      title: "Google",
      url: "https://google.com",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
      bgColor: "bg-red-100",
    },
    {
      title: "Microsoft",
      url: "https://microsoft.com",
      logo: "https://logo.clearbit.com/microsoft.com",
      bgColor: "bg-blue-100",
    },
    {
      title: "Apple",
      url: "https://apple.com",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
      bgColor: "bg-gray-100",
    },
    {
      title: "Amazon",
      url: "https://amazon.com",
      logo: "https://logo.clearbit.com/amazon.com",
      bgColor: "bg-yellow-100",
    },
    {
      title: "Meta",
      url: "https://meta.com",
      logo: "https://logo.clearbit.com/meta.com",
      bgColor: "bg-purple-100",
    },
    {
      title: "Netflix",
      url: "https://netflix.com",
      logo: "https://logo.clearbit.com/netflix.com",
      bgColor: "bg-pink-100",
    },
    {
      title: "Tesla",
      url: "https://tesla.com",
      logo: "https://logo.clearbit.com/tesla.com",
      bgColor: "bg-slate-100",
    },
    {
      title: "Spotify",
      url: "https://spotify.com",
      logo: "https://logo.clearbit.com/spotify.com",
      bgColor: "bg-green-100",
    },
    {
      title: "Apple",
      url: "https://apple.com",
      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
      bgColor: "bg-indigo-100",
    },
    {
      title: "Amazon",
      url: "https://amazon.com",
      logo: "https://logo.clearbit.com/amazon.com",
      bgColor: "bg-orange-100",
    },
    {
      title: "Meta",
      url: "https://meta.com",
      logo: "https://logo.clearbit.com/meta.com",
      bgColor: "bg-violet-100",
    },
    {
      title: "Netflix",
      url: "https://netflix.com",
      logo: "https://logo.clearbit.com/netflix.com",
      bgColor: "bg-rose-100",
    },
    {
      title: "Tesla",
      url: "https://tesla.com",
      logo: "https://logo.clearbit.com/tesla.com",
      bgColor: "bg-zinc-100",
    },
    {
      title: "Spotify",
      url: "https://spotify.com",
      logo: "https://logo.clearbit.com/spotify.com",
      bgColor: "bg-emerald-100",
    },
  ];

  return (
    <div className="section-padding-x">
      <motion.div
        variants={slideInBottom}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <Title level="title48" className="text-center pb-12">
          Our Partners
        </Title>
      </motion.div>

      <Marquee
        gradient={false}
        speed={120}
        pauseOnHover={true}
        className="mb-6"
      >
        {Data.map((item, index) => (
          <div
            key={index}
            className={`p-3 mx-4 rounded-xl flex items-center justify-center min-w-[120px] ${item.bgColor}`}
          >
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              <img
                className="w-[100px] h-[50px] object-contain"
                src={item.logo}
                alt={item.title}
              />
            </a>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default OurPartners;
