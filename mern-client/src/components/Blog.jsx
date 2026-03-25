/* eslint-disable react/no-unescaped-entities */

import { Link } from 'react-router-dom';
import reading from "../assets/banner-books/reading.jpg"


const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Art of Collecting First Editions",
      category: "Guides",
      date: "Mar 15, 2024",
      image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&q=80&w=800",
      excerpt: "Discover the secrets to identifying and preserving rare first-edition books for your personal library."
    },
    {
      id: 2,
      title: "Top 10 Sci-Fi Novels of the Decade",
      category: "Recommendations",
      date: "Mar 10, 2024",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
      excerpt: "From deep space exploration to cyberpunk dystopias, these are the must-reads for every sci-fi fan."
    },
    {
      id: 3,
      title: "Building a Reading Habit in 2024",
      category: "Lifestyle",
      date: "Feb 28, 2024",
      image: reading,
      excerpt: "How to find more time for books in a busy world and reach your reading goals this year."
    }
  ];

  return (
    <div className='mt-20 bg-slate-950 min-h-screen pb-20'>
      {/* Blog Header */}
      <div className='py-20 px-4 lg:px-24 bg-slate-900/50 text-center'>
        <h1 className='text-5xl font-extrabold text-white mb-4'>The Cove <span className='text-cyan-400'>Journal</span></h1>
        <p className='text-slate-400 text-lg max-w-2xl mx-auto'>
          Insights, recommendations, and stories from the world of literature and book collecting.
        </p>
      </div>

      <div className='max-w-7xl mx-auto px-4 lg:px-24 mt-16'>
        {/* Featured Post */}
        <div className='relative group cursor-pointer mb-16 overflow-hidden rounded-3xl border border-white/10 bg-slate-900'>
          <div className='flex flex-col md:flex-row'>
            <div className='md:w-1/2 overflow-hidden'>
              <img 
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1200" 
                alt="Featured" 
                className='h-full w-full object-cover group-hover:scale-105 transition-transform duration-500'
              />
            </div>
            <div className='md:w-1/2 p-8 lg:p-12 flex flex-col justify-center'>
              <span className='text-cyan-400 font-bold uppercase tracking-widest text-sm mb-4'>Editor's Choice</span>
              <h2 className='text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors'>The Future of Independent Bookstores</h2>
              <p className='text-slate-400 mb-6 leading-relaxed'>
                Exploring how local shops are adapting to the digital age through community building and curation.
              </p>
              <div className='flex items-center gap-4 text-sm text-slate-500'>
                <span>By Elena Vance</span>
                <span>•</span>
                <span>12 min read</span>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {blogPosts.map((post) => (
            <div key={post.id} className='bg-slate-900 rounded-2xl border border-white/5 overflow-hidden hover:border-cyan-500/50 transition-all flex flex-col'>
              <img src={post.image} alt={post.title} className='h-48 w-full object-cover' />
              <div className='p-6 flex flex-col flex-grow'>
                <span className='text-cyan-400 text-xs font-bold uppercase mb-2'>{post.category}</span>
                <h3 className='text-xl font-bold text-white mb-3 hover:text-cyan-400 cursor-pointer transition-colors'>
                  {post.title}
                </h3>
                <p className='text-slate-400 text-sm mb-6 flex-grow'>{post.excerpt}</p>
                <div className='flex justify-between items-center pt-4 border-t border-white/5 text-xs text-slate-500'>
                  <span>{post.date}</span>
                  <Link to={`/blog/${post.id}`} className='text-cyan-400 hover:underline'>Read More →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;