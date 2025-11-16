import React from 'react';
import useAxiosSecure from '../useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const useAllBanner = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ['all-banners'],
        queryFn: async () => {
            const res = await axiosSecure.get('/banner-images');
            return res?.data?.data[0];
        }
    })
};

export default useAllBanner;