import React from 'react';
import ServicePriceCard from './ServicePriceCard';
import ServiceProfileCard from './ServiceProfileCard';

const ServiceDetailsRight = () => {
    return (
        <div className='flex flex-col gap-10'>
            <ServicePriceCard />
            <ServiceProfileCard />
        </div>
    );
};

export default ServiceDetailsRight;