import { useMutation } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../useAxiosSecure';
import toast from 'react-hot-toast';

const useUpdateProfile = () => {
    const axiosSecure = useAxiosSecure();

    return useMutation({
        mutationFn: async (data) => {
            const res = await axiosSecure.post('/update/profile', data);
            return res?.data;
        },
        onMutate: () => {
            const toastId = toast.loading("Updating profile...");
            return { toastId };
        },
        onSuccess: (data, variables, context) => {
            // This replaces the loading toast with success toast
            toast.success(data?.message, { id: context.toastId });
        },
        onError: (error, variables, context) => {
            // This replaces the loading toast with error toast
            toast.error(error?.response?.data?.error, { id: context.toastId });
        }
    });
};

export default useUpdateProfile;