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
import { useAuth } from "@/hooks/useAuth";
import { BookOpen, Brain } from "lucide-react";
import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const SideBar = ({ onNavigate }) => {
  const [open, setOpen] = useState(false);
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
        <div className="w-full">
          {/* Parent Item */}
          <div
            className="flex items-center justify-between cursor-pointer rounded-md hover:text-theme-secondary transition pr-2"
            onClick={() => setOpen(!open)}
          >
            <div className="flex items-center gap-4">
              <BookOpen className="w-5 h-5" />
              <span className="font-medium">Exam Preparation</span>
            </div>
            <FaChevronDown
              className={`w-4 h-4 text-gray-700 transition-transform duration-300 ${
                open ? "rotate-180 text-theme-primary" : ""
              }`}
            />
          </div>

          {/* Sub Links */}
          <div
            className={`overflow-hidden transform transition-all duration-400 ease-in-out ${
              open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="flex flex-col pl-10 pr-4 py-2 gap-2">
              <NavLink
                to="/student-dashboard/ai-preparation"
                className={({ isActive }) =>
                  `flex items-center gap-2 transition ${
                    isActive
                      ? "text-theme-secondary font-medium"
                      : "text-gray-600 hover:text-theme-secondary"
                  }`
                }
              >
                <Brain className="w-4 h-4" />
                <span>AI Preparation</span>
              </NavLink>

              <NavLink
                to="/student-dashboard/flash-card"
                className={({ isActive }) =>
                  `flex items-center gap-2 transition ${
                    isActive
                      ? "text-theme-secondary font-medium"
                      : "text-gray-600 hover:text-theme-secondary"
                  }`
                }
              >
                <BookOpen className="w-4 h-4" />
                <span>Flash Card</span>
              </NavLink>
            </div>
          </div>
        </div>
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

export default SideBar;
