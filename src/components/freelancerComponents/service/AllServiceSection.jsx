import React from 'react';
import ServiceCard from './ServiceCard';

const AllServiceSection = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>

            {
                Array.from({ length: 6 }).map((_, index) => {
                    return <ServiceCard key={index} />
                })
            }

        </div>
    );
};

export default AllServiceSection;