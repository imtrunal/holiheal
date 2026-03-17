import React, { useState } from 'react'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { ImQuotesLeft } from 'react-icons/im';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';


const images = [
    {
        id: 1,
        src: "assets/home-img1.jpg",
    },
    {
        id: 2,
        src: "assets/g-img1.jpg",
    },
    {
        id: 3,
        src: "assets/g-img2.jpg",
    },
    {
        id: 4,
        src: "assets/home-img2.jpg",
    },
    {
        id: 5,
        src: "assets/g-img3.jpg",
    },
    {
        id: 6,
        src: "assets/g-img4.jpg",
    },

];

const ImageGallary = () => {
    const [active, setActive] = useState(1);

    // const nextSlide = () => {
    //     setActive((prev) => (prev + 1) % images.length);
    // };

    // const prevSlide = () => {
    //     setActive((prev) => (prev - 1 + images.length) % images.length);
    // };
    return (
        <>
            <div className="relative bg-[#fff5f5] w-full h-[300px] md:h-[400px] xl:h-[600px] 2xl:h-[700px]  flex items-center justify-center overflow-hidden ">

                {images.length > 0 && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full flex items-center justify-center">
                        <div className="w-full md:w-full p-2">
                            <Swiper
                                effect={'coverflow'}
                                coverflowEffect={{
                                    rotate: 0,
                                    stretch: 0,
                                    depth: 500,
                                    modifier: 1,
                                    slideShadows: false,
                                }}
                                centeredSlides={true}
                                onSlideChange={(swiper) => setActive(swiper.activeIndex)}
                                onSwiper={(swiper) => setActive(swiper.activeIndex)}
                                // slidesPerView={2}
                                className="mySwiper"
                                breakpoints={{
                                    640: {
                                        slidesPerView: 1,
                                        spaceBetween: 0,
                                    },
                                    768: {
                                        slidesPerView: 2,
                                        spaceBetween: 5,
                                    },
                                    1024: {
                                        slidesPerView: 2,
                                        spaceBetween: 10,
                                    },
                                }}
                                loop
                                autoplay={{
                                    delay: 2500,
                                    disableOnInteraction: false,
                                }}
                                modules={[
                                    EffectCoverflow,
                                    Autoplay
                                ]}
                            >
                                {images.map((image, index) => (
                                    <SwiperSlide key={index} className="bg-transparent px-5">
                                        {({ isActive }) => (
                                            <div className={` md:px-10 rounded-xl flex flex-col gap-3 z-50 transition-all duration-300 ${isActive ? 'blur-none scale-100 opacity-100' : 'blur-[2px] scale-95'
                                                    } `}
                                            >
                                                <img src={image.src} alt="" className='w-full h-[250px] md:h-[350px] xl:h-[450px] 2xl:h-[550px] object-cover rounded-xl shadow-xl' />
                                            </div>
                                        )}
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default ImageGallary