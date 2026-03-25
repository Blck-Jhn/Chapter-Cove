import  { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBarsStaggered, FaBookOpen, FaXmark } from "react-icons/fa6"; 

const Navbar = () => {
    const [isMenuOpen, setMenuOpen] = useState(false); 
    const [isSticky, setIsSticky] = useState(false); 

    const toggleMenu = () => setMenuOpen(!isMenuOpen);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { link: "Home", path: "/" },
        { link: "About", path: "/about" },
        { link: "Shop", path: "/shop" },
        { link: "Sell Your Book", path: "/admin/dashboard" },
        { link: "Blog", path: "/blog" },
    ];

    return (
        <header className='w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300'>
            <nav className={`py-4 lg:px-24 px-6 transition-all duration-300 ${
                isSticky 
                ? "bg-slate-900/90 backdrop-blur-md shadow-lg border-b border-white/10 py-3" 
                : "bg-transparent py-5"
            }`}>
                <div className='flex justify-between items-center text-base'>
                    
                    {/* Logo Section */}
                    <Link to="/" className={`text-2xl font-bold flex items-center gap-2 group transition-colors duration-300 ${
                        isSticky ? "text-white" : "text-emerald-300"
                    }`}>
                        <FaBookOpen className='text-cyan-500 group-hover:rotate-12 transition-transform' />
                        <span className='tracking-tight'>Chapters <span className='text-cyan-500'>Cove.</span></span>
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className='md:flex space-x-8 hidden'>
                        {navItems.map(({ link, path }) => (
                            <Link 
                                key={path} 
                                to={path} 
                                className={`text-sm font-semibold uppercase tracking-wider transition-colors duration-300 hover:text-cyan-500 ${
                                    isSticky ? "text-slate-300" : "text-slate-700"
                                }`}
                            >
                                {link}
                            </Link>
                        ))}
                    </ul>

                    <div className='hidden lg:flex items-center space-x-4'>
                        <button className={`p-2 transition-colors duration-300 hover:text-cyan-500 ${
                            isSticky ? "text-white" : "text-slate-900"
                        }`}>
                            <FaBarsStaggered className='w-5 h-5'/>
                        </button>
                    </div>

                    {/* Mobile Menu Button*/}
                    <div className='md:hidden'>
                        <button onClick={toggleMenu} className={`focus:outline-none transition-colors duration-300 ${
                            isSticky ? "text-white" : "text-slate-900"
                        }`}>
                            {isMenuOpen ? <FaXmark className='h-6 w-6'/> : <FaBarsStaggered className='h-6 w-6'/>}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Overlay */}
                <div className={`fixed inset-x-0 top-0 h-screen bg-slate-950 flex flex-col items-center justify-center space-y-8 transition-all duration-500 z-[-1] ${
                    isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
                }`}>
                    {navItems.map(({ link, path }) => (
                        <Link 
                            key={path} 
                            to={path} 
                            onClick={toggleMenu}
                            className='text-2xl font-semibold text-white hover:text-cyan-400 transition-colors'
                        >
                            {link}
                        </Link>
                    ))}
                    <button onClick={toggleMenu} className='absolute top-6 right-6 text-white'>
                        <FaXmark className='h-8 w-8'/>
                    </button>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;