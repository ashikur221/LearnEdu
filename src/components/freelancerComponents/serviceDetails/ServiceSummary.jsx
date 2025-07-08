import StarRating from '@/common/StartRating';
import { HourlyRate } from '@/lib/IconProvider';
import React from 'react';
import { FaRegHeart } from 'react-icons/fa6';
import { MdOutlineRemoveRedEye } from 'react-icons/md';

const ServiceSummary = ({ serviceData }) => {
    return (

        <div className='bg-gray-100 p-2 rounded-2xl '>
            <div className=' bg-[#edeef0] rounded-2xl p-7 flex flex-col gap-2'>
                <p className=" text-2xl font-bold font-merriweather text-theme-primary">{serviceData.category}</p>
                <div className="flex items-center gap-10 lg:gap-20 flex-wrap">
                    <p className="flex items-center gap-2">
                        <span className="text-xl text-gray-500">{serviceData.rating}</span>
                        <StarRating rating={serviceData.rating} />
                    </p>
                    <p className="flex items-center gap-2 text-gray-500">
                        <HourlyRate /> Total Service:{serviceData.serviceCount}
                    </p>
                    <p className="flex items-center gap-2 text-gray-500">
                        <MdOutlineRemoveRedEye className='text-2xl' /> Total View:{serviceData.viewCount}
                    </p>

                    <p className="flex items-center gap-2 text-gray-500">
                        <FaRegHeart className='text-2xl' /> Total love:{serviceData.loveCount}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ServiceSummary;