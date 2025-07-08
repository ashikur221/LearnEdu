import { ImageProvider2 } from '@/lib/ImageProvider2';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';


const ServiceSlider = ({images}) => {
   

    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    return (
        <div className="w-full max-w-5xl mx-auto">
            {/* Main Slider */}
            <Swiper
                spaceBetween={10}
             
                modules={[Navigation, Thumbs]}
                thumbs={{ swiper: thumbsSwiper }}
                className="rounded-2xl overflow-hidden mb-6"
            >
                {images.map((img, idx) => (
                    <SwiperSlide key={idx}>
                        <img src={img} alt={`Product ${idx + 1}`} className="w-full h-auto object-cover" />
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Thumbnail Slider */}
            <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                watchSlidesProgress={true}
                className="rounded-xl"
            >
                {images.map((img, idx) => (
                    <SwiperSlide key={idx}>
                        <img
                            src={img}
                            alt={`Thumbnail ${idx + 1}`}
                            className="w-full h-20 object-cover cursor-pointer rounded-xl border-2 border-transparent hover:border-indigo-600 transition"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default ServiceSlider;