import {
  Certificate,
  Course,
  Dashboard,
  Logout,
  Message,
  Profile,
  Quiz,
  Settings,
  Wishlist,
} from "@/assets/icon";
import React from "react";
import { NavLink } from "react-router-dom";

const SideBar = ({ onNavigate }) => {
  return (
    <div className="lg:border rounded-lg bg-white shadow-sm lg:my-4 mt-8">
      {/* Section: Header */}
      <h2 className="text-lg lg:text-xl xl:text-2xl font-semibold p-5 text-theme-primary">
        Main Menu
      </h2>
      <hr className="border border-dashed" />
      <div className="p-5 space-y-5 font-medium text-gray-700">
        <NavLink
          to="/student-dashboard"
          end
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Dashboard className="w-6 h-6" />
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/student-dashboard/profile"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Profile className="w-6 h-6" />
          <span>Profile</span>
        </NavLink>
        <NavLink
          to="/student-dashboard/enrolled-courses"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Course className="w-6 h-6" />
          <span>Enrolled Courses</span>
        </NavLink>
        <NavLink
          to="/student-dashboard/my-services"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Quiz className="w-6 h-6" />
          <span>My Services</span>
        </NavLink>
        <NavLink
          to="/student-dashboard/certificates"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Certificate className="w-6 h-6" />
          <span>My Certificates</span>
        </NavLink>
        <NavLink
          to="/student-dashboard/wishlist"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Wishlist className="w-6 h-6" />
          <span>Wishlist</span>
        </NavLink>
        <NavLink
          to="/student-dashboard/messages"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Message className="w-6 h-6" />
          <span>Messages</span>
        </NavLink>
      </div>

      <hr className="border border-dashed mt-4" />

      <h2 className="text-lg lg:text-xl xl:text-2xl font-semibold p-5 text-theme-primary">
        Account Settings
      </h2>
      <div className="p-5 space-y-4 font-medium text-gray-700">
        <NavLink
          to="/student-dashboard/settings"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Settings className="w-6 h-6" />
          <span>Settings</span>
        </NavLink>
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Logout className="w-6 h-6" />
          <span>Logout</span>
        </NavLink>
      </div>
    </div>
  );
};

export default SideBar;
