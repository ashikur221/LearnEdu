import { DoubleMan, Student, Video } from "@/assets/icon";
import { ImageProvider } from "@/lib/ImageProvider";
import React from "react";

const FreelancerNavbar = () => {
    return (
        <div
            className="bg-theme-secondary my-8 py-12 px-4 rounded-lg bg-no-repeat bg-cover bg-center"
            style={{
                backgroundImage: `url(${ImageProvider.commonnavbar})`,
            }}
        >
            <div className="flex gap-6">
                <img src={ImageProvider.student} alt="image" />
                <div className="mt-4">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-semibold">Kabir Nishat</h2>
                        <Student />
                    </div>
                    <p>Freelancer</p>
                    
                </div>
            </div>
        </div>
    );
};

export default FreelancerNavbar;