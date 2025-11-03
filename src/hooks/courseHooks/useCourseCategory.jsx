import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../useAxiosSecure';

const useCourseCategory = () => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ['course-category'],
        queryFn: async () => {
            const res = await axiosSecure.get('/course-category');
            return res?.data?.data;
        }
    })
};

export default useCourseCategory;