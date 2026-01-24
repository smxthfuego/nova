import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, Linkedin, Facebook, MapPin } from 'lucide-react';
import { CATEGORIES } from '../data';

const Footer = () => {
    return (
        <footer className="relative text-white overflow-hidden min-h-screen flex flex-col justify-center snap-start">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent via-accent to-accent-dark"></div>

            {/* Noise Overlay */}
            <div
                className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
                style={{
                    backgroundImage: 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJzIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNzKSIvPjwvc3ZnPg==")',
                    backgroundSize: '300px 300px'
                }}
            ></div>



            <div className="container relative z-10 mx-auto px-4 min-h-screen flex flex-col justify-center pt-32 md:pt-20 pb-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12 items-start">
                    {/* Company Info */}
                    <div className="space-y-6 flex flex-col items-center md:items-start">
                        <Link to="/" className="inline-block transition-transform hover:scale-105 duration-300">
                            <img
                                src="/logo.png"
                                alt="Nova Decorative Industries"
                                className="h-14 w-auto brightness-0 invert drop-shadow-sm"
                            />
                        </Link>
                        <p className="text-white/85 text-sm leading-relaxed max-w-xs text-center md:text-left">
                            Premium manufacturer of architectural ceiling tiles and decorative wall panels. Transforming spaces with design and precision.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} className="text-white" />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} className="text-white" />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                                aria-label="Facebook"
                            >
                                <Facebook size={18} className="text-white" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col items-center md:items-start">
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6 pb-2 border-b border-white/20 inline-block md:inline-block w-auto">Quick Links</h4>
                        <ul className="space-y-3">
                            <li className="w-full text-center md:text-left">
                                <Link to="/" className="text-white/80 hover:text-white text-sm transition-all duration-300 hover:translate-x-1 inline-block">
                                    Home
                                </Link>
                            </li>
                            <li className="w-full text-center md:text-left">
                                <Link to="/products" className="text-white/80 hover:text-white text-sm transition-all duration-300 hover:translate-x-1 inline-block">
                                    All Products
                                </Link>
                            </li>
                            <li className="w-full text-center md:text-left">
                                <Link to="/projects" className="text-white/80 hover:text-white text-sm transition-all duration-300 hover:translate-x-1 inline-block">
                                    Project Gallery
                                </Link>
                            </li>
                            <li className="w-full text-center md:text-left">
                                <Link to="/installation" className="text-white/80 hover:text-white text-sm transition-all duration-300 hover:translate-x-1 inline-block">
                                    Installation Guide
                                </Link>
                            </li>
                            <li className="w-full text-center md:text-left">
                                <Link to="/about" className="text-white/80 hover:text-white text-sm transition-all duration-300 hover:translate-x-1 inline-block">
                                    About Us
                                </Link>
                            </li>
                            <li className="w-full text-center md:text-left">
                                <Link to="/contact" className="text-white/80 hover:text-white text-sm transition-all duration-300 hover:translate-x-1 inline-block">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div className="flex flex-col items-center md:items-start">
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6 pb-2 border-b border-white/20 inline-block md:inline-block w-auto">Products</h4>
                        <ul className="space-y-3">
                            {CATEGORIES.map(cat => (
                                <li key={cat.id} className="w-full text-center md:text-left">
                                    <Link
                                        to={`/products?category=${cat.id}`}
                                        className="text-white/80 hover:text-white text-sm transition-all duration-300 hover:translate-x-1 inline-block"
                                    >
                                        {cat.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col items-center md:items-start">
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-6 pb-2 border-b border-white/20 inline-block md:inline-block w-auto">The Office</h4>
                        <ul className="space-y-4 mb-6">
                            <li className="flex items-start group justify-center md:justify-start">
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mr-3 flex-shrink-0 group-hover:bg-white/20 transition-colors duration-300 mt-1">
                                    <MapPin size={14} className="text-white" />
                                </div>
                                <span className="text-white/80 text-sm leading-relaxed text-left">
                                    "Bansi" Shiv Srushti Park-1,<br />
                                    Pedak Road, Rajkot-360003<br />
                                    Gujarat, India
                                </span>
                            </li>
                            <li className="flex items-center group justify-center md:justify-start">
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mr-3 flex-shrink-0 group-hover:bg-white/20 transition-colors duration-300">
                                    <Phone size={14} className="text-white" />
                                </div>
                                <div className="text-white/80 text-sm leading-relaxed text-left">
                                    <a href="tel:+919558011107" className="hover:text-white transition-colors duration-300 block">
                                        +91 95580 11107
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-center group justify-center md:justify-start">
                                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mr-3 flex-shrink-0 group-hover:bg-white/20 transition-colors duration-300">
                                    <Mail size={14} className="text-white" />
                                </div>
                                <a
                                    href="mailto:info@novadecorative.com"
                                    className="text-white/80 hover:text-white text-sm transition-colors duration-300 break-all text-left"
                                >
                                    info@novadecorative.com
                                </a>
                            </li>
                        </ul>
                        <a
                            href="https://wa.me/919558011107"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center w-full px-5 py-3.5 bg-white hover:bg-white/95 text-accent text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-full shadow-lg hover:shadow-xl hover:scale-105"
                        >
                            Chat on WhatsApp
                        </a>
                    </div>
                </div>

                {/* Watermark Logo - In Flow */}
                <div className="flex justify-center items-center py-10 opacity-20 select-none pointer-events-none">
                    <img src="/logo.png" alt="" className="w-64 md:w-96 h-auto object-contain brightness-0 invert" />
                </div>

                <div className="border-t border-white/20 pt-8 mt-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
                        <p className="text-white/70 text-xs text-center md:text-left">
                            © {new Date().getFullYear()} Nova Decorative Industries. All rights reserved.
                        </p>
                        <div className="flex gap-6 justify-center md:justify-end">
                            <Link
                                to="/privacy"
                                className="text-white/70 hover:text-white text-xs transition-colors duration-300"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                to="/terms"
                                className="text-white/70 hover:text-white text-xs transition-colors duration-300"
                            >
                                Terms of Use
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};


export default Footer;