import React from "react";
import { Link } from "react-router-dom";

const CommonButton = ({
  children,
  className = "",
  onClick,
  type = "button",
  path,
}) => {
  const buttonClasses = `text-white bg-theme-primary hover:bg-theme-secondary focus:ring-4 focus:outline-none focus:ring-theme-primary font-medium rounded-full text-sm px-6 py-2 md:py-3.5 text-center cursor-pointer transition-all duration-300 ${className}`;

  // If a `path` is provided, render a link
  if (path) {
    return (
      <Link to={path} className={buttonClasses}>
        {children}
      </Link>
    );
  }

  // Otherwise, render a button
  return (
    <button type={type} onClick={onClick} className={buttonClasses}>
      {children}
    </button>
  );
};

export default CommonButton;
