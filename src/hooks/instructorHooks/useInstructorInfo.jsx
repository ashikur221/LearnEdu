import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../useAxiosSecure';

const useInstructorInfo = () => {
    const axiosSecure = useAxiosSecure();

    return useQuery({
        queryKey: ['instructor-info'],
        queryFn: async () => {
            const res = await axiosSecure.get('/instructor-profile');
            return res?.data;
        }
    })
};

export default useInstructorInfo;