
import PropTypes from 'prop-types'; // 1. Import PropTypes
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { FaCartShopping } from 'react-icons/fa6';

import 'swiper/css';
import 'swiper/css/pagination';

const BookCard = ({ headline, books = [] }) => { // 2. Default to empty array
  return (
    <div className='my-16 px-4 lg:px-24'>
      <h2 className='text-4xl md:text-5xl font-extrabold text-white text-center mb-12 tracking-tight'>
        {headline} <span className='text-cyan-400'>.</span>
      </h2>

      <div className='mt-12'>
        <Swiper
          slidesPerView={1}
          spaceBetween={10}
          pagination={{ clickable: true, dynamicBullets: true }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            768: { slidesPerView: 3, spaceBetween: 30 },
            1024: { slidesPerView: 5, spaceBetween: 30 },
          }}
          modules={[Pagination]}
          className="mySwiper w-full !pb-14"
        >
          {/* 3. Use Optional Chaining (?.) to prevent crashes */}
          {books?.map((book) => (
            <SwiperSlide key={book._id}>
              <Link to={`/books/${book._id}`} className='group'>
                <div className='relative overflow-hidden rounded-xl bg-slate-800 shadow-xl transition-all duration-300 group-hover:-translate-y-2'>
                  <img 
                    src={book.imageUrl} 
                    alt={book.bookTitle} 
                    className='w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110'
                  />
                  <div className='absolute top-3 right-3 bg-cyan-500 text-slate-900 p-3 rounded-full shadow-lg'>
                    <FaCartShopping className='w-4 h-4' />
                  </div>
                </div>

                <div className='mt-4'>
                  <h3 className='text-white font-bold text-lg truncate group-hover:text-cyan-400'>
                    {book.bookTitle}
                  </h3>
                  <p className='text-slate-400 text-sm italic'>{book.authorName}</p>
                  <p className='text-cyan-400 font-bold text-xl mt-2'>$19.99</p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

// 4. Define Prop Validations (Fixes the Linting Error)
BookCard.propTypes = {
  headline: PropTypes.string.isRequired,
  books: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      imageUrl: PropTypes.string,
      bookTitle: PropTypes.string,
      authorName: PropTypes.string,
    })
  ),
};

export default BookCard;