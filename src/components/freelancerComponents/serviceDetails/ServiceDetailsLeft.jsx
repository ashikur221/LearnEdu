import React from 'react';

const ServiceDetailsLeft = ({ serviceData }) => {
    return (
        <div className='flex flex-col gap-5 my-10 xmd:my-20'>
            <p className="text-xl xmd:text-3xl font-bold font-merriweather">{serviceData.title}</p>
            <div className="border rounded-2xl p-5 flex flex-col gap-4">
                <p className=" xmd:text-2xl font-bold font-merriweather">About Gig</p>
                <p className="text-sm xmd:text-lg text-gray-500">{serviceData.aboutGig}</p>
            </div>
            <div className="border rounded-2xl p-5 flex flex-col gap-4">
                <p className=" xmd:text-2xl font-bold font-merriweather">Why work With Me</p>
                <p className="text-sm xmd:text-lg text-gray-500">{serviceData.whyWithMe}</p>

                <p className=" xmd:text-xl  ">Flexibility and Customization</p>
                <p className="text-sm xmd:text-lg text-gray-500">{serviceData.flexibility}</p>

                <p className=" xmd:text-xl  ">Expertise and Specialization</p>
                <p className="text-sm xmd:text-lg text-gray-500">{serviceData.expertise}</p>
            </div>
        </div>
    );
};

export default ServiceDetailsLeft;