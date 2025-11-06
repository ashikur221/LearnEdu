import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosPublic from '../useAxiosPublic';

const useCourseAll = (selectedCategory, search) => {
    const axiosPublic = useAxiosPublic();
    return useQuery({
        queryKey: ['course-all'],
        queryFn: async () => {
            const res = await axiosPublic.get(`/courses?category=${selectedCategory === "All" ? "" : selectedCategory}&search=${search}`);
            return res.data;
        }
    })
};

export default useCourseAll;