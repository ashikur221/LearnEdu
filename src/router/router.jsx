import BuyerEditProfile from "@/components/buyerComponents/BuyerEditProfile";
import BuyerMainDashboard from "@/components/buyerComponents/BuyerMainDashboard";
import BuyerMessages from "@/components/buyerComponents/BuyerMessages";
import BuyerProfile from "@/components/buyerComponents/BuyerProfile";
import ChatLayout from "@/components/freelancerDashboard/ChatLayout";
import CreateService from "@/components/freelancerDashboard/CreateService";
import FreelancerMainDashboard from "@/components/freelancerDashboard/FreelancerMainDashboard";
import FreelancerMessage from "@/components/freelancerDashboard/FreelancerMessage";
import FreelancerProfile from "@/components/freelancerDashboard/FreelancerProfile";
import FreelancerProfileEdit from "@/components/freelancerDashboard/FreelancerProfileEdit";
import InstitutionAddCourse from "@/components/institutionDashboardComponents/InstitutionAddCourse";
import InstitutionAddCourse1 from "@/components/institutionDashboardComponents/InstitutionAddCourse1";
import InstitutionAllTeacher from "@/components/institutionDashboardComponents/InstitutionAllTeacher";
import InstitutionMainDashboard from "@/components/institutionDashboardComponents/InstitutionMainDashboard";
import AddCourse from "@/components/InstructorDasboardComponent/AddCourse";
import AddCourse2 from "@/components/InstructorDasboardComponent/AddCourse2";
import AllCertificates from "@/components/institutionDashboardComponents/AllCertificates";
import AllEarning from "@/components/InstructorDasboardComponent/AllEarning";
import CreateQuiz from "@/components/InstructorDasboardComponent/CreateQuiz";
import CreateQuizList from "@/components/InstructorDasboardComponent/CreateQuizList";
import EditProfile from "@/components/InstructorDasboardComponent/EditProfile";
import InstructorDasboard from "@/components/InstructorDasboardComponent/InstructorDasboard";
import InstructorProfile from "@/components/InstructorDasboardComponent/InstructorProfile";
import SendEmail from "@/components/InstructorDasboardComponent/SendEmail";
import Withdrawls from "@/components/InstructorDasboardComponent/Withdrawls";
import EnrolledCoures from "@/components/studentDashboardComponent/EnrolledCoures";
import Messages from "@/components/studentDashboardComponent/Messages";
import MyCertificates from "@/components/studentDashboardComponent/MyCertificates";
import MyQuizList from "@/components/studentDashboardComponent/MyQuizList";
import QuizAttemps from "@/components/studentDashboardComponent/QuizAttemps";
import Settinges from "@/components/studentDashboardComponent/Settinges";
import StudentDashboard from "@/components/studentDashboardComponent/StudentDashboard";
import StudentProfile from "@/components/studentDashboardComponent/StudentProfile";
import WishList from "@/components/studentDashboardComponent/WishList";
import BuyerLayout from "@/layout/BuyerLayout";
import FreelancerLayout from "@/layout/FreelancerLayout";
import InstitutionLayout from "@/layout/InstitutionLayout";
import InstructorLayout from "@/layout/InstructorLayout";
import Layout from "@/layout/Layout";
import StudentLayout from "@/layout/StudentLayout";
import AboutUs from "@/pages/about-us/AboutUs";
import ForgetPassword from "@/pages/authPages/ForgetPassword";
import ResetPassword from "@/pages/authPages/ResetPassword";
import ResetSuccess from "@/pages/authPages/ResetSuccess";
import Signin from "@/pages/authPages/Signin";
import Signup from "@/pages/authPages/Signup";
import VerifyOTP from "@/pages/authPages/VerifyOTP";
import Course from "@/pages/course/Course";
import FreelancerServiceList from "@/pages/freelancerDashboard/FreelancerServiceList";
import Home from "@/pages/home/Home";
import Institution from "@/pages/institution/Institution";
import InstitutionDetails from "@/pages/institution/InstitutionDetails";
import InstructorDetails from "@/pages/institution/InstructorDetails";
import Service from "@/pages/service/Service";
import ServiceDetails from "@/pages/service/ServiceDetails";
import AllBlogs from "@/pages/student/blogpage/AllBlogs";
import BlogDetails from "@/pages/student/blogpage/BlogDetails";
import ContactPage from "@/pages/student/contactPage/ContactPage";
import CourseDetailsPage from "@/pages/student/course/CourseDetailsPage";

import { createBrowserRouter } from "react-router-dom";
import InstitutionEarning from "@/components/institutionDashboardComponents/InstitutionEarning";
import InstitutionWithDrawls from "@/components/institutionDashboardComponents/InstitutionWithDrawls";
import InstitutionEditProfile from "@/components/institutionDashboardComponents/InstitutionEditProfile";
import AddTeacher from "@/components/institutionDashboardComponents/AddTeacher";
import OpenCourseDetails from "@/pages/StudentDashboard/openCourseDetails/OpenCourseDetails";
import SelectYourRole from "@/pages/authPages/SelectYourRole";
import Instructor from "@/pages/Instructor/Instructor";
import FreelancerProfile1 from "@/pages/service/FreelancerProfile1";
import MyServices from "@/components/studentDashboardComponent/MyServices";
import AllQuiz from "@/pages/StudentDashboard/openCourseDetails/AllQuiz";
import QuizResult from "@/pages/StudentDashboard/openCourseDetails/QuizResult";
import ModuleDetails from "@/components/institutionDashboardComponents/ModuleDetails";
import VerifyCertificate from "@/pages/verify-certificate/VerifyCertificate";
import AiPreparation from "@/components/studentDashboardComponent/AiPreparation";
import FlashCard from "@/components/studentDashboardComponent/FlashCard";
import SetupFlashcardTimer from "@/components/studentDashboardComponent/SetupFlashcardTimer";
import FlashCardExam from "@/components/studentDashboardComponent/FlashCardExam";
import FlashCardExamResult from "@/components/studentDashboardComponent/FlashCardExamResult";
import ResetOtp from "@/pages/authPages/ResetOtp";
import AddCourseModule from "@/components/InstructorDasboardComponent/AddCourseModule";
import UpdateCourse from "@/components/InstructorDasboardComponent/UpdateCourse";

const router = createBrowserRouter([
  // home routes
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
        path: "/course-details/:id",
        element: <CourseDetailsPage />,
      },
      {
        path: "/service",
        element: <Service />,
      },
      {
        path: "/freelancer-profile1",
        element: <FreelancerProfile1 />,
      },
      {
        path: "/service-details",
        element: <ServiceDetails />,
      },
      {
        path: "/institution",
        element: <Institution />,
      },
      {
        path: "/institution-details",
        element: <InstitutionDetails />,
      },
      {
        path: "/instructor-details",
        element: <InstructorDetails />,
      },
      {
        path: "/institution",
        element: <Institution />,
      },
      {
        path: "/instructor",
        element: <Instructor />,
      },
      {
        path: "/blogs",
        element: <AllBlogs />,
      },
      {
        path: "/blog-details/:id",
        element: <BlogDetails />,
      },
      {
        path: "/contact-us",
        element: <ContactPage />,
      },
      {
        path: "/certificate-verification",
        element: <VerifyCertificate />,
      },
    ],
  },
  // Student routes
  {
    path: "/student-dashboard",
    element: <StudentLayout />,
    children: [
      {
        index: true,
        element: <StudentDashboard />,
      },
      {
        path: "profile",
        element: <StudentProfile />,
      },
      {
        path: "enrolled-courses",
        element: <EnrolledCoures />,
      },
      {
        path: "open-course-details/:id",
        element: <OpenCourseDetails />,
      },
      {
        path: "all-quiz/:id",
        element: <AllQuiz />,
      },
      {
        path: "quiz-result/:id",
        element: <QuizResult />,
      },
      {
        path: "certificates",
        element: <MyCertificates />,
      },
      {
        path: "wishlist",
        element: <WishList />,
      },
      {
        path: "my-services",
        element: <MyServices />,
      },
      {
        path: "ai-preparation",
        element: <AiPreparation />,
      },
      {
        path: "flash-card",
        children: [
          {
            index: true,
            element: <FlashCard />,
          },
          {
            path: "setup-flashcard-timer/:id",
            element: <SetupFlashcardTimer />,
          },
          {
            path: "flash-card-exam",
            element: <FlashCardExam />,
          },
          {
            path: "flash-card-exam-result",
            element: <FlashCardExamResult />,
          },
        ],
      },
      {
        path: "messages",
        element: <ChatLayout />,
      },
      {
        path: "settings",
        element: <Settinges />,
      },
    ],
  },

  // Instructor routes
  {
    path: "/instructor-dashboard",
    element: <InstructorLayout />,
    children: [
      {
        index: true,
        element: <InstructorDasboard />,
      },
      {
        path: "instructor-profile",
        element: <InstructorProfile />,
      },
      {
        path: "update-course/:id",
        element: <UpdateCourse />
      },
      {
        path: "add-course",
        children: [
          {
            index: true,
            element: <AddCourse />,
          },
          {
            path: "add-chapter/:id",
            element: <AddCourseModule />,
          },
        ],
      },

      {
        path: "create-quiz",
        children: [
          {
            index: true,
            element: <CreateQuiz />,
          },
          {
            path: "my-quiz-list",
            element: <CreateQuizList />,
          },
        ],
      },

      {
        path: "settings",
        element: <EditProfile />,
      },
      {
        path: "all-earnings",
        element: <AllEarning />,
      },
      {
        path: "my-withdrawal",
        element: <Withdrawls />,
      },
    ],
  },

  // Freelancer routes
  {
    path: "/freelancer-dashboard",
    element: <FreelancerLayout />,
    children: [
      {
        index: true,
        element: <FreelancerMainDashboard />,
      },
      {
        path: "freelancer-profile",
        element: <FreelancerProfile />,
      },
      {
        path: "freelancer-message",
        element: <ChatLayout />,
      },
      {
        path: "freelancer-service-list",
        element: <FreelancerServiceList />,
      },
      {
        path: "create-service",
        element: <CreateService />,
      },
      {
        path: "freelancer-profile-edit",
        element: <FreelancerProfileEdit />,
      },
    ],
  },
  // Buyer routes
  {
    path: "/buyer-dashboard",
    element: <BuyerLayout />,
    children: [
      {
        index: true,
        element: <BuyerMainDashboard />,
      },
      {
        path: "buyer-profile",
        element: <BuyerProfile />,
      },
      {
        path: "buyer-message",
        element: <BuyerMessages />,
      },
      {
        path: "buyer-profile-edit",
        element: <BuyerEditProfile />,
      },
    ],
  },
  // institution routes
  {
    path: "/institution-dashboard",
    element: <InstitutionLayout />,
    children: [
      {
        index: true,
        element: <InstitutionMainDashboard />,
      },
      {
        path: "all-teacher",

        children: [
          {
            index: true,
            element: <InstitutionAllTeacher />,
          },
          {
            path: "add-teacher",
            element: <AddTeacher />,
          },
        ],
      },

      {
        path: "add-course",
        children: [
          {
            index: true,
            element: <InstitutionAddCourse />,
          },
          {
            path: "add-chapter",
            element: <InstitutionAddCourse1 />,
          },
          {
            path: "module-details",
            element: <ModuleDetails />,
          },
        ],
      },
      {
        path: "all-certificates",
        element: <AllCertificates />,
      },
      {
        path: "all-earnings",
        element: <InstitutionEarning />,
      },
      {
        path: "my-withdrawal",
        element: <InstitutionWithDrawls />,
      },
      {
        path: "settings",
        element: <InstitutionEditProfile />,
      },
    ],
  },

  // auth routes
  {
    path: "/select-role",
    element: <SelectYourRole />,
  },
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
    path: "/reset-otp",
    element: <ResetOtp />,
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
