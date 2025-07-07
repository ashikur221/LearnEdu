import { CommonPageWrapper } from '@/components/commonComponents/CommonPageWrapper';
import LatestBlog from '@/components/homeComponents/LatestBlog';
import { ImageProvider2 } from '@/lib/ImageProvider2';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react';
import { ScrollRestoration } from 'react-router-dom';

const BlogDetails = () => {

    const blogDetails = {
        id: 2,
        image: ImageProvider2.blogDetailImages,
        date: "Jul 7, 2025",
        time: "10:00 AM",
        title: "Enhanced Features for a Better Experience",
        description: "A comprehensive overview of UI and UX design principles, how they differ, and how they work together to create successful digital products.",
        content: {

            intro: {
                heading: "UI/UX design is all about creating products — like websites, apps, and software — that are easy and enjoyable for people to use.",
                description: [
                    "UI (User Interface) design is focused on what the product looks like: Think of colors, buttons, icons, typography, and layout — everything you can see and click on. UI design is about making sure the interface looks good and is visually appealing.",
                    "UX (User Experience) design is focused on how the product feels: It’s about the entire journey a user takes when interacting with the product — making sure it’s logical, smooth, and intuitive. Good UX design means the product is easy to navigate and solves the user’s problems in the simplest way.",
                    "Together, UI and UX help create products that look great, are simple to use, and give users a pleasant and efficient experience. 🎨💡"
                ],
            },

            uiDesign: {
                heading: "What is UI (User Interface) Design?",

                description: [
                    "Layout & Structure – arranging content and elements in a clear, balanced way so that the screen is easy to scan.",
                    "Visual Design – choosing colour schemes, typography, spacing, images, and icons that suit the brand and make the product appealing.",
                    "Interactive Elements – designing menus, buttons, sliders, forms, and other elements that users can click, tap, or swipe.",
                    "Consistency – ensuring that all screens have a unified style so that the app or website looks and feels coherent.",
                    "✅ Clean and visually attractive",
                    "✅ Easy to navigate and understand",
                    "✅ Responsive on all devices (desktop, phone, tablet)"
                ],

            },
            uxDesign: {
                heading: "What is UX (User Experience) Design?",
                description: [
                    "User needs & goals – What are users trying to do? How can we help them do it faster and easier?",
                    "User research & empathy – Understanding the target audience through interviews, surveys, personas, and usability tests.",
                    "Information architecture – Organizing content and structure so people find what they need quickly.",
                    "Flow & usability – Mapping out the steps a user takes (user flow), reducing friction, and avoiding confusion.",
                    "Testing & iteration – Observing how real people use the product, gathering feedback, and improving continuously.",
                    "✅ User-centered and intuitive",
                    "✅ Efficient – fewer clicks to achieve a goal",
                    "✅ Accessible – easy for everyone to use",
                    "✅ Helpful – solves real user problems"
                ],

            },
            workingTogether: {
                heading: "How UI & UX Work Together",
                description: [
                    "UI and UX design go hand in hand:",
                    "- UX designers focus on the overall experience, structure, and logic.",
                    "- UI designers focus on visuals and interactions, making sure the product looks good and matches the UX plan.",
                    "✅ Users don’t have to think too hard — the product feels natural.",
                    "✅ It looks appealing and works the way they expect.",
                    "✔ Good UI/UX keeps people engaged and satisfied.",
                    "✔ Bad UI/UX frustrates users — they leave or switch to a competitor.",
                    "✔ Better design → better trust, sales, and brand loyalty."

                ],

            }
        }
    };

    const imgRef = useRef(null);

    useGSAP(() => {
        // Register ScrollTrigger plugin
        gsap.registerPlugin(ScrollTrigger);

        // Image animation with ScrollTrigger
        gsap.fromTo(imgRef.current, {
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
                    toggleActions: "play none none reverse"
                }
            }
        )

        // Details sections animation with ScrollTrigger
        gsap.fromTo('.details', {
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
                    trigger: '.details',
                    start: "top 90%",
                    end: "bottom 6%",
                    toggleActions: "play none none reverse"
                }
            }
        )

    }, [])

    return (
        <div>
            <ScrollRestoration />
            <CommonPageWrapper>
                <div className="flex flex-col items-center gap-5">
                    <p className="font-merriweather font-semibold text-theme-primary text-2xl">Blog Page</p>
                    <p className="md:text-5xl font-merriweather font-semibold">{blogDetails.title}</p>
                    <p className="text-gray text-sm xmd:text-lg">{blogDetails.date} - {blogDetails.time}</p>
                </div>
                <img ref={imgRef} src={blogDetails.image} className='w-full h-full object-cover rounded-2xl' alt="blogDetails" />

                <div className="flex flex-col gap-10">
                    <div className="intro details">
                        <p className="font-merriweather font-semibold xmd:text-3xl">{blogDetails.content.intro.heading}</p>

                        <ul className='list-disc list-inside text-gray text-sm xmd:text-lg mt-5'>
                            {
                                blogDetails.content.intro.description?.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))
                            }
                        </ul>
                    </div>

                    <div className="uiDesign details">
                        <p className="font-merriweather font-semibold xmd:text-3xl">{blogDetails.content.uiDesign.heading}</p>

                        <ul className=' list-inside text-gray text-sm xmd:text-lg mt-5'>
                            {
                                blogDetails.content.uiDesign.description?.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))
                            }
                        </ul>
                    </div>

                    <div className="uxDesign details">
                        <p className="font-merriweather font-semibold xmd:text-3xl">{blogDetails.content.uxDesign.heading}</p>

                        <ul className=' list-inside text-gray text-sm xmd:text-lg mt-5'>
                            {
                                blogDetails.content.uxDesign.description?.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))
                            }
                        </ul>
                    </div>

                    <div className="workingTogether details">
                        <p className="font-merriweather font-semibold xmd:text-3xl">{blogDetails.content.workingTogether.heading}</p>

                        <ul className=' list-inside text-gray text-sm xmd:text-lg mt-5'>
                            {
                                blogDetails.content.workingTogether.description?.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))
                            }
                        </ul>
                    </div>
                </div>
            </CommonPageWrapper>
            <LatestBlog />

        </div>
    );
};

export default BlogDetails;