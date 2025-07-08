import { Clock } from '@/assets/icon';
import React, { useState } from 'react';
import { IoIosCloudOutline } from 'react-icons/io';
import { IoEye } from 'react-icons/io5';
import { MdOutlineRemoveRedEye } from 'react-icons/md';
import { SiSalesforce } from "react-icons/si";

const ServicePriceCard = () => {

    const tabs = [
        { label: "Starter" },
        { label: "Mid" },
        { label: "Premium" },
    ];

    const [activeTab, setActiveTab] = useState("Starter");

    const tabData = {
        Starter: {
            deliveryTime: "1 day",
            totalSales: "10",
            totalView: "100",
            price: "256",
            offer: [
                "3 landing page design",
                "Prototyping",
                "Responsible",
                "1 day delivery"
            ]
        },
        Mid: {
            deliveryTime: "3 days",
            totalSales: "25",
            totalView: "250",
            price: "512",
            offer: [
                "10 landing page design",
                "Prototyping",
                "Responsible",
                "5 day delivery"
            ]
        },
        Premium: {
            deliveryTime: "7 days",
            totalSales: "50",
            totalView: "500",
            price: "1024",
            offer: [
                "30 landing page design",
                "Prototyping",
                "Responsible",
                "30 day delivery"
            ]
        },
    };


    return (
        <div className='flex flex-col gap-5 border rounded-2xl p-5'>
            {/* tab section created  */}
            <div className="grid grid-cols-3 gap-5">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab.label)}
                        className={` py-1 xlg:px-5 xlg:py-2 rounded text-sm md:text-lg font-medium whitespace-nowrap transition ${activeTab === tab.label
                            ? "bg-theme-secondary text-white"
                            : "text-gray-700 hover:bg-gray-100"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* keypoint section created  */}
            <div className="grid grid-cols-3 gap-2 xmd:gap-5">
                <div className="border rounded-2xl p-5 flex flex-col gap-2 items-center">
                    <Clock />
                    <p className="text-gray text-sm xmd:text-lg">Delivery Time</p>
                    <p className="font-semibold text-lg xmd:text-xl text-theme-primary font-merriweather">
                        {tabData[activeTab].deliveryTime}
                    </p>
                </div>
                <div className="border rounded-2xl p-5 flex flex-col gap-2 items-center">
                    <IoIosCloudOutline className='text-2xl text-gray' />
                    <p className="text-gray text-sm xmd:text-lg">Total sales</p>
                    <p className="font-semibold text-lg xmd:text-xl text-theme-primary font-merriweather">
                        {tabData[activeTab].totalSales}
                    </p>
                </div>
                <div className="border rounded-2xl p-5 flex flex-col gap-2 items-center">
                    <MdOutlineRemoveRedEye className='text-2xl text-gray' />
                    <p className="text-gray text-sm xmd:text-lg">Total View</p>
                    <p className="font-semibold text-lg xmd:text-xl text-theme-primary font-merriweather">
                        {tabData[activeTab].totalView}
                    </p>
                </div>
            </div>

            {/* price section  */}
            <div className="bg-gray-200 rounded-2xl p-5 text-center">
                <p className="text-gray text-lg xmd:text-2xl">Price</p>
                <p className="font-semibold text-4xl xmd:text-5xl text-theme-primary font-merriweather">
                    ${tabData[activeTab].price}
                </p>
            </div>

            {/* offer section  */}

            <div className="border rounded-2xl p-5">
                <p className="text-theme-primary font-semibold text-xl xmd:text-2xl font-merriweather">What Can I do for {activeTab}</p>

                <ul className="list-disc list-inside my-5">
                    {tabData[activeTab].offer.map((item, index) => (
                        <li key={index} className=" text-sm xmd:text-lg">{item}</li>
                    ))}
                </ul>
            </div>

        </div>
    );
};

export default ServicePriceCard;