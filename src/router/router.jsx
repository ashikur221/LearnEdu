import Dashboard from "@/components/admin/Dashboard";
import AdminLayout from "@/layout/AdminLayout";
import Layout from "@/layout/Layout";
import AboutUs from "@/pages/about-us/AboutUs";
import ForgetPassword from "@/pages/authPages/ForgetPassword";
import ResetPassword from "@/pages/authPages/ResetPassword";
import ResetSuccess from "@/pages/authPages/ResetSuccess";
import Signin from "@/pages/authPages/Signin";
import Signup from "@/pages/authPages/Signup";
import VerifyOTP from "@/pages/authPages/VerifyOTP";
import Course from "@/pages/Course";
import Home from "@/pages/home/Home";
import FreelancerProfile from "@/pages/service/FreelancerProfile";
import Service from "@/pages/service/Service";
import ServiceDetails from "@/pages/service/ServiceDetails";
import AllBlogs from "@/pages/student/blogpage/AllBlogs";
import BlogDetails from "@/pages/student/blogpage/BlogDetails";
import ContactPage from "@/pages/student/contactPage/ContactPage";
import CourseDetailsPage from "@/pages/student/course/CourseDetailsPage";

import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  // student routes
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about-us",
        element: <AboutUs />,
      },
      {
        path: "/course",
        element: <Course />,
      },
      {
        path: "/course-details",
        element: <CourseDetailsPage />,
      },
      {
        path: "/service",
        element: <Service />,
      },
      {
        path: "/service-details",
        element: <ServiceDetails />,
      },
      {
        path: "/freelancer-profile",
        element: <FreelancerProfile />,
      },
      {
        path: "/blogs",
        element: <AllBlogs />,
      },
      {
        path: "/blog-details",
        element: <BlogDetails />,
      },
      {
        path: "/contact-us",
        element: <ContactPage />,
      },
    ],
  },
  // Admin routes
  {
    path: "/dashboard",
    element: <AdminLayout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />, // ✅ Fixed typo
      },
    ],
  },

  // auth routes
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/signin",
    element: <Signin />,
  },
  {
    path: "/forget-password",
    element: <ForgetPassword />,
  },
  {
    path: "/verify-otp",
    element: <VerifyOTP />,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },
  {
    path: "/reset-success",
    element: <ResetSuccess />,
  },
]);

export default router;
