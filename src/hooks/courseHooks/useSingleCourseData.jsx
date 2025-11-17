import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../useAxiosSecure';

const useSingleCourseData = (id) => {
    const axiosSecure = useAxiosSecure();
    return useQuery({
        queryKey: ['singleDataCourse', id],
        queryFn: async () => {
            const res = await axiosSecure.get(`/course-details/${id}`);
            return res?.data;
        }
    })
};

export default useSingleCourseData;