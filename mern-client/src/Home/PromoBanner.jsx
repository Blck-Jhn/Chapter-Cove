import { Link } from 'react-router-dom';
import bookPic from "../assets/awardbooks.png";

const PromoBanner = () => {
  return (
    <div className='mt-24 py-16 bg-gradient-to-r from-slate-900 via-teal-900 to-slate-900 px-6 lg:px-24 relative overflow-hidden'>
      
      
      <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] -z-10"></div>
      
      <div className='flex flex-col md:flex-row justify-between items-center gap-12'>
        
        {/* Left Side: Text Content */}
        <div className='md:w-1/2 space-y-6'> 
          <span className="px-4 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-sm font-bold uppercase tracking-widest border border-cyan-500/30">
            Special Offer
          </span>
          
          <h2 className='text-4xl md:text-5xl font-extrabold text-white leading-tight'> 
            2026 National Book Awards <br/>
            <span className='text-cyan-400 font-medium'>Fiction Shortlist Promo</span>
          </h2>
          
          <p className='text-slate-300 text-lg leading-relaxed'>
            Celebrate the finest in literature. Grab your copies of the award-winning shortlist today with exclusive discounts for Chapters Cove members.
          </p>

          <Link to="/shop" className='inline-block pt-4'>
            <button className='bg-cyan-500 text-slate-900 font-bold px-8 py-4 rounded-xl hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/20 active:scale-95'>
              Get Promo Code
            </button>
          </Link>
        </div>

      
        <div className='relative group'>
          
          <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <img 
            src={bookPic} 
            alt="Award Books" 
            className='w-full max-w-md relative z-10 transition-transform duration-700 ease-in-out group-hover:-translate-y-4 group-hover:rotate-2 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
          />
        </div>

      </div>
    </div>
  )
}

export default PromoBanner;