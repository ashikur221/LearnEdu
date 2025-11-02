import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosPublic from '../useAxiosPublic';
import useAxiosSecure from '../useAxiosSecure';

const useGetAllCourse = () => {
    const axiosSecure = useAxiosSecure();

    return useQuery({
        queryKey: ['instructor-courses'],
        queryFn: async () => {
            const res = await axiosSecure.get('/instructor-courses');
            return res?.data?.data;
        }
    })
};

export default useGetAllCourse;