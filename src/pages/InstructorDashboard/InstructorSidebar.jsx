import {
  Certificate,
  Course,
  Coursee,
  Dashboard,
  Earn,
  Logout,
  Message,
  Profile,
  Quiz,
  Review,
  Settings,
  Wishlist,
  Withdrow,
} from "@/assets/icon";
import { useAuth } from "@/hooks/useAuth";
import React from "react";
import { NavLink } from "react-router-dom";

const InstructorSidebar = ({ onNavigate }) => {
  const { handleLogout } = useAuth();
  return (
    <div className="lg:border rounded-lg bg-white shadow-sm lg:my-4 mt-8">
      {/* Section: Header */}
      <h2 className="text-lg lg:text-xl xl:text-2xl font-semibold p-5 text-theme-primary">
        Main Menu
      </h2>
      <hr className="border border-dashed" />
      <div className="p-5 space-y-5 font-medium text-gray-700">
        <NavLink
          to="/instructor-dashboard"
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
          to="/instructor-dashboard/instructor-profile"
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
          to="/instructor-dashboard/add-course"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Coursee className="w-6 h-6" />
          <span>Add Course</span>
        </NavLink>

        {/* <NavLink
          to="/instructor-dashboard/all-certificates"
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
          <span>Certificates</span>
        </NavLink> */}
        <NavLink
          to="/instructor-dashboard/all-earnings"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Earn className="w-6 h-6" />
          <span>Earning</span>
        </NavLink>
        <NavLink
          to="/instructor-dashboard/my-withdrawal"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
              isActive
                ? "text-theme-secondary"
                : "text-theme-primary hover:text-theme-secondary"
            }`
          }
        >
          <Withdrow className="w-6 h-6" />
          <span>Withdrawals</span>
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
          <Quiz className="w-6 h-6" />
          <span>Message</span>
        </NavLink>
      </div>

      <hr className="border border-dashed mt-4" />

      <h2 className="text-lg lg:text-xl xl:text-2xl font-semibold p-5 text-theme-primary">
        Account Settings
      </h2>
      <div className="p-5 space-y-4 font-medium text-gray-700">
        <NavLink
          to="/instructor-dashboard/settings"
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
          onClick={handleLogout}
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

export default InstructorSidebar;
