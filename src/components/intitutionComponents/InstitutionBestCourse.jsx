import Title from "@/common/Title";
import React, { useRef } from "react";
import ServiceCard from "../freelancerComponents/service/ServiceCard";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const InstitutionBestCourse = () => {
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  // Store card refs
  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  useGSAP(() => {
    // Title animation
    gsap.from(titleRef.current, {
      x: -100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Text animation
    gsap.from(textRef.current, {
      x: 100,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Card animations - staggered
    cardRefs.current.forEach((card, index) => {
      gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 0.4,
        ease: "back.out(1.4)",
        delay: index * 0.2,
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });
  }, []);

  return (
    <div ref={containerRef} className="section-padding-x py-6 lg:pt-16">
      <Title ref={titleRef} level="title48" className="text-theme-primary">
        Our Best Course
      </Title>
      <p ref={textRef} className="text-gray mt-4 w-full md:w-1/2">
        Explore top-rated courses from leading institutions. Whether you're
        looking to upskill, reskill, or start something new, our best courses
        offer expert content designed to help you succeed.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {Array.from({ length: 6 }).map((_, index) => {
          return <ServiceCard key={index} ref={addToRefs} />;
        })}
      </div>
    </div>
  );
};

export default InstitutionBestCourse;
