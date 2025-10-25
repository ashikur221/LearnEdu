import { ImageProvider } from "@/lib/ImageProvider";
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { FiLoader } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import OTPInput from "otp-input-react";
import { useAuth } from "@/hooks/useAuth";

const ResetOtp = () => {
  const [OTP, setOTP] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { handleAuthSuccess } = useAuth();

  // Get email from localStorage
  const email = localStorage.getItem("email") || "";

  const handleVerify = async () => {
    console.log("OTP Submitted:", OTP);
    setLoading(true);
    try {
      const formData = {
        email,
        otp: OTP,
      };
      console.log(formData);
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/verify-otp-password`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      handleAuthSuccess({
        token: res.data.reset_token,
        user: { email },
      });
      toast.success(res.data.message);
      navigate("/reset-password");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };
  //   const handleResend = async () => {
  //     setLoading(true);
  //     try {
  //       const res = await axios.post(
  //         `${import.meta.env.VITE_API_URL}/resend/registration/otp`,
  //         { email }
  //       );
  //       toast.success(res.data.message);
  //     } catch (error) {
  //       toast.error(error?.response?.data?.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  return (
    <div className="flex items-center justify-center  h-screen">
      <div className="bg-white p-8 rounded-2xl  md:w-[700px] lg:w-[470px] xlg:w-[600px] xl:w-[700px]  border-[#22404B]">
        <Link to="/" className="flex justify-center items-center mb-4">
          <img src={ImageProvider.logo} alt="Logo" className="h-20 mr-2" />
        </Link>

        {/* Heading */}
        <h2 className="text-center text-2xl font-bold text-gray-800 font-merriweather mb-2">
          Verify OTP
        </h2>
        <p className="text-center text-lg text-gray-600 mb-1">
          Enter the ETP code that we sent your email, Be careful not to share
          code with anyone
        </p>

        <p className="text-center text-xs text-gray-400 mb-6">
          We've sent a 6-digit verification code to your email. Check your spam
          folder in case you didn't receive the code.
        </p>

        <div className="flex justify-center">
          <OTPInput
            value={OTP}
            onChange={setOTP}
            autoFocus
            OTPLength={4}
            otpType="number"
            disabled={false}
            secure
            inputStyles={{
              width: "4rem",
              height: "4rem",
              margin: "0 0.5rem",
              fontSize: "1.5rem",
              borderRadius: "0.5rem",
              border: "2px solid #d1d5db",
              textAlign: "center",
              outline: "none",
            }}
            focusStyles={{
              border: "2px solid #3b82f6",
              boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.5)",
            }}
            className="otp-input-container text-center"
          />
        </div>

        {/* Display the OTP value  */}
        <div className="text-center mt-4"></div>
        {/* Submit btn  */}
        <button
          onClick={handleVerify}
          className={`w-full mt-6 py-3 cursor-pointer  hover:bg-opacity-90 text-white font-semibold rounded-full transition-all flex items-center justify-center ${
            loading
              ? "bg-theme-primary"
              : "bg-theme-secondary hover:bg-theme-primary"
          }`}
        >
          {loading ? (
            <FiLoader className="text-[1.5rem] animate-spin text-white text-center" />
          ) : (
            <>Verify</>
          )}
        </button>
        <p className="text-center mt-4">
          Didn’t receive code?{" "}
          <span
            // onClick={handleResend}
            className="text-custom-primary font-medium hover:underline cursor-pointer"
          >
            Resend code
          </span>
        </p>
      </div>
    </div>
  );
};

export default ResetOtp;
