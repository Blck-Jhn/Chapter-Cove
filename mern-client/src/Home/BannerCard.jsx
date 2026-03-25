import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-cards';
import './BannerCard.css';

// Import EffectCards module
import { EffectCards, Autoplay } from 'swiper/modules';


import book1 from "../assets/banner-books/book1.png";
import book2 from "../assets/banner-books/book2.png";
import book3 from "../assets/banner-books/book3.png";
import book4 from "../assets/banner-books/book4.png";
import book5 from "../assets/banner-books/book5.png";

const BannerCard = () => {
  const images = [book1, book2, book3, book4, book5];

  return (
    <div className='banner'>
      <Swiper
        effect={'cards'}
        grabCursor={true}
        modules={[EffectCards, Autoplay]}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        className="mySwiper"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt={`Banner Book ${index + 1}`} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default BannerCard;