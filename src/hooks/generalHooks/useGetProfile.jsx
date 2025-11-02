import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../useAxiosSecure';

const useGetProfile = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ['profile'],
        queryFn: async () => {
            const res = await axiosSecure.get('/get-profile');
            return res?.data?.userdata;
        }
    })
};

export default useGetProfile;