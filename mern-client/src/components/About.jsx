/* eslint-disable react/no-unescaped-entities */

import FavBook from '../assets/favoritebook.jpg' 

const About = () => {
  return (
    <div className='mt-20 bg-slate-950 min-h-screen text-white'>
      {/* Hero Section */}
      <div className='py-24 px-4 lg:px-24 bg-gradient-to-b from-slate-900 to-slate-950'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-12'>
          <div className='md:w-1/2'>
            <h1 className='text-5xl font-extrabold mb-6 leading-tight'>
              We Believe Every Book <br/> 
              <span className='text-cyan-400'>Has a Second Chapter.</span>
            </h1>
            <p className='text-lg text-slate-400 mb-8'>
              Chapters Cove isn't just a marketplace; it's a sanctuary for bibliophiles. 
              Founded in 2024, we built this platform to bridge the gap between 
              independent sellers and passionate readers worldwide.
            </p>
            <div className='flex gap-8'>
              <div>
                <h3 className='text-3xl font-bold text-cyan-400'>10K+</h3>
                <p className='text-sm text-slate-500 uppercase tracking-widest'>Books Sold</p>
              </div>
              <div>
                <h3 className='text-3xl font-bold text-cyan-400'>5K+</h3>
                <p className='text-sm text-slate-500 uppercase tracking-widest'>Active Users</p>
              </div>
              <div>
                <h3 className='text-3xl font-bold text-cyan-400'>100+</h3>
                <p className='text-sm text-slate-500 uppercase tracking-widest'>Categories</p>
              </div>
            </div>
          </div>
          
          <div className='md:w-1/2'>
            <img src={FavBook} alt="About Chapters Cove" className='rounded-2xl shadow-2xl border border-white/10' />
          </div>
        </div>
      </div>

      {/* Our Mission Section */}
      <div className='py-20 px-4 lg:px-24'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div className='p-8 bg-slate-900 rounded-2xl border border-white/5 hover:border-cyan-500/50 transition-all'>
            <h4 className='text-xl font-bold mb-4 text-cyan-400'>Our Mission</h4>
            <p className='text-slate-400'>To democratize book selling and make rare literature accessible to everyone, anywhere.</p>
          </div>
          <div className='p-8 bg-slate-900 rounded-2xl border border-white/5 hover:border-cyan-500/50 transition-all'>
            <h4 className='text-xl font-bold mb-4 text-cyan-400'>Our Vision</h4>
            <p className='text-slate-400'>To become the world's most trusted community-driven ecosystem for physical and digital books.</p>
          </div>
          <div className='p-8 bg-slate-900 rounded-2xl border border-white/5 hover:border-cyan-500/50 transition-all'>
            <h4 className='text-xl font-bold mb-4 text-cyan-400'>Our Values</h4>
            <p className='text-slate-400'>Transparency, literary passion, and a commitment to sustainable book recycling.</p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className='py-20 text-center px-4'>
        <h2 className='text-3xl font-bold mb-6'>Ready to start your next journey?</h2>
        <button className='bg-cyan-500 text-slate-950 font-bold px-10 py-3 rounded-full hover:bg-white transition-all'>
          Explore the Shop
        </button>
      </div>
    </div>
  )
}

export default About