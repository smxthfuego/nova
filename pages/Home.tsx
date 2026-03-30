import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Section, SectionHeader, Button } from '../components/UI';
import WhatsAppButton from '../components/WhatsAppButton';
import { CATEGORIES, PRODUCTS, TESTIMONIALS } from '../data';
import { Check, Shield, PenTool, Truck, ArrowRight, Headphones, Leaf, Droplets, Wind, Flame, Star, Palette, Download, Play, Camera, ChevronLeft, ChevronRight, Feather, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { TestimonialsColumn } from '../components/ui/testimonials-columns-1';
import { Helmet } from 'react-helmet-async';

// Hero slider images
const HERO_SLIDES = [
  {
    image: '/A.webp',
    title: 'Decorative Ceiling Tiles',
    subtitle: 'Where architectural precision meets timeless elegance.',
  },
  {
    image: '/B.webp',
    title: '20x20 Inch Self Adhesive Wall Panels',
    subtitle: 'Elevate your interiors with our 20x20 inch self adhesive wall panels.',
  },
  {
    image: '/C.webp',
    title: '3D Wall Panels',
    subtitle: 'Create stunning feature walls that demand attention.',
  },
  {
    image: '/D.webp',
    title: '20x40 Inch Self Adhesive Wall Panels',
    subtitle: 'Crafting sophisticated environments with premium materials.',
  },
];

// Color palette for Select by Color section
const COLOR_PALETTE = [
  { name: 'Antique Series', color: '#8E7618', image: '/colours/antique.webp' },
  { name: 'Metallic Series', color: '#D4AF37', image: '/colours/gold.webp' },
  { name: 'Pearl White Series', color: '#F5F5F5', image: '/colours/white.webp' },
  { name: 'Multicolor Series', color: '#824E2E', image: '/colours/wooden.webp' },
  { name: 'Patels Series', color: '#FFD1DC', image: '/colours/pastel.webp' },
];

// YouTube Shorts data
const YT_SHORTS = [
  { id: 'Sboe5gUf-X8', title: 'Nova Decorative Ceiling Tiles' },
  { id: 'PwXOiS2PaK4', title: 'Self Adhesive 3D Wall Panels' },
  { id: 'tv6-k5e_1lQ', title: 'Acrylic 3D Wall Panels' },
  { id: 'VVdCJlqp6go', title: '20x40 Inch Wall Panels' },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // Close modal on ESC key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveVideo(null); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Auto-advance slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <Layout>
      <Helmet>
        <title>Nova Decorative | India's Leading 3D Wall Panels & Ceiling Tiles Manufacturer</title>
        <meta name="description" content="Elevate your interiors with Nova Decorative. Premium 3D wall panels, 20x20 self-adhesive panels, and designer ceiling tiles. High-quality architectural surfaces for home and office." />
        <meta name="keywords" content="nova decorative, 3d wall panels india, self adhesive wall panels, decorative ceiling tiles, charcoal louvers, interior design india, wall decor store" />
        <link rel="canonical" href="https://nova-decorative.com/" />
      </Helmet>
      {/* Hero Section with Slider - Full Viewport */}
      <section className="snap-section-hero relative bg-primary overflow-hidden h-screen flex items-center justify-center">
        {/* Slider Images */}
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="absolute inset-0 bg-black/20 z-10"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50 z-10"></div>
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover scale-105"
            />
          </div>
        ))}

        {/* Slider Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Slider Dots */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50'}`}
            />
          ))}
        </div>

        <div className="container relative z-20 text-center px-4 pt-10">
          <div className="max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up">
            <div className="mb-6 opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards]">
              <span className="inline-block py-1.5 px-5 border border-white/20 rounded-full text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-white/90 backdrop-blur-md bg-white/5">
                Est. 2019 • Architectural Excellence
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight mb-8 leading-[1.1] text-white drop-shadow-2xl">
              {HERO_SLIDES[currentSlide].title.split(' ').slice(0, -1).join(' ')} <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                {HERO_SLIDES[currentSlide].title.split(' ').slice(-1)}
              </span>
            </h1>

            <div className="space-y-4 mb-12">
              <p className="text-base md:text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                {HERO_SLIDES[currentSlide].subtitle}
              </p>
            </div>

          </div>
        </div>

        {/* CTAs - Realigned to Bottom Right */}
        <div className="absolute bottom-8 right-8 z-30 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
          <Link to="/products" className="group">
            <div className="relative px-6 py-3 bg-accent overflow-hidden rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(75,153,173,0.5)] hover:scale-105">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative flex items-center justify-center font-bold tracking-[0.1em] text-[10px] md:text-xs uppercase text-white">
                Explore Collections <ArrowRight size={14} className="ml-2 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <Link to="/dealers" className="group">
            <div className="relative px-6 py-3 bg-transparent border border-white/40 overflow-hidden rounded-full transition-all duration-300 hover:bg-white hover:text-primary hover:border-white hover:scale-105 backdrop-blur-md">
              <span className="relative flex items-center justify-center font-bold tracking-[0.1em] text-[10px] md:text-xs uppercase text-white group-hover:text-primary transition-colors">
                Dealer network
              </span>
            </div>
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        </div>
      </section>

      {/* Category Highlights - Enlarged Premium Grid */}
      <Section variant="content" className="bg-white !py-12 md:!py-24 !min-h-0">
        <div className="mb-10 md:mb-16 text-center mx-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4 text-primary">
            Product  <span className="text-accent">Categories</span>
          </h2>
          <p className="text-sm md:text-base text-secondary max-w-2xl mx-auto leading-relaxed">Explore our range of premium surface solutions, architecturally engineered for modern excellence.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-7xl mx-auto px-4 md:px-8">
          {CATEGORIES.filter(cat => !cat.hideFromHome).map(cat => (
            <Link key={cat.id} to={`/products?category=${cat.id}`} className="group block relative overflow-hidden rounded-2xl md:rounded-[2.5rem] hover:rounded-[1rem] md:hover:rounded-[1.5rem] aspect-[3/4] shadow-md hover:shadow-2xl transition-all duration-700 hover:-translate-y-2">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

              {cat.id !== '3d-wall-panels' && (
                <div className="absolute top-4 right-4 z-20">
                  <span className="bg-[#E53935]/90 backdrop-blur-md text-white text-[7px] md:text-[9px] font-bold px-2.5 py-1 rounded-full shadow-lg uppercase tracking-wider block transform transition-transform border border-white/20">
                    Class A Fire Rated
                  </span>
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-center transform transition-transform duration-500">
                <h3 className="text-sm md:text-lg font-bold text-white mb-2 tracking-[0.1em] uppercase drop-shadow-lg">
                  {cat.title}
                </h3>
                <div className="flex justify-center">
                  <span className="h-0.5 w-0 bg-accent group-hover:w-12 transition-all duration-500 ease-out"></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Why Choose Nova - 6 Reasons */}
      <section className="snap-section-content bg-white border-t border-gray-100">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="mb-6">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-4 text-primary">Why <span className="text-accent">Nova Decorative</span>?</h2>
                <p className="text-sm md:text-base text-secondary leading-relaxed max-w-lg">
                  We combine manufacturing precision with design innovation to deliver architectural products that define premium spaces.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {[
                  { icon: Shield, title: "Premium Quality", desc: "High-grade, durable raw materials." },
                  { icon: PenTool, title: "Modern Designs", desc: "Trend-setting patterns by top designers." },
                  { icon: Check, title: "Easy Installation", desc: "Quick, hassle-free implementation." },
                  { icon: Truck, title: "Wide Distribution", desc: "Fast shipping across the world." },
                  { icon: Headphones, title: "Expert Support", desc: "Dedicated team for your queries." },
                  { icon: Leaf, title: "Eco-Friendly", desc: "Sustainable manufacturing practices." },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-start p-4 md:p-5 bg-white rounded-xl shadow-sm border border-gray-200 transition-all hover:shadow-md hover:border-gray-300">
                    <div className="flex items-center mb-2 w-full">
                      <div className="p-2 bg-white rounded-lg text-accent mr-2">
                        <item.icon className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <h4 className="font-semibold text-xs md:text-sm text-primary">{item.title}</h4>
                    </div>
                    <p className="text-[10px] md:text-xs text-secondary leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link to="/about"><Button variant="outline" withIcon className="text-xs py-3">Our Journey</Button></Link>
              </div>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="relative aspect-[4/3] w-full bg-gray-100 overflow-hidden rounded-2xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" alt="Quality Manufacturing" className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-4">
                  <div className="text-center px-2">
                    <span className="block text-2xl font-bold text-primary leading-none mb-1">7+</span>
                    <span className="text-[9px] uppercase tracking-widest text-secondary font-bold">Years</span>
                  </div>
                  <div className="w-px h-8 bg-gray-200"></div>
                  <div className="text-xs font-medium text-secondary leading-tight">
                    Excellence in<br />Manufacturing
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Now - Ultra Luxury Editorial Redesign */}
      <Section variant="content" className="bg-white !py-12 md:!py-20 overflow-hidden">
        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
              className="max-w-xl"
            >
              <div className="mb-3 opacity-0 animate-[fadeIn_1s_ease-out_0.3s_forwards]">
                <span className="inline-block py-1 px-4 border border-accent/100 rounded-full text-[9px] font-bold tracking-[0.3em] uppercase text-accent bg-accent/5">
                  Curated Excellence
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight mb-4 text-primary leading-[1.1]">
                Trending <span className="text-secondary italic font-serif opacity-70">Now</span>
              </h2>
              <p className="text-base md:text-lg text-secondary/80 font-light leading-relaxed max-w-md">
                A thoughtfully selected ensemble of our most coveted designs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="pb-2"
            >
              <Link to="/products" className="group flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-primary transition-all">
                <span className="relative">
                  View Full Collection
                  <span className="absolute bottom-[-6px] left-0 w-full h-[1px] bg-primary/10 transition-colors duration-500"></span>
                  <span className="absolute bottom-[-6px] left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-700 ease-[0.23, 1, 0.32, 1]"></span>
                </span>
                <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover:border-accent/30 group-hover:bg-accent/5 transition-all duration-700 group-hover:translate-x-2">
                  <ArrowRight size={12} className="text-secondary group-hover:text-accent transition-colors" />
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Editorial Grid - Desktop */}
          <div className="hidden md:grid grid-cols-4 gap-6 lg:gap-10 items-center pb-4">
            {(() => {
              const categoriesToFeature = [
                '2x2-ceiling-tiles',
                '3d-wall-panels',
                'self-adhesive',
                'jharukha'
              ];
              
              return categoriesToFeature.map((catId, idx) => {
                const category = CATEGORIES.find(c => c.id === catId);
                const categoryProducts = PRODUCTS.filter(p => p.category === catId);
                // Use the category ID and date to pick a pseudo-random product that doesn't change every reload
                const prodIndex = (catId.length + new Date().getDate()) % (categoryProducts.length || 1);
                const product = categoryProducts[prodIndex] || categoryProducts[0];
                
                if (!product) return null;

                const validVariants = (product.variants || []).filter(v => {
                  const isMockup = v.colorName?.toLowerCase().includes('mockup') || 
                                  v.colorName === '' || 
                                  v.colorName === '400' || 
                                  v.colorName?.toLowerCase() === product.id.toLowerCase();
                  return !isMockup;
                });

                const varietyIndex = product.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % (validVariants.length || 1);
                const defaultVariant = validVariants[varietyIndex] || validVariants[0];
                const displayImage = defaultVariant?.image || product.image;

              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1.5, delay: idx * 0.15, ease: [0.23, 1, 0.32, 1] }}
                  className="group cursor-pointer"
                >
                  <Link to={`/products/${product.slug}`} className="block">
                    <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F8F8F8] border border-gray-100 luxury-shadow mb-5 flex items-center justify-center">
                      <img
                        src={displayImage}
                        alt={product.name}
                        className="w-full h-full object-contain p-4 transform transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="px-1 text-center">
                      <h3 className="text-sm lg:text-base font-bold text-primary uppercase tracking-[0.2em] group-hover:text-accent transition-colors duration-500">
                        {category?.title}
                      </h3>
                      <div className="mt-4 flex justify-center">
                        <div className="w-8 h-[1px] bg-accent/30 group-hover:w-16 group-hover:bg-accent transition-all duration-700"></div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
              }).filter(Boolean);
            })()}
          </div>

          {/* Swipable Luxury Panels - Mobile */}
          <div className="md:hidden">
            <div className="luxury-scroll -mx-6 px-6 gap-4 pb-12">
              {(() => {
                const categoriesToFeature = [
                  '2x2-ceiling-tiles',
                  '3d-wall-panels',
                  'self-adhesive',
                  'jharukha'
                ];
                
                return categoriesToFeature.map((catId, idx) => {
                  const category = CATEGORIES.find(c => c.id === catId);
                  const categoryProducts = PRODUCTS.filter(p => p.category === catId);
                  const prodIndex = (catId.length + new Date().getDate()) % (categoryProducts.length || 1);
                  const product = categoryProducts[prodIndex] || categoryProducts[0];
                  
                  if (!product) return null;

                  const validVariants = (product.variants || []).filter(v => {
                    const isMockup = v.colorName?.toLowerCase().includes('mockup') || 
                                    v.colorName === '' || 
                                    v.colorName === '400' || 
                                    v.colorName?.toLowerCase() === product.id.toLowerCase();
                    return !isMockup;
                  });

                  const varietyIndex = product.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % (validVariants.length || 1);
                  const defaultVariant = validVariants[varietyIndex] || validVariants[0];
                  const displayImage = defaultVariant?.image || product.image;

                  return (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, scale: 0.98, x: 20 }}
                      whileInView={{ opacity: 1, scale: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className="luxury-scroll-item w-[75%] group"
                    >
                      <Link to={`/products/${product.slug}`} className="block">
                        <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F8F8F8] border border-gray-100 luxury-shadow mb-4 flex items-center justify-center">
                          <img
                            src={displayImage}
                            alt={product.name}
                            className="w-full h-full object-contain p-4"
                          />
                        </div>
                        <div className="px-1 text-center">
                          <h3 className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] group-hover:text-accent transition-colors duration-500">
                            {category?.title}
                          </h3>
                        </div>
                      </Link>
                    </motion.div>
                  );
                }).filter(Boolean);
              })()}
            </div>
          </div>
        </div>
      </Section>

      {/* Application Areas - Immersive Gallery */}
      <section className="snap-section-content bg-white border-t border-gray-100 py-16 md:py-24">
        <div className="container">
          <div className="mb-12 md:mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-4 text-primary">
              <span className="text-accent">Applications</span>
            </h2>
            <p className="text-base md:text-lg leading-relaxed text-secondary max-w-2xl mx-auto">Versatile solutions for every sector, tailored to your needs.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {/* Application Areas - Immersive Gallery */}
            {[
              { name: 'Residential', image: '/residential.webp' },
              { name: 'Commercial', image: '/Commercial.webp' },
              { name: 'Hospitality', image: '/Hospitality.webp' },
              { name: 'Photobooth', image: '/photobooth.webp' },
              { name: 'Film Sets', image: '/FilmSets.webp' },
              { name: 'Events', image: '/Events.webp' }
            ].map((app, idx) => (
              <Link
                key={idx}
                to={`/products?apps=${encodeURIComponent(app.name)}`}
                className="bg-white border border-gray-100 p-2 flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-500 rounded-3xl group shadow-sm overflow-hidden"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-2xl mb-3 bg-gray-50">
                  <img
                    src={app.image}
                    alt={app.name}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="px-2 pb-2 text-center">
                  <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-primary group-hover:text-accent transition-colors">
                    {app.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sampling Section */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-100">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-light mb-6 text-primary leading-tight">
                Request <span className="text-accent">Samples</span>
              </h2>
              <p className="text-lg text-secondary mb-8 leading-relaxed">
                Experience our products firsthand. Order sample tiles and panels to see the quality, texture, and finish before you buy.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-4 text-secondary">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-base">Samples available for qualified projects</span>
                </li>
                <li className="flex items-center gap-4 text-secondary">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-base">Fast delivery within 3-5 business days</span>
                </li>
                <li className="flex items-center gap-4 text-secondary">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-base">Expert guidance on product selection</span>
                </li>
              </ul>
              <Link to="/contact">
                <Button variant="primary" className="py-4 px-10 text-sm">Request Samples</Button>
              </Link>
            </div>
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop"
                alt="Product Samples"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Partner Programs: Dealers & Architects */}
      <section className="relative py-16 md:py-24 bg-black border-t border-gray-900 overflow-hidden">
        {/* Subtle branding gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(75,153,173,0.15)_0%,transparent_50%)] pointer-events-none"></div>

        {/* Animated stars background - Many smaller stars */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full animate-[ping_ease-in-out_infinite_both]"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: `${Math.random() * 2 + 0.5}px`,
                height: `${Math.random() * 2 + 0.5}px`,
                animationDuration: `${Math.random() * 3 + 2}s`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: Math.random() * 0.7 + 0.3,
              }}
            ></div>
          ))}
        </div>

        <div className="container relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-light mb-4 text-white">
              Partner <span className="text-accent">Programs</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Join our network of dealers and design professionals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
            {/* Become a Dealer */}
            <div className="relative bg-white/5 backdrop-blur-lg p-10 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/10 hover:border-white/20 transition-all duration-500 group overflow-hidden">
              {/* Branding gradient "sun ray" from top right */}
              <div className="absolute top-0 right-0 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_top_right,rgba(183, 241, 255, 0.4)_0%,rgba(75,153,173,0.1)_30%,transparent_70%)] pointer-events-none transform -translate-y-1/2 translate-x-1/4 group-hover:scale-110 transition-transform duration-700"></div>

              <div className="mb-8 flex items-center gap-6 relative z-10">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center p-3 group-hover:bg-white/10 transition-colors">
                  <img
                    src="/dealer-icon.webp"
                    alt="Dealer Icon"
                    className="w-full h-full object-contain filter brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {/* Fallback Icon Space */}
                  <Users className="w-8 h-8 text-white opacity-40 group-hover:opacity-60 transition-opacity" style={{ position: 'absolute' }} />
                </div>
                <h3 className="text-2xl md:text-3xl font-light text-white">Become a Dealer</h3>
              </div>
              <p className="text-gray-400 mb-8 leading-relaxed text-sm md:text-base relative z-10">
                Partner with India's leading decorative surfaces manufacturer. Enjoy exclusive pricing, marketing support, and priority access to new collections.
              </p>
              <Link to="/dealers" className="relative z-10 inline-block">
                <button className="px-10 py-4 bg-accent text-white font-bold text-xs md:text-sm uppercase tracking-widest rounded-full hover:bg-[#3d8395] transition-all shadow-xl hover:shadow-accent/30 hover:-translate-y-1">
                  Apply Now
                </button>
              </Link>
            </div>

            {/* Interior & Architects */}
            <div className="relative bg-white/5 backdrop-blur-lg p-10 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/10 hover:border-white/20 transition-all duration-500 group overflow-hidden">
              {/* Branding gradient "sun ray" from top right */}
              <div className="absolute top-0 right-0 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_top_right,rgba(75,153,173,0.4)_0%,rgba(75,153,173,0.1)_30%,transparent_70%)] pointer-events-none transform -translate-y-1/2 translate-x-1/4 group-hover:scale-110 transition-transform duration-700"></div>

              <div className="mb-8 flex items-center gap-6 relative z-10">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center p-3 group-hover:bg-white/10 transition-colors">
                  <img
                    src="/architect-icon.webp"
                    alt="Architect Icon"
                    className="w-full h-full object-contain filter brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {/* Fallback Icon Space */}
                  <Palette className="w-8 h-8 text-white opacity-40 group-hover:opacity-60 transition-opacity" style={{ position: 'absolute' }} />
                </div>
                <h3 className="text-2xl md:text-3xl font-light text-white">For Architects</h3>
              </div>
              <p className="text-gray-400 mb-8 leading-relaxed text-sm md:text-base relative z-10">
                Access our professional program for architects and interior designers. Get trade discounts, specification sheets, and dedicated support.
              </p>
              <Link to="/contact" className="relative z-10 inline-block">
                <button className="px-10 py-4 bg-accent text-white font-bold text-xs md:text-sm uppercase tracking-widest rounded-full hover:bg-[#3d8395] transition-all shadow-xl hover:shadow-accent/30 hover:-translate-y-1">
                  Join Program
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Select by Color */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-100">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-light mb-4 text-primary">
              Select by <span className="text-accent">Color</span>
            </h2>
            <p className="text-lg text-secondary max-w-2xl mx-auto">
              Find the perfect match for your interior palette
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10 max-w-5xl mx-auto px-4">
            {COLOR_PALETTE.map((item, idx) => (
              <Link
                key={idx}
                to={`/products?color=${item.name.toLowerCase().replace(/ /g, '-')}`}
                className="group flex flex-col items-center w-24 md:w-36"
              >
                <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)] group-hover:scale-105 group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.2)] transition-all duration-500 border border-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                <span className="mt-4 text-[10px] md:text-xs font-bold text-secondary uppercase tracking-[0.15em] text-center group-hover:text-accent transition-colors leading-tight">
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* YouTube Shorts */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-100">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-light mb-3 text-primary">
              Watch Our <span className="text-accent">Shorts</span>
            </h2>
            <p className="text-base md:text-lg text-secondary max-w-2xl mx-auto">
              Quick installation tips, design inspiration, and behind-the-scenes content
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto px-4 md:px-0">
            {YT_SHORTS.map((short) => (
              <button
                key={short.id}
                onClick={() => setActiveVideo(short.id)}
                className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-gray-900 group cursor-pointer shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-500 w-full text-left"
                aria-label={`Play ${short.title}`}
              >
                {/* Real YouTube thumbnail */}
                <img
                  src={`https://img.youtube.com/vi/${short.id}/hqdefault.jpg`}
                  alt={short.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://img.youtube.com/vi/${short.id}/0.jpg`; }}
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent group-hover:from-black/50 transition-all duration-500" />
                {/* YouTube Shorts branding badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-full px-2.5 py-1">
                  <svg viewBox="0 0 24 24" className="w-3 h-3 fill-red-500" xmlns="http://www.w3.org/2000/svg"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8z" /><polygon points="9.6,15.6 15.8,12 9.6,8.4" fill="white" /></svg>
                  <span className="text-white text-[9px] font-bold tracking-wide">Shorts</span>
                </div>
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/15 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-red-600 group-hover:scale-110 transition-all duration-300 shadow-xl border border-white/30">
                    <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                  </div>
                </div>
                {/* Title at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-white text-[10px] md:text-xs font-semibold leading-tight line-clamp-2 drop-shadow-md">{short.title}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <a href="https://www.youtube.com/@novadecorative/shorts" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:text-accent text-xs font-bold uppercase tracking-widest transition-colors border-b border-gray-200 pb-1 hover:border-accent">
              View All on YouTube <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* YouTube Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label="YouTube Shorts Player"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" />
          {/* Modal content */}
          <div
            className="relative z-10 w-full max-w-[320px] sm:max-w-[380px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute -top-10 right-0 text-white/80 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest"
              aria-label="Close video"
            >
              <span>Close</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
            {/* 9:16 Shorts iframe */}
            <div className="relative aspect-[9/16] w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title="YouTube Short"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* Download Brochure */}
      <section className="py-16 md:py-24 bg-white border-t border-gray-100">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-primary rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center gap-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="flex-shrink-0 w-full max-w-[280px] md:max-w-[380px] relative z-10 group">
                <div className="w-full aspect-square relative flex items-center justify-center transform group-hover:scale-105 transition-transform duration-700 ease-out">
                  <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <linearGradient id="cover1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#12353b" />
                        <stop offset="100%" stopColor="#0a1d20" />
                      </linearGradient>
                      <linearGradient id="cover1-accent" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4B99AD" />
                        <stop offset="100%" stopColor="#12353b" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#D4AF37" />
                        <stop offset="50%" stopColor="#FFF2CD" />
                        <stop offset="100%" stopColor="#997A15" />
                      </linearGradient>

                      <filter id="shadow-back" x="-20%" y="-20%" width="150%" height="150%">
                        <feDropShadow dx="-10" dy="15" stdDeviation="15" floodColor="#000" floodOpacity="0.5" />
                      </filter>
                      <filter id="shadow-front" x="-20%" y="-20%" width="150%" height="150%">
                        <feDropShadow dx="-15" dy="25" stdDeviation="25" floodColor="#000" floodOpacity="0.6" />
                      </filter>
                    </defs>

                    {/* Back Brochure */}
                    <g transform="translate(160, 40) rotate(12) scale(0.9)" filter="url(#shadow-back)" className="transition-transform duration-700 group-hover:translate-x-4 group-hover:-translate-y-2 group-hover:rotate-15">
                      {/* Base */}
                      <rect width="220" height="310" rx="4" fill="#f8fafc" />

                      {/* Dark overlay graphic */}
                      <path d="M 0 0 L 220 0 L 220 220 L 0 260 Z" fill="url(#cover1)" rx="4" />
                      <path d="M 0 0 L 220 0 L 220 220 L 0 260 Z" fill="url(#cover1-accent)" rx="4" opacity="0.6" />

                      {/* Decorative Gold Elements */}
                      <circle cx="170" cy="80" r="45" fill="none" stroke="url(#gold)" strokeWidth="1.5" opacity="0.6" />
                      <circle cx="170" cy="80" r="65" fill="none" stroke="url(#gold)" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />

                      {/* Spine detail */}
                      <path d="M 12 0 L 12 310" stroke="#e2e8f0" strokeWidth="1" />
                      <path d="M 14 0 L 14 310" stroke="#cbd5e1" strokeWidth="0.5" />

                      {/* Text Elements */}
                      <text x="30" y="50" fill="#fff" fontSize="10" fontWeight="bold" letterSpacing="4">TECHNICAL</text>
                      <text x="30" y="65" fill="#4B99AD" fontSize="10" fontWeight="bold" letterSpacing="4">SPECIFICATIONS</text>

                      <text x="30" y="150" fill="#fff" fontSize="28" fontFamily="Georgia, serif" fontStyle="italic">Volume 1</text>
                    </g>

                    {/* Front Brochure */}
                    <g transform="translate(60, 60) rotate(-8) scale(0.95)" filter="url(#shadow-front)" className="transition-transform duration-700 group-hover:-translate-x-4 group-hover:-rotate-12">
                      {/* Base/Pages */}
                      <rect width="230" height="320" rx="4" fill="#ffffff" />
                      {/* Right Edge Pages representation */}
                      <path d="M 224 5 L 230 10 L 230 315 L 224 320 Z" fill="#cbd5e1" />
                      <path d="M 221 2 L 227 7 L 227 317 L 221 320 Z" fill="#e2e8f0" />

                      {/* Cover Surface */}
                      <rect x="0" y="0" width="224" height="320" rx="4" fill="#ffffff" />

                      {/* Geometric Design overlaying the white cover */}
                      <path d="M 0 160 Q 110 140 224 190 L 224 320 L 0 320 Z" fill="url(#cover1)" />
                      <path d="M 0 180 Q 110 160 224 200 L 224 320 L 0 320 Z" fill="#4B99AD" opacity="0.95" />

                      {/* Subtle Spine */}
                      <rect x="0" y="0" width="16" height="320" fill="#000" opacity="0.03" />
                      <line x1="16" y1="0" x2="16" y2="320" stroke="#000" strokeWidth="1" opacity="0.1" />

                      {/* Nova Logo Construct */}
                      <g transform="translate(30, 60)">
                        <text x="0" y="0" fill="#12353b" fontSize="32" fontWeight="800" letterSpacing="1">N</text>
                        {/* The 'o' in Nova as a colorful circle */}
                        <circle cx="38" cy="-11" r="11" fill="transparent" stroke="#4B99AD" strokeWidth="3" />
                        <circle cx="38" cy="-11" r="11" fill="transparent" stroke="#e74c3c" strokeWidth="3" strokeDasharray="15 50" strokeDashoffset="5" />
                        <circle cx="38" cy="-11" r="11" fill="transparent" stroke="#f1c40f" strokeWidth="3" strokeDasharray="10 50" strokeDashoffset="25" />
                        <text x="56" y="0" fill="#12353b" fontSize="32" fontWeight="800" letterSpacing="1">VA</text>

                        <text x="2" y="18" fill="#64748b" fontSize="8" fontWeight="bold" letterSpacing="4">DECORATIVE</text>
                      </g>

                      <text x="30" y="120" fill="#12353b" fontSize="11" fontWeight="bold" letterSpacing="2">2026/27</text>

                      <text x="30" y="240" fill="#ffffff" fontSize="32" fontFamily="Georgia, serif">Product</text>
                      <text x="30" y="275" fill="#ffffff" fontSize="34" fontFamily="Georgia, serif" fontWeight="bold">Catalogue</text>

                      {/* Elegant Line */}
                      <line x1="30" y1="295" x2="80" y2="295" stroke="url(#gold)" strokeWidth="2.5" />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="text-center md:text-left flex-1 relative z-10">
                <h2 className="text-2xl md:text-4xl font-light mb-4 text-white">
                  Download Our <span className="text-accent">Brochure</span>
                </h2>
                <p className="text-white/80 mb-8 leading-relaxed text-lg">
                  Get our comprehensive product catalogue with specifications, finishes, and design inspiration for your next project.
                </p>
                <a href="/catalog.pdf" download>
                  <button className="py-3 px-8 bg-white text-primary rounded-full font-bold uppercase tracking-widest text-xs shadow-lg hover:bg-accent hover:text-white hover:shadow-accent/30 transition-all duration-300 transform hover:-translate-y-1 border border-white flex items-center gap-2">
                    <Download size={22} /> Download Brochure
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Advantages Section - Compact Split Layout */}
      <section className="py-12 md:py-16 bg-white border-t border-gray-100 overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left side: Content & 2x2 Grid */}
            <div className="order-2 lg:order-1">
              <div className="mb-6 md:mb-8">
                <h2 className="text-2xl md:text-4xl font-light mb-2 text-primary leading-tight">
                  Product <span className="text-accent">Advantages</span>
                </h2>
                <p className="text-sm md:text-base text-secondary leading-relaxed max-w-lg">
                  Engineering excellence for maximum durability, safety, and ease of maintenance.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Star, title: "Fire A Rated", desc: "Safety certified" },
                  { icon: Droplets, title: "Water Resistant", desc: "Moisture proof" },
                  { icon: Wind, title: "Dust Proof", desc: "Easy clean" },
                  { icon: Feather, title: "Light Weight", desc: "Easy install" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mb-3 group-hover:bg-accent/10 transition-colors shadow-sm border border-gray-50">
                      <item.icon className="w-5 h-5 text-secondary group-hover:text-accent transition-colors" />
                    </div>
                    <h3 className="text-base font-bold mb-1 text-primary">{item.title}</h3>
                    <p className="text-[10px] md:text-xs text-secondary leading-tight">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side: Compact Image Area */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-lg luxury-shadow group">
                <img
                  src="https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=2000&auto=format&fit=crop"
                  alt="Premium Interior Advantage"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent opacity-50"></div>

                {/* Compact Floating badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white shrink-0">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-xs tracking-wide uppercase">Fire 'A'  Rated</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="snap-section-content bg-white border-t border-gray-100 overflow-hidden">
        <div className="container relative">
          <div className="mb-10 md:mb-12 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-3 text-primary">
              Trusted by <span className="text-accent">Professionals</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-secondary">See what our customers have to say about us.</p>
          </div>

          {(() => {
            const col1 = [...TESTIMONIALS];
            const col2 = [...TESTIMONIALS].slice(15).concat([...TESTIMONIALS].slice(0, 15));
            const col3 = [...TESTIMONIALS].slice(30).concat([...TESTIMONIALS].slice(0, 30));

            return (
              <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[600px] overflow-hidden">
                <TestimonialsColumn
                  testimonials={[...col1, ...col1]}
                  duration={400}
                />
                <TestimonialsColumn
                  testimonials={[...col2, ...col2]}
                  className="hidden md:block"
                  duration={480}
                />
                <TestimonialsColumn
                  testimonials={[...col3, ...col3]}
                  className="hidden lg:block"
                  duration={450}
                />
              </div>
            );
          })()}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white text-center border-t border-gray-100 py-16 md:py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light mb-4 text-primary">Ready to <span className="text-accent">transform</span> your space?</h2>
            <p className="text-base md:text-lg text-secondary mb-8 leading-relaxed max-w-xl mx-auto">
              Download our comprehensive catalogue or get in touch with our team for a personalized quote.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <WhatsAppButton withArrow />
              <a href="/catalog.pdf" download><Button variant="secondary" className="py-3 px-6">Download Brochure</Button></a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;