import React from "react";

const CommonButton = ({
  children,
  className = "",
  onClick,
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`text-white bg-theme-primary hover:bg-theme-secondary focus:ring-4 focus:outline-none focus:ring-theme-primary font-medium rounded-full text-sm px-6 py-2 md:py-3.5 text-center cursor-pointer transition-all duration-300 ${className}`}
    >
      {children}
    </button>
  );
};

export default CommonButton;
