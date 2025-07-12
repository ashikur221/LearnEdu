import React from "react";
import BuyerMessage from "./BuyerMessage";

const BuyerMessages = () => {
  return (
    <div className="flex gap-4 w-full p-5">
      {/* Sidebar (static) */}
      <div className="hidden md:block w-full max-w-sm p-4 overflow-y-auto border rounded-lg">
        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Search contacts..."
            className="w-full px-10 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-theme-primary dark:bg-slate-800 dark:border-slate-700 dark:text-white"
          />
          <span className="absolute left-3 top-2.5 text-gray-400 dark:text-slate-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103 10.5a7.5 7.5 0 0013.15 6.15z"
              />
            </svg>
          </span>
        </div>

        {/* Dummy chat list */}
        <div className="space-y-4">
          {["Kabir", "Junaid", "Mahi", "Arif", "Junaid", "Mahi"].map(
            (name, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                <img
                  src={`https://i.pravatar.cc/40?img=${idx + 2}`}
                  alt={name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-sm font-medium text-slate-800 dark:text-white">
                    {name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Last message...
                  </p>
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 overflow-hidden">
        <BuyerMessage />
      </div>
    </div>
  );
};

export default BuyerMessages;
