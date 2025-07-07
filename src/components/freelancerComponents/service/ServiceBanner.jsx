import banner from "@/assets/secondImages/serviceBanner.png";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { gsap } from "gsap";

const ServiceBanner = () => {
    const textRef = useRef(null);

    useGSAP(() => {
        // Fade in animation for the text
        gsap.fromTo(
            textRef.current,
            {
                opacity: 0,
                y: 150,
                scale: 0.8
            },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1.2,
                ease: "power3.out",
                delay: 0.3
            }
        );
    }, []);
    return (
        <section className="relative w-full section-padding-x h-[350px] md:h-[700px] overflow-hidden">
            {/* Video Background */}

            <img
                src={banner}
                alt="Banner"
                className="absolute top-0 left-0 w-full h-full object-cover"
            />

            {/* Optional Dark Overlay */}
            <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

            {/* Overlay Content */}
            <div className="relative z-20 flex flex-col justify-center h-full  text-white px-4">
                <div ref={textRef} className="max-w-[1150px]   w-full flex flex-col gap-4">

                    <p  className="text-white text-3xl lg:text-5xl font-bold font-merriweather">
                        We Are Always Committed to Serving You
                    </p>
                    <p className="text-gray text-lg ">
                        Your satisfaction is our top priority. That’s why we go above and beyond to deliver the products you need — with care, quality, and support every step of the way.
                    </p>

                   


                </div>
            </div>
        </section>
    );
};

export default ServiceBanner;