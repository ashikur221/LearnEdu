import { Star } from '@/assets/icon';
import { ImageProvider } from '@/lib/ImageProvider';
import { ImageProvider2 } from '@/lib/ImageProvider2';
import React from 'react';
import { VscVerifiedFilled } from "react-icons/vsc";
import { Link } from 'react-router-dom';

const profileData = {
    name: "John Doe",
    rating: 5.0,
    country: "Bangladesh",
    memberSince: "25/06/2025",
    speaks: "Bangla,English,Urdu",
    lastDelivery: "11/11/2025",
    about: `Hi there! I’m Adrian — a dedicated UI/UX designer and front-end developer with hands-on experience creating engaging digital experiences.`,
    online: true,
    image: ImageProvider.instructor, // or whatever image you want
};

const ServiceProfileCard = ({ isFreelancerProfile = false }) => {
    return (
        <div className='flex flex-col gap-5 border rounded-2xl p-5'>
            <div className="flex items-center gap-2">
                <img src={profileData.image} alt="profile" className='w-20 h-20 rounded-full' />
                <div className="">
                    <p className=" font-semibold text-sm xmd:text-xl font-merriweather">{profileData.name}</p>
                    <p className="text-sm text-gray flex items-center gap-2"><Star /> {profileData.rating} star</p>
                </div>
                <div className="flex items-center gap-2">
                    <VscVerifiedFilled className='text-theme-secondary text-2xl' />
                    {profileData.online && (
                        <p className="text-sm text-green-500 border border-green-500 rounded-[6px] py-1 px-4">Online</p>
                    )}
                </div>
            </div>

            {/* description section  */}
            <div className="flex flex-col gap-3">
                <div className="flex justify-between border-b border-gray-300 pb-3">
                    <p className="text-gray text-sm xmd:text-lg">From</p>
                    <p className=" text-sm xmd:text-lg">{profileData.country}</p>
                </div>
                <div className="flex justify-between border-b border-gray-300 pb-3">
                    <p className="text-gray text-sm xmd:text-lg">Member Since</p>
                    <p className=" text-sm xmd:text-lg">{profileData.memberSince}</p>
                </div>
                <div className="flex justify-between border-b border-gray-300 pb-3">
                    <p className="text-gray text-sm xmd:text-lg">Speaks</p>
                    <p className=" text-sm xmd:text-lg">{profileData.speaks}</p>
                </div>
                <div className="flex justify-between border-b border-gray-300 pb-3">
                    <p className="text-gray text-sm xmd:text-lg">Last project delivery</p>
                    <p className=" text-sm xmd:text-lg">{profileData.lastDelivery}</p>
                </div>
            </div>

            <div className="bg-gray-light rounded-2xl p-5 flex flex-col gap-3">
                <p className=" text-lg xmd:text-xl font-merriweather">About Me</p>
                <p className="text-gray text-sm xmd:text-lg">{profileData.about}</p>

                <button className="text-theme-secondary underline font-bold w-fit">Read More</button>
            </div>
            {
                !isFreelancerProfile && (
                    <Link to={"/freelancer-profile"}>
                        <button className="bg-theme-secondary text-white px-5 py-2 cursor-pointer hover:bg-theme-secondary/80 rounded-full ">View Profile</button>
                    </Link>
                )
            }

        </div>
    );
};

export default ServiceProfileCard;