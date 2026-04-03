import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
            <div className={`transition-all duration-300 rounded-full ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-white shadow-md py-3'} px-8 flex items-center justify-between w-full max-w-6xl`}>
                <div className="flex items-center">
                    <Link to="/" className="flex items-center mr-6">
                        <img src="/logo.png" alt="Nova Decorative Industries" className="h-9 md:h-11 lg:h-12 w-auto" />
                    </Link>
                </div>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center space-x-2">
                    <Link to="/" className={`text-xs font-black tracking-wider uppercase transition-all px-4 py-2 rounded-full ${location.pathname === '/' ? 'bg-accent/15 text-accent' : 'text-primary hover:text-accent hover:bg-gray-50'}`}>Home</Link>

                    <div className="relative group">
                        <button className={`flex items-center text-xs font-black tracking-wider uppercase transition-all px-4 py-2 rounded-full ${location.pathname.startsWith('/products') ? 'bg-accent/15 text-accent' : 'text-primary hover:text-accent hover:bg-gray-50'}`}>
                            Products <ChevronDown size={14} className="ml-1" />
                        </button>
                        {/* Rounded Dropdown */}
                        <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border border-gray-100 mt-2 overflow-hidden">
                            <Link to="/products" className="block px-6 py-3 text-xs font-bold text-gray-600 hover:text-accent hover:bg-gray-50 uppercase tracking-wide">All Products</Link>
                            <div className="h-px bg-gray-100 my-1 mx-6"></div>
                            {CATEGORIES.filter(cat => !cat.hideFromSidebar).map(cat => (
                                <Link key={cat.id} to={`/products?category=${cat.id}`} className="block px-6 py-3 text-xs font-bold text-gray-600 hover:text-accent hover:bg-gray-50 uppercase tracking-wide">
                                    {cat.title}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <Link to="/projects" className={`text-xs font-black tracking-wider uppercase transition-all px-4 py-2 rounded-full ${location.pathname === '/projects' ? 'bg-accent/15 text-accent' : 'text-primary hover:text-accent hover:bg-gray-50'}`}>Projects</Link>
                    <Link to="/installation" className={`text-xs font-black tracking-wider uppercase transition-all px-4 py-2 rounded-full ${location.pathname === '/installation' ? 'bg-accent/15 text-accent' : 'text-primary hover:text-accent hover:bg-gray-50'}`}>Installation</Link>
                    <Link to="/blog" className={`text-xs font-black tracking-wider uppercase transition-all px-4 py-2 rounded-full ${location.pathname === '/blog' ? 'bg-accent/15 text-accent' : 'text-primary hover:text-accent hover:bg-gray-50'}`}>Blog</Link>
                    <Link to="/about" className={`text-xs font-black tracking-wider uppercase transition-all px-4 py-2 rounded-full ${location.pathname === '/about' ? 'bg-accent/15 text-accent' : 'text-primary hover:text-accent hover:bg-gray-50'}`}>About</Link>
                    <Link to="/dealers" className={`text-xs font-black tracking-wider uppercase transition-all px-4 py-2 rounded-full ${location.pathname === '/dealers' ? 'bg-accent/15 text-accent' : 'text-primary hover:text-accent hover:bg-gray-50'}`}>Dealers</Link>
                </div>

                {/* CTA */}
                <div className="hidden lg:flex items-center space-x-3">
                    <a
                        href="https://drive.google.com/file/d/1pmi69FyPYoripOlX_hUUzaH65nej3m60/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-1 bg-red-600 text-white text-[9px] font-bold tracking-wider hover:bg-red-700 transition-all duration-300 rounded-lg text-center leading-tight flex flex-col justify-center"
                    >
                        <span>Fire 'A' Rated</span>
                        <span>certificate</span>
                    </a>
                    <Link to="/contact" className="px-6 py-2.5 bg-accent text-white text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-accent-dark transition-all duration-300 rounded-full">
                        Contact
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-primary">
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu (Dropdown) - Only applies below 1024px */}
            {isOpen && (
                <div className="lg:hidden absolute top-[calc(100%+8px)] left-4 right-4 bg-white/95 backdrop-blur-md rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden animate-slide-down z-[100] max-h-[80vh] overflow-y-auto">
                    <div className="flex flex-col p-8 space-y-6">
                        <Link to="/" className={`text-sm font-black uppercase tracking-wider ${location.pathname === '/' ? 'text-accent border-l-4 border-accent pl-3' : 'text-primary hover:text-accent'}`}>Home</Link>
                        
                        <div className="space-y-4">
                            <p className="text-[10px] font-black text-secondary/50 uppercase tracking-[0.2em] border-b border-gray-50 pb-2">Collections</p>
                            <div className="grid grid-cols-1 gap-3">
                                <Link to="/products" className="block text-sm font-bold text-gray-600 hover:text-accent">All Products</Link>
                                {CATEGORIES.filter(cat => !cat.hideFromSidebar).map(cat => (
                                    <Link key={cat.id} to={`/products?category=${cat.id}`} className="block text-sm font-bold text-gray-600 hover:text-accent">
                                        {cat.title}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="h-px bg-gray-50 my-2"></div>

                        <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                            <Link to="/projects" className={`text-xs font-black uppercase tracking-widest ${location.pathname === '/projects' ? 'text-accent' : 'text-primary'}`}>Projects</Link>
                            <Link to="/installation" className={`text-xs font-black uppercase tracking-widest ${location.pathname === '/installation' ? 'text-accent' : 'text-primary'}`}>Installation</Link>
                            <Link to="/blog" className={`text-xs font-black uppercase tracking-widest ${location.pathname === '/blog' ? 'text-accent' : 'text-primary'}`}>Blog</Link>
                            <Link to="/about" className={`text-xs font-black uppercase tracking-widest ${location.pathname === '/about' ? 'text-accent' : 'text-primary'}`}>About Us</Link>
                            <Link to="/dealers" className={`text-xs font-black uppercase tracking-widest ${location.pathname === '/dealers' ? 'text-accent' : 'text-primary'}`}>Dealers</Link>
                            <Link to="/contact" className={`text-xs font-black uppercase tracking-widest ${location.pathname === '/contact' ? 'text-accent' : 'text-primary'}`}>Contact</Link>
                        </div>
                        
                        <div className="pt-6 border-t border-gray-100 flex flex-col gap-3">
                            <a
                                href="https://drive.google.com/file/d/1pmi69FyPYoripOlX_hUUzaH65nej3m60/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full text-center px-6 py-3 bg-red-600 text-white text-[10px] font-bold tracking-widest uppercase rounded-2xl leading-tight flex flex-col justify-center shadow-lg"
                            >
                                <span>Fire 'A' Rated</span>
                                <span>certificate</span>
                            </a>

                            <Link to="/contact" className="w-full text-center px-6 py-4 bg-primary text-white text-xs font-black tracking-widest uppercase rounded-2xl hover:bg-accent transition-colors shadow-lg shadow-primary/10">
                                Get Quote
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
