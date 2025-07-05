import { ImageProvider } from '@/lib/ImageProvider';
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const ResetSuccess = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="w-full xmd:w-1/2 xmd:p-8 rounded-lg">

                <div className="flex justify-center items-center mb-4">
                    <Link to={"/"}>
                        <img src={ImageProvider.logo} alt="Logo" className="h-20" />
                    </Link>
                </div>

                <form
                    className="space-y-4 xmd:w-8/12 mx-auto"

                >
                    <h2 className="text-center text-xl xmd:text-4xl font-merriweather font-bold text-theme-primary mb-6">
                        Password Reset Successful!
                    </h2>
                    <p className="text-center text-lg text-gray-500 ">
                        Your Account has Password Reset Successfuly.
                    </p>

                    <img src={ImageProvider.resetSuccess} alt="Reset Success" className="w-1/2 mx-auto h-auto" />




                    <button
                        type="submit"
                        onClick={() => navigate("/")}
                        className="w-full bg-theme-primary cursor-pointer text-white py-2 rounded-full border transition transform hover:scale-[1.01] duration-150 delay-100"
                    >
                        Continue
                    </button>

                </form>


            </div>
        </div>
    );
};

export default ResetSuccess;