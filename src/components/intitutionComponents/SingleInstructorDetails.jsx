import { Exprience } from "@/assets/icon";
import Title from "@/common/Title";
import { ImageProvider } from "@/lib/ImageProvider";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger, useGSAP);

const SingleInstructorDetails = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const infoHeaderRef = useRef(null);
  const profileCardRef = useRef(null);
  const educationRef = useRef(null);
  const experienceRef = useRef(null);

  useGSAP(() => {
    // Animation for title
    gsap.from(titleRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Animation for description
    gsap.from(descRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      delay: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: descRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Animation for info header
    gsap.from(infoHeaderRef.current, {
      scaleX: 0,
      opacity: 0,
      duration: 0.6,
      delay: 0.4,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: infoHeaderRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Animation for profile card
    gsap.from(profileCardRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.6,
      delay: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: profileCardRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Animation for education section
    gsap.from(educationRef.current, {
      x: -50,
      opacity: 0,
      duration: 0.6,
      delay: 0.4,
      ease: "power3.out",
      scrollTrigger: {
        trigger: educationRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Animation for experience section
    gsap.from(experienceRef.current, {
      x: 50,
      opacity: 0,
      duration: 0.6,
      delay: 0.4,
      ease: "power3.out",
      scrollTrigger: {
        trigger: experienceRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Animation for education/experience items (staggered)
    gsap.from(".education-item, .experience-item", {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      delay: 0.4,
      ease: "back.out(1.2)",
      scrollTrigger: {
        trigger: ".education-item",
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });
  }, []);

  return (
    <div ref={containerRef} className="section-padding-x py-6 lg:py-16">
      <Title ref={titleRef} level="title48" className="text-theme-primary">
        Instructor Details
      </Title>
      <p ref={descRef} className="text-gray mt-4 w-full lg:w-1/2">
        Our platform offers a wide range of courses across various fields,
        including technology, business, healthcare, arts, and more. Each course
        is crafted by experienced educators and industry experts to ensure
        high-quality, practical learning for every student.
      </p>

      <div
        ref={infoHeaderRef}
        className="mt-6 px-4 py-3 bg-theme-primary text-white rounded-md"
      >
        <p>Basic Information</p>
      </div>

      <div
        ref={profileCardRef}
        className="w-full flex flex-col lg:flex-row gap-6 mt-6 border border-[#e8e4e4] p-5 rounded-lg"
      >
        <div className="w-full lg:w-[35%] overflow-hidden rounded-lg">
          <img
            className="w-full h-full p-4 md:p-16 lg:p-0 hover:scale-105 transition duration-500 ease-in-out rounded-lg"
            src={ImageProvider.instruc}
            alt="image"
          />
        </div>
        <div className="w-full lg:w-[65%] p-5 space-y-6">
          <div className="flex flex-col md:flex-row md:items-start md:gap-x-10 gap-y-6">
            <div className="w-full md:w-[20%]">
              <h2 className="text-lg md:text-xl">First Name</h2>
              <p className="text-gray mt-1">Kabir Nishat</p>
            </div>
            <div className="w-full md:w-[20%]">
              <h2 className="text-lg md:text-xl">Last Name</h2>
              <p className="text-gray mt-1">Kabir Nishat</p>
            </div>
            <div className="w-full md:w-[20%]">
              <h2 className="text-lg md:text-xl">Email</h2>
              <p className="text-gray mt-1">office@omnedu.com</p>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row md:items-start md:gap-x-10 gap-y-6">
            <div className="w-full md:w-[20%]">
              <h2 className="text-lg md:text-xl">User Name</h2>
              <p className="text-gray mt-1">kabirsuca</p>
            </div>
            <div className="w-full md:w-[20%]">
              <h2 className="text-lg md:text-xl">Phone Number</h2>
              <p className="text-gray mt-1">(303) 555-5551</p>
            </div>
            <div className="w-full md:w-[20%]">
              <h2 className="text-lg md:text-xl">Age</h2>
              <p className="text-gray mt-1">24</p>
            </div>
          </div>

          {/* Row 3 */}
          <div className="flex flex-col md:flex-row md:justify-start md:gap-10 gap-4">
            <div className="w-full md:w-[20%]">
              <h2 className="text-lg md:text-xl">Gender</h2>
              <p className="text-gray mt-1">Male</p>
            </div>
            <div className="w-full md:w-[20%]">
              <h2 className="text-lg md:text-xl">Registration Date</h2>
              <p className="text-gray mt-1">12/12/2025</p>
            </div>
            <div className="w-full md:w-[20%]">
              <h2 className="text-lg md:text-xl">Total Student</h2>
              <p className="text-gray mt-1">205</p>
            </div>
          </div>

          {/* Bio */}
          <div>
            <h2 className="text-lg md:text-xl py-2">Bio</h2>
            <p className="text-gray mt-1 w-full">
              I'm a Computer Science student with a strong interest in UI/UX
              design and web development. I enjoy turning ideas into
              user-friendly designs and functional apps using tools like Figma,
              React.js, Laravel, and MySQL. I'm passionate about learning,
              teamwork, and building real-world solutions through hands-on
              experience.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full flex flex-col md:flex-row gap-6 mt-6">
        <div
          ref={educationRef}
          className="w-full md:w-1/2 space-y-3 border border-[#e8e4e4] p-5 rounded-lg"
        >
          <h2 className="text-lg md:text-xl lg:text-3xl font-semibold py-2 mb-2 text-theme-primary">
            Education
          </h2>
          <div className="education-item flex items-center gap-4">
            <p className="bg-theme-primary text-white w-8 h-8 flex items-center justify-center rounded-full p-2">
              1
            </p>
            <div>
              <h3 className="text-lg md:text-xl text-theme-primary mb-1">
                BSC Engineer of Computer science
              </h3>
              <p>Dhaka University</p>
            </div>
          </div>
          <div className="education-item flex items-center gap-4">
            <p className="bg-theme-primary text-white w-8 h-8 flex items-center justify-center rounded-full p-2">
              2
            </p>
            <div>
              <h3 className="text-lg md:text-xl text-theme-primary mb-1">
                BSC Engineer of Computer science
              </h3>
              <p>Dhaka University</p>
            </div>
          </div>
          <div className="education-item flex items-center gap-4">
            <p className="bg-theme-primary text-white w-8 h-8 flex items-center justify-center rounded-full p-2">
              3
            </p>
            <div>
              <h3 className="text-lg md:text-xl text-theme-primary mb-1">
                BSC Engineer of Computer science
              </h3>
              <p>Dhaka University</p>
            </div>
          </div>
          <div className="education-item flex items-center gap-4">
            <p className="bg-theme-primary text-white w-8 h-8 flex items-center justify-center rounded-full p-2">
              4
            </p>
            <div>
              <h3 className="text-lg md:text-xl text-theme-primary mb-1">
                BSC Engineer of Computer science
              </h3>
              <p>Dhaka University</p>
            </div>
          </div>
        </div>

        <div
          ref={experienceRef}
          className="w-full md:w-1/2 space-y-3 border border-[#e8e4e4] p-5 rounded-lg"
        >
          <h2 className="text-lg md:text-xl lg:text-3xl font-semibold py-2 mb-2 text-theme-primary">
            Experience
          </h2>
          <div className="experience-item flex items-center gap-4">
            <div className="bg-theme-primary text-white w-8 h-8 flex items-center justify-center rounded-full p-2">
              <Exprience />
            </div>
            <div>
              <h3 className="text-lg md:text-xl text-theme-primary mb-1">
                3 years of experience In UI/UX Design
              </h3>
              <p>Dhaka University</p>
            </div>
          </div>
          <div className="experience-item flex items-center gap-4">
            <div className="bg-theme-primary text-white w-8 h-8 flex items-center justify-center rounded-full p-2">
              <Exprience />
            </div>
            <div>
              <h3 className="text-lg md:text-xl text-theme-primary mb-1">
                3 years of experience In UI/UX Design
              </h3>
              <p>Dhaka University</p>
            </div>
          </div>
          <div className="experience-item flex items-center gap-4">
            <div className="bg-theme-primary text-white w-8 h-8 flex items-center justify-center rounded-full p-2">
              <Exprience />
            </div>
            <div>
              <h3 className="text-lg md:text-xl text-theme-primary mb-1">
                BSC Engineer of Computer science
              </h3>
              <p>Dhaka University</p>
            </div>
          </div>
          <div className="experience-item flex items-center gap-4">
            <div className="bg-theme-primary text-white w-8 h-8 flex items-center justify-center rounded-full p-2">
              <Exprience />
            </div>
            <div>
              <h3 className="text-lg md:text-xl text-theme-primary mb-1">
                BSC Engineer of Computer science
              </h3>
              <p>Dhaka University</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleInstructorDetails;
