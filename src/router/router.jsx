import Dashboard from "@/components/admin/Dashboard";
import AdminLayout from "@/layout/AdminLayout";
import Layout from "@/layout/Layout";
import ForgetPassword from "@/pages/authPages/ForgetPassword";
import ResetPassword from "@/pages/authPages/ResetPassword";
import ResetSuccess from "@/pages/authPages/ResetSuccess";
import Signin from "@/pages/authPages/Signin";
import Signup from "@/pages/authPages/Signup";
import VerifyOTP from "@/pages/authPages/VerifyOTP";
import Home from "@/pages/home/Home";


import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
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
    element: <Signin />
  },
  {
    path: "/forget-password",
    element: <ForgetPassword />
  },
  {
    path: "/verify-otp",
    element: <VerifyOTP />
  },
  {
    path: "/reset-password",
    element: <ResetPassword />
  },
  {
    path: "/reset-success",
    element: <ResetSuccess />
  }


]);

export default router;
