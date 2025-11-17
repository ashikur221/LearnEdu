import React, { useRef } from 'react';
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const OverviewSection = ({ courseData }) => {
    const sectionRef = useRef(null);
    const firstHeadingRef = useRef(null);
    const firstContentRef = useRef(null);
    const secondHeadingRef = useRef(null);
    const secondContentRef = useRef(null);

    useGSAP(() => {
        // Stagger animation for first heading
        gsap.fromTo(
            firstHeadingRef.current,
            {
                opacity: 0,
                y: 50,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Stagger animation for first content
        gsap.fromTo(
            firstContentRef.current.children,
            {
                opacity: 0,
                y: 30,
                scale: 0.95
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.2,
                ease: "power2.out",
                delay: 0.3,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Stagger animation for second heading
        gsap.fromTo(
            secondHeadingRef.current,
            {
                opacity: 0,
                y: 50,
                scale: 0.9
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: "power3.out",
                delay: 0.6,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Stagger animation for second content
        gsap.fromTo(
            secondContentRef.current.children,
            {
                opacity: 0,
                y: 30,
                scale: 0.95
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.2,
                ease: "power2.out",
                delay: 0.9,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    end: "bottom 20%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, []);

    console.log('data10', courseData);

    return (
        <div ref={sectionRef} className="space-y-5">
            <div className="">
                <div ref={firstHeadingRef}>
                    <h2 className="text-lg md:text-3xl font-semibold mb-2">
                        Course Overview
                    </h2>
                </div>
                <div ref={firstContentRef} className="text-gray-500 text-sm md:text-base">
                    <p className=""></p>
                    <p className="">{courseData?.description}</p>
                </div>
            </div>
            <div className="space-y-5">
                <div ref={secondHeadingRef}>
                    {/* <h2 className="text-lg md:text-3xl font-semibold mb-2">
                        What You Will Learn?
                    </h2> */}
                </div>
                <div ref={secondContentRef} dangerouslySetInnerHTML={{ __html: courseData?.infos }}></div>
            </div>
        </div>
    );
};

export default OverviewSection;