import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Banner = () => {
  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0} 
        slidesPerView={1}
        autoplay={{ delay: 2500 }}
        pagination={{ clickable: true }}
        navigation
      >
        <SwiperSlide>
          <img
            src="https://i.pinimg.com/1200x/28/e4/63/28e4634b5ec88dfbac78dbd9cc0fca0e.jpg"
            className="w-full h-50 sm:h-75 md:h-100 lg:h-125 object-cover"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://i.pinimg.com/736x/1f/5f/62/1f5f621f315919d950394babdbca8e74.jpg"
            className="w-full h-50 sm:h-75 md:h-100 lg:h-125 object-cover"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="https://i.pinimg.com/1200x/29/84/08/2984084e03fb883ceb36224ae5e9335b.jpg"
            className="w-full h-50 sm:h-75 md:h-100 lg:h-125 object-cover"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default Banner