
import BannerCard from '../Home/BannerCard';

const Banner = () => {
  return (
    <div className='relative px-6 lg:px-24 bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 min-h-screen flex items-center overflow-hidden'>
      
      {/* Background  */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-red-500/10 rounded-full blur-[120px] -z-10" />

      <div className='flex w-full flex-col md:flex-row justify-between items-center gap-12 py-32 md:py-48'>
        
        {/* Left Side: Text Content */}
        <div className='md:w-1/2 space-y-8 animate-in fade-in slide-in-from-left duration-1000'>
          <h1 className='text-5xl md:text-7xl font-extrabold leading-tight text-white'>
            Buy and Sell Books <br />
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500'>
              at Chapters Cove
            </span>
          </h1>
          
          <p className='text-lg md:text-xl text-slate-300 md:w-4/5 leading-relaxed'>
            Discover a curated universe of stories. Whether you are hunting for a rare edition or passing on a classic, we connect book lovers globally.
          </p>

          {/* Search Bar Group */}
          <div className='flex items-center group'>
            <input 
              type='search' 
              placeholder="Find your next favorite book..." 
              className='w-full max-w-sm py-4 px-6 rounded-l-2xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 backdrop-blur-md outline-none focus:ring-2 focus:ring-cyan-500 transition-all'
            />
            <button className='py-4 px-8 bg-cyan-500 text-slate-900 font-bold rounded-r-2xl hover:bg-white hover:text-black hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.4)]'>
              Search
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex gap-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
            <span>✦ 10k+ Books</span>
            <span>✦ Trusted Sellers</span>
            <span>✦ Global Shipping</span>
          </div>
        </div>

        {/* Right Side: Visual Element */}
        <div className='relative md:w-1/2 flex justify-center items-center'>
          <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className='z-10 transform hover:rotate-3 transition-transform duration-500'>
             <BannerCard />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;