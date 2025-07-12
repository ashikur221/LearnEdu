    import { ImageProvider2 } from '@/lib/ImageProvider2';
    import React, { useState } from 'react';
    const orders = [
        { id: 1, title: "UX/UI Design", price: "$300", status: "Pending" },
        { id: 2, title: "UX/UI Design", price: "$300", status: "Delivered" },
        { id: 3, title: "UX/UI Design", price: "$300", status: "Pending" },
        { id: 4, title: "UX/UI Design", price: "$300", status: "Cancel" },
    ];

    const tabs = ["All", "Pending", "Delivered", "Cancel"];
    const ServiceTabOrders = () => {

        const [activeTab, setActiveTab] = useState("All");

        const filteredOrders =
            activeTab === "All"
                ? orders
                : orders.filter((order) => order.status === activeTab);

        return (
            <div className=" p-4">
                {/* Tabs */}
                <div className="grid lg:grid-cols-4 grid-cols-2 gap-2 mb-6">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-10 py-5 rounded-lg text-lg transition cursor-pointer ${activeTab === tab
                                ? "bg-yellow-500 text-white"
                                : "bg-gray-100 text-gray-700"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Orders List */}
                <div className="space-y-4">
                    {filteredOrders.map((order) => (
                        <div
                            key={order.id}
                            className="flex items-center justify-between p-4 border rounded-lg shadow-sm"
                        >
                            <div className="flex items-center gap-4">
                                <img
                                    src={ImageProvider2.ServiceCardImg}
                                    alt="Design"
                                    className="w-32 h-24 rounded-2xl"
                                />
                                <div className=''>
                                    <h4 className="font-semibold text-lg font-merriweather">{order.title}</h4>
                                    <p className="text-yellow-500 font-bold font-merriweather">{order.price}</p>
                                    <p className="text-sm text-gray-500 font-merriweather">Status: {order.status}</p>
                                </div>
                            </div>
                            {order.status === "Delivered" ? (
                                <button className="bg-gray-300 text-gray-700 px-4 py-2 rounded-full cursor-not-allowed">
                                    Delivered
                                </button>
                            ) : (
                                <button className="bg-yellow-500 text-white px-4 py-2 rounded-full hover:bg-yellow-600 transition">
                                    Deliver
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    export default ServiceTabOrders;