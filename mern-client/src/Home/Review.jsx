
import { Swiper, SwiperSlide } from 'swiper/react';
import { FaStar, FaQuoteRight } from "react-icons/fa6";
import { Avatar } from "flowbite-react"; 
import { Pagination, Autoplay } from 'swiper/modules';

// Asset Imports
import proPic from "../assets/profile.jpg";
import proPic1 from "../assets/developer1.png";
import proPic2 from "../assets/developer2.png";
import proPic3 from "../assets/rayan-mill-EvxwJ6ls2vc-unsplash.jpg";

import 'swiper/css';
import 'swiper/css/pagination';

const Review = () => {
 
  const reviews = [
    { id: 1, name: "Sophia Julius", role: "CEO, Deepext Mind", img: proPic, stars: 4 },
    { id: 2, name: "John Base", role: "Founder, Freaks Co.", img: proPic1, stars: 5 },
    { id: 3, name: "Timothy Canden", role: "Director, Control Co.", img: proPic2, stars: 4 },
    { id: 4, name: "Caleb Anthony", role: "Lead at Concept", img: proPic3, stars: 5 },
  ];

  return (
    <div className='my-20 px-4 lg:px-24 bg-white'>
      <div className='text-center space-y-2 mb-12'>
        <h2 className='text-5xl font-extrabold text-slate-900'>
          Our Happy <span className='text-blue-700'>Customers</span>
        </h2>
        <p className='text-slate-500 max-w-lg mx-auto'>Hear what our community of book lovers has to say about their experience at Chapters Cove.</p>
      </div>

      <div>
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Pagination, Autoplay]}
          className="mySwiper !pb-14"
        >
          {reviews.map((rev) => (
            <SwiperSlide key={rev.id} className='pb-10'>
              <div className='bg-white border-2 border-slate-100 p-8 rounded-2xl shadow-xl shadow-slate-200/50 flex flex-col justify-between h-full transition-all duration-300 hover:border-blue-600 hover:-translate-y-2 group'>
                
                <div className='relative'>
                  <FaQuoteRight className='absolute -top-2 -right-2 text-slate-100 text-6xl group-hover:text-blue-50 transition-colors' />
                  
                  {/* Ratings */}
                  <div className='text-amber-400 flex gap-1 mb-6 relative z-10'> 
                    {[...Array(rev.stars)].map((_, i) => <FaStar key={i} />)}
                  </div>

                  {/* Review Text */}
                  <p className='text-slate-700 leading-relaxed mb-8 relative z-10 text-lg font-medium italic'>
                     `&quot;`Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis temporibus qui doloribus autem aliquid accusamus mai. `&quot;`
                  </p>
                </div>

                {/* Profile Section */}
                <div className='flex items-center gap-4 pt-6 border-t border-slate-100'>
                  <Avatar img={rev.img} rounded size="md" className='ring-2 ring-blue-600/20' />
                  <div>
                    <h5 className='text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors'>
                      {rev.name}
                    </h5>
                    <p className='text-sm text-slate-500 font-semibold uppercase tracking-wider'>
                      {rev.role}
                    </p>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default Review;