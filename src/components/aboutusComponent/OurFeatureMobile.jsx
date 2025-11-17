import FeatureModal from '@/common/FeatureModal';
import useAxiosPublic from '@/hooks/useAxiosPublic';
import { ImageProvider } from '@/lib/ImageProvider';
import { ImageUrl } from '@/utils/data';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';

const OurFeatureMobile = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedFeature, setSelectedFeature] = useState(null);

    const handleCardClick = (feature) => {
        setSelectedFeature(feature);
        setModalOpen(true);
    };
    const axiosPublic = useAxiosPublic();
    const { data: featureData, isSuccess } = useQuery({
        queryKey: ["featureData"],
        queryFn: async () => {
            const res = await axiosPublic.get('/whofor');
            return res?.data?.data;
        }
    })



    let features = [];
    if (isSuccess) {
        features = [
            {
                id: 1,
                icon: ImageUrl + featureData[0]?.image,
                title: featureData[0]?.title,
                description: featureData[0]?.description,
                position: "top-left",
            },
            {
                id: 2,
                icon: ImageUrl + featureData[1]?.image,
                title: featureData[1]?.title,
                description: featureData[1]?.description,
                position: "top",
            },
            {
                id: 3,
                icon: ImageUrl + featureData[2]?.image,
                title: featureData[2]?.title,
                description: featureData[2]?.description,
                position: "top-right",
            },
            {
                id: 4,
                icon: ImageUrl + featureData[3]?.image,
                title: featureData[3]?.title,
                description: featureData[3]?.description,
                position: "right",
            },
            {
                id: 5,
                icon: ImageUrl + featureData[4]?.image,
                title: featureData[4]?.title,
                description: featureData[4]?.description,
                position: "bottom-right",
            },
            {
                id: 6,
                icon: ImageUrl + featureData[5]?.image,
                title: featureData[5]?.title,
                description: featureData[5]?.description,
                position: "bottom",
                isHighlighted: true,
            },
            {
                id: 7,
                icon: ImageUrl + featureData[6]?.image,
                title: featureData[6]?.title,
                description: featureData[6]?.description,
                position: "bottom-left",
            },
            {
                id: 8,
                icon: ImageUrl + featureData[7]?.image,
                title: featureData[7]?.title,
                description: featureData[7]?.description,
                position: "left",
            },
        ];
    }

    return (
        <div className='section-padding-x grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {features?.map((feature, index) => (
                <div
                    key={feature.id}
                >
                    <div

                        onClick={() => handleCardClick(feature)}
                        className={` h-[230px] p-5 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 ${feature.isHighlighted
                            ? "bg-blue-800 text-white shadow-xl"
                            : "bg-white border border-yellow-300 shadow-lg"
                            }`}
                    >
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-10 h-10">
                                <img
                                    src={feature.icon}
                                    alt=""
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div className="flex-1">
                                <h3
                                    className={`font-bold text-lg mb-2 ${feature.isHighlighted ? "text-white" : "text-black"
                                        }`}
                                >
                                    {feature.title}
                                </h3>
                                <p
                                    className={`text-[15px] leading-relaxed ${feature.isHighlighted
                                        ? "text-gray-300"
                                        : "text-gray-500"
                                        }`}
                                >
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

            {/* Modal */}
            <FeatureModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title={selectedFeature?.title}
                description={selectedFeature?.description}
                details={selectedFeature?.details}
            />
        </div>
    );
};

export default OurFeatureMobile;