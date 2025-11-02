import { useMutation } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../useAxiosSecure';
import toast from 'react-hot-toast';

const usePasswordUpdate = () => {
    const axiosSecure = useAxiosSecure();

    return useMutation({
        mutationFn: async (data) => {
            const res = await axiosSecure.post('/change/password', data);
            return res?.data;
        },

        onMutate: () => {
            console.log('onMutate called');
            const toastId = toast.loading("Updating password...");
            return { toastId };
        },

        onSuccess: (data, variables, context) => { // Add all 3 parameters
            console.log('onSuccess called', context);
            toast.success(data?.message, { id: context?.toastId });
        },

        onError: (error, variables, context) => { // Add all 3 parameters
            console.log('onError called', error);
            toast.error(error?.response?.data?.errors?.new_password[0], { id: context?.toastId });
        }
    })
};

export default usePasswordUpdate;