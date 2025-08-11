import { ImageProvider2 } from "@/lib/ImageProvider2";
import React, { useState } from "react";
import { Link } from "react-router-dom";
const orders = [
  { id: 1, title: "UX/UI Design", price: "$300", status: "Pending (02)" },
  { id: 2, title: "Web Development", price: "$300", status: "Delivered (06)" },
  { id: 3, title: "App Development", price: "$300", status: "Pending (04)" },
  { id: 4, title: "Video Editing", price: "$300", status: "Cancel (02)" },
];

const tabs = ["All (04)", "Pending (02)", "Delivered (06)", "Cancel (02)"];

const MyServices = () => {
  const [activeTab, setActiveTab] = useState("All (04)");

  const filteredOrders =
    activeTab === "All (04)"
      ? orders
      : orders.filter((order) => order.status === activeTab);
  return (
    <div className="p-5">
      {/* Tabs */}
      <div className="grid lg:grid-cols-4 grid-cols-2 gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 md:px-10 py-3 md:py-5 rounded-lg text-lg transition cursor-pointer ${
              activeTab === tab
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
          <Link
            to={"/service-details"}
            key={order.id}
            className="flex flex-col md:flex-row gap-4 md:items-center justify-between p-4 border rounded-lg shadow-sm"
          >
            <div className="flex items-center gap-4">
              <img
                src={ImageProvider2.ServiceCardImg}
                alt="Design"
                className="w-32 h-24 rounded-2xl"
              />
              <div className="">
                <h4 className="font-semibold text-lg font-merriweather">
                  {order.title}
                </h4>
                <p className="text-yellow-500 font-bold font-merriweather">
                  {order.price}
                </p>
                <p className="text-sm text-gray-500 font-merriweather">
                  Status: {order.status}
                </p>
              </div>
            </div>
            {order.status === "Delivered" ? (
              <button className="bg-gray-300 text-gray-700 px-4 py-2 rounded-full cursor-not-allowed">
                Delivered
              </button>
            ) : (
              <button className="bg-yellow-500 text-white px-4 py-2 rounded-full hover:bg-yellow-600 transition cursor-pointer">
                Deliver
              </button>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MyServices;
