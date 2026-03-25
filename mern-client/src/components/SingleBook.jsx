
import { useLoaderData } from 'react-router-dom';
import { FaStar, FaCartPlus, FaArrowLeft } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const SingleBook = () => {
  const data = useLoaderData();

  if (!data) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-950 text-cyan-400">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-cyan-400"></div>
      </div>
    );
  }

  const { bookTitle, imageUrl, authorName, bookDescription, category } = data;

  return (
    <div className='min-h-screen bg-slate-950 pt-32 pb-20 px-6 lg:px-24'>
      {/* Back Button */}
      <Link to="/shop" className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 mb-8 transition-colors group">
        <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Back to Shop
      </Link>

      <div className='flex flex-col md:flex-row gap-12 items-start'>
        
        {/* Left: Book Image with Glow Effect */}
        <div className='w-full md:w-1/3 sticky top-32'>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img 
              src={imageUrl} 
              alt={bookTitle} 
              className='relative rounded-2xl w-full object-cover shadow-2xl border border-white/10'
            />
          </div>
        </div>

        {/* Right: Book Details */}
        <div className='w-full md:w-2/3 space-y-6 text-white'>
          <div className="space-y-2">
            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest rounded-full">
              {category || "Bestseller"}
            </span>
            <h1 className='text-4xl md:text-6xl font-extrabold leading-tight'>
              {bookTitle}
            </h1>
            <p className="text-xl text-slate-400 italic">by {authorName || "Unknown Author"}</p>
          </div>

          {/* Ratings */}
          <div className='flex items-center gap-4'>
            <div className='text-amber-400 flex gap-1 text-lg'>
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <span className="text-slate-500 text-sm">(4.8 / 5.0 Customer Rating)</span>
          </div>

          {/* Price Section */}
          <div className="py-6 border-y border-white/5">
            <p className="text-4xl font-bold text-cyan-400">$19.99</p>
            <p className="text-slate-500 text-sm mt-1">Free shipping on orders over $50</p>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">About this book</h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              {bookDescription || "No description available for this title. Dive into a world of imagination and discovery with Chapters Cove's curated selection."}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button className="flex-1 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-cyan-500/20">
              <FaCartPlus className="text-xl" />
              Add to Cart
            </button>
            <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-xl border border-white/5 transition-all">
              Add to Wishlist
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default SingleBook;