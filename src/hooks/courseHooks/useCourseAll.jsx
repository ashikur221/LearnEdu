import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosPublic from '../useAxiosPublic';

const useCourseAll = (selectedCategory, search) => {
    const axiosPublic = useAxiosPublic();
    return useQuery({
        queryKey: ['course-all', selectedCategory, search],
        queryFn: async () => {
            const res = await axiosPublic.get(`/courses?category=${selectedCategory === "All" ? "" : selectedCategory}&search=${search}`);
            return res?.data?.data;
        }
    })
};

export default useCourseAll;