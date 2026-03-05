import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { PRODUCTS } from '../data';
import {
  ArrowLeft,
  ChevronRight,
  Download,
  Layers,
  Search,
  ShieldCheck,
  Droplets,
  Flame,
  Feather,
  Zap,
  BadgeCheck,
  Leaf,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find(p => p.slug === slug);
  const [activeImage, setActiveImage] = useState('');
  const [activeColorName, setActiveColorName] = useState('');
  const [activeVariantImages, setActiveVariantImages] = useState<string[]>([]);
  const [calcWidth, setCalcWidth] = useState('');
  const [calcHeight, setCalcHeight] = useState('');

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | Nova Decorative - Premium Interior Panels`;
    }
  }, [product]);

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setActiveColorName(product.colorName || 'Default');
      // Set initial variant images
      const initialVariant = product.variants?.find(v => v.image === product.image);
      setActiveVariantImages(initialVariant?.images || []);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F9F9F7] flex items-center justify-center">
        <p className="text-xl text-secondary font-light">Product not found.</p>
      </div>
    );
  }

  const galleryImages = product.variants?.length
    ? product.variants
    : [{ id: '1', colorName: product.colorName || 'Default', image: product.image }];

  const thumbnails = galleryImages.slice(0, 3);
  const remaining = galleryImages.length - 3;

  const w = parseFloat(calcWidth) || 0;
  const h = parseFloat(calcHeight) || 0;
  const areaSqFt = (w * h).toFixed(2);

  const getPanelCoverage = (size: string) => {
    if (size.includes('500mm')) return 2.69;
    if (size.includes('600mm')) return 3.87;
    if (size.includes('20x40')) return 5.55;
    if (size.includes('2ft')) return 4.0;
    return 1;
  };

  const coverage = getPanelCoverage(product.specs.size);
  const panelsEstimated = w * h > 0 ? Math.ceil((w * h) / coverage) : 0;

  // Filter related products
  const relatedProducts = PRODUCTS
    .filter(p => p.category === product.category && p.slug !== product.slug)
    .sort(() => 0.5 - Math.random()) // Shuffle
    .slice(0, 4); // Take 4 items

  const featureItems = [
    {
      icon: <Droplets size={28} className="text-accent" />,
      label: 'Water Resistant',
      desc: 'Advanced surface treatment ensures zero absorption, ideal for high-humidity environments.',
    },
    {
      icon: <Flame size={28} className="text-accent" />,
      label: 'Fire Rated',
      desc: 'Engineered for natural flame retardancy, meeting international safety standards.',
    },
    {
      icon: <Feather size={28} className="text-accent" />,
      label: 'Lightweight',
      desc: 'Minimal wall stress with a high strength-to-weight ratio for easy handling.',
    },
    {
      icon: <Zap size={28} className="text-accent" />,
      label: 'Rapid Install',
      desc: 'Interlocking system allows seamless installation over any flat surface in half the time.',
    },
  ];

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <Navbar />
      <div className="h-[70px] lg:h-[88px] w-full flex-shrink-0" />

      {/* ── HERO: Split Layout ── */}
      <section className="relative w-full border-b border-gray-100">
        {/* Split Background (Now consistent white) */}
        <div className="absolute inset-y-0 left-0 w-1/2 bg-white z-0 hidden lg:block" />

        <div className="relative z-10 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2">

          {/* ── LEFT: Image & Thumbnails ── */}
          <div className="px-6 lg:px-20 py-6 lg:py-8 flex flex-col justify-center items-center lg:min-h-[calc(100vh-120px)]">

            {/* Main Image - Reduced size to fit swatches without scrolling */}
            <div className="w-full max-w-[420px] aspect-square rounded-[32px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] group cursor-zoom-in relative bg-white border border-gray-100/50">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={activeImage}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>
            </div>

            {/* Sub-images for the active variant */}
            {activeVariantImages.length > 0 && (
              <div className="flex justify-center gap-3 mt-4">
                {[activeImage, ...activeVariantImages.filter(img => img !== activeImage)].slice(0, 4).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-16 rounded-2xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-primary shadow-md scale-105' : 'border-gray-100 opacity-60 hover:opacity-100'
                      }`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── RIGHT: Product Info ── */}
          <div className="px-6 lg:px-24 py-6 lg:py-8 flex flex-col justify-center bg-white lg:min-h-[calc(100vh-120px)]">
            <div className="w-full max-w-[500px]">

              {/* Category Pill */}
              <div className="mb-4">
                <span className="inline-flex items-center px-4 py-2 bg-[#F0F7F9] text-accent text-[8px] font-bold uppercase tracking-[0.2em] rounded-full">
                  {product.category.replace(/-/g, ' ')}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl lg:text-4xl 2xl:text-[42px] text-primary leading-[1.1] mb-3 tracking-tight">
                {product.name}
              </h1>

              {/* Color Name Badge (Optional indicator) */}
              {galleryImages.length > 1 && (
                <div className="mb-3">
                  <span className="inline-flex items-center gap-2 text-primary font-medium text-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                    {activeColorName}
                  </span>
                </div>
              )}

              {/* Description w/ Left Border */}
              <div className="border-l-[3px] border-gray-200 pl-4 mb-5">
                <p className="text-secondary text-sm leading-relaxed font-normal">
                  {product.description}
                </p>
              </div>

              {/* Colour Swatches (Moved here) */}
              {galleryImages.length > 1 && (
                <div className="mb-6">
                  <div className="grid grid-cols-7 gap-1.5 sm:gap-2 w-full">
                    {galleryImages.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => {
                          setActiveImage(variant.image);
                          setActiveColorName(variant.colorName);
                          setActiveVariantImages(variant.images || []);
                        }}
                        title={variant.colorName}
                        className={`relative w-full aspect-square rounded-[8px] overflow-hidden transition-all duration-300 border-[2px] shadow-sm ${activeColorName === variant.colorName
                          ? 'border-primary/30 scale-105 opacity-100'
                          : 'border-transparent hover:border-primary/10 opacity-70 hover:opacity-100 hover:scale-105'
                          }`}
                      >
                        <img src={variant.image} alt={variant.colorName} className="w-full h-full object-contain bg-white" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-6">
                {[
                  { label: 'Material', value: product.specs.material },
                  { label: 'Finish', value: product.specs.finish },
                  { label: 'Size', value: product.specs.size },
                  { label: 'Pattern Size', value: product.specs.patternSize },
                  { label: 'Deep', value: product.specs.thickness },
                ].filter(s => s.value).map((spec, i) => (
                  <div key={spec.label} className="border-b border-gray-100 pb-2">
                    <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-secondary/50 mb-1">
                      {spec.label}
                    </p>
                    <p className="text-[13px] font-semibold text-primary">{spec.value}</p>
                  </div>
                ))}
              </div>

              {/* Applications Section */}
              {product.applications && product.applications.length > 0 && (
                <div className="mb-6">
                  <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-secondary/50 mb-2">Ideal For</p>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span key={app} className="px-3 py-1 bg-gray-50 text-secondary text-[10px] font-medium rounded-full border border-gray-100">
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="space-y-3">
                {/* WhatsApp CTA (Pill shape) */}
                <a
                  href={`https://wa.me/916352711793?text=Enquiry%20for%20${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-3 w-fit bg-[#25D366] hover:bg-[#128C7E] text-white px-10 py-3.5 rounded-full font-bold text-[11px] uppercase tracking-[0.1em] transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#25D366]/20 overflow-hidden"
                >
                  <div className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] w-full h-full z-10 pointer-events-none" />
                  <svg viewBox="0 0 24 24" className="h-[20px] w-[20px] fill-current relative z-20 flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652a11.99 11.99 0 005.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896a11.817 11.817 0 00-3.48-8.45zM12.045 21.785h-.005a9.96 9.96 0 01-5.031-1.366l-.361-.214-3.741.975.999-3.648-.235-.374a9.831 9.831 0 01-1.516-5.26C2.158 6.41 6.579 2 12.05 2c2.636 0 5.112 1.022 6.977 2.877a9.817 9.817 0 012.89 6.985c-.004 5.462-4.426 9.923-9.872 9.923zm5.415-7.428c-.297-.149-1.758-.867-2.031-.967-.272-.099-.47-.148-.669.149-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.019-.457.13-.606.134-.133.297-.347.446-.52.149-.174.199-.298.298-.497.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01a1.09 1.09 0 00-.793.372c-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.078 4.487.709.307 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  </svg>
                  <span className="relative z-20">Enquire Now</span>
                </a>

                {/* Secondary row */}
                <div className="flex flex-wrap gap-4">
                  <button className="flex items-center justify-center gap-2 border border-gray-200 px-8 py-3.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary hover:bg-[#F9F9F7] hover:border-gray-300 hover:text-primary transition-all duration-200">
                    <Download size={14} />
                    <span>Spec Sheet</span>
                  </button>
                  <button className="flex items-center justify-center gap-2 border border-gray-200 px-8 py-3.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary hover:bg-[#F9F9F7] hover:border-gray-300 hover:text-primary transition-all duration-200">
                    <Layers size={14} />
                    <span>Install Guide</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ── SECTION 2: Calculator + Features ── */}
      <section className="bg-[#ffffff] py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">

            {/* LEFT: Estimation Calculator */}
            <div className="w-full">
              <div className="max-w-md">
                <h2 className="text-3xl text-primary mb-3 tracking-tight">Project Estimation</h2>
                <p className="text-sm text-secondary mb-10 leading-relaxed font-normal">
                  Input your wall dimensions to calculate the required coverage.  <br /> We recommend including a 10% allowance for cuts and wastage.
                </p>

                <div className="space-y-8 ">
                  {/* Width + Height Inputs */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="relative pt-2">
                      <label className="absolute -top-0 left-0 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                        Width ( FT )
                      </label>
                      <input
                        type="number"
                        value={calcWidth}
                        onChange={(e) => setCalcWidth(e.target.value)}
                        placeholder="0"
                        className="w-full border-0 border-b border-gray-200 focus:ring-0 focus:border-primary pt-4 pb-3 text-xl text-primary font-light bg-transparent outline-none transition-colors"
                        style={{ WebkitAppearance: 'none' }}
                      />
                    </div>
                    <div className="relative pt-2">
                      <label className="absolute -top-0 left-0 text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                        Height ( FT )
                      </label>
                      <input
                        type="number"
                        value={calcHeight}
                        onChange={(e) => setCalcHeight(e.target.value)}
                        placeholder="0"
                        className="w-full border-0 border-b border-gray-200 focus:ring-0 focus:border-primary pt-4 pb-3 text-xl text-primary font-light bg-transparent outline-none transition-colors"
                        style={{ WebkitAppearance: 'none' }}
                      />
                    </div>
                  </div>

                  {/* Results Box */}
                  <div className="bg-[#F9F9F7] p-7 flex justify-between items-end rounded-[20px]">
                    <div>
                      <p className="text-[9px]  font-bold uppercase tracking-[0.2em] text-secondary/50 mb-1.5">
                        Total Coverage
                      </p>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-5xl font-light text-primary">{areaSqFt}</span>
                        <span className="text-sm text-secondary font-semibold">SQ.FT</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-secondary/50 mb-1.5">
                        Est. Panels
                      </p>
                      <span className="text-3xl font-light text-primary">{panelsEstimated}</span>
                    </div>
                  </div>

                  {/* Send Quote */}
                  <div className="flex justify-center">
                    <a
                      href={`https://wa.me/916352711793?text=Enquiry%20for%20${encodeURIComponent(product.name)}%20-%20${areaSqFt}%20sq.ft%20(${calcWidth}x${calcHeight}ft,%20${panelsEstimated}%20panels)`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex items-center justify-center gap-3 w-fit bg-[#25D366] hover:bg-[#128C7E] text-white px-12 py-4 rounded-[20px] font-bold text-[12px] uppercase tracking-[0.1em] transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-[#25D366]/20 overflow-hidden"
                    >
                      <div className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] w-full h-full z-10 pointer-events-none" />
                      <span className="relative z-20">Send Quote Request</span>
                      <ArrowRight size={14} className="relative z-20 group-hover:translate-x-1 transition-transform duration-200" />
                    </a>
                  </div>

                  <p className="text-[9px] text-secondary/40 text-center font-medium uppercase tracking-wider">
                    Based on {product.specs.size} panels · {coverage} sq.ft coverage each
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 gap-x-12">
              {featureItems.map((item, i) => (
                <div key={i} className="space-y-4">
                  {item.icon}
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary">{item.label}</h3>
                  <p className="text-xs text-secondary leading-relaxed font-normal">{item.desc}</p>
                </div>
              ))}

              {/* Product-specific features from data */}
              {product.features && product.features.length > 0 && product.features.map((feat, i) => (
                <div key={`feat-${i}`} className="flex items-start gap-3">
                  <ShieldCheck size={18} className="text-accent mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-semibold text-primary">{feat}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION 3: Related Products ── */}
      {relatedProducts.length > 0 && (
        <section className="py-24 max-w-[1440px] mx-auto w-full px-6 lg:px-12 border-t border-gray-100">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent mb-4 block">
                Related Collection
              </span>
              <h2 className="text-4xl lg:text-5xl text-primary tracking-tight font-light italic">
                You May Also Like
              </h2>
            </div>
            <Link
              to={`/products?category=${product.category}`}
              className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors"
            >
              View Full Category
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <Link
                key={p.slug}
                to={`/products/${p.slug}`}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="group flex flex-col"
              >
                <div className="aspect-[4/5] bg-[#F9F9F7] rounded-[24px] overflow-hidden mb-5 relative shadow-sm border border-gray-50 group-hover:shadow-md transition-all duration-500">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-contain bg-white group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                    {p.category.replace(/-/g, ' ')}
                  </p>
                  <h3 className="text-lg text-primary font-medium group-hover:text-accent transition-colors">
                    {p.name}
                  </h3>
                  <div className="flex items-center gap-1.5 pt-2">
                    <span className="text-[10px] font-bold text-secondary tracking-widest uppercase">Explore Details</span>
                    <ArrowRight size={12} className="text-secondary group-hover:translate-x-1 group-hover:text-accent transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── SECTION 4: Sample CTA ── */}
      <section className="py-24 max-w-[1100px] mx-auto w-full px-6 border-t border-gray-100 text-center">
        <h3 className="text-3xl mb-5 text-primary tracking-tight">Experience the Quality First-Hand</h3>
        <p className="text-secondary mb-10 font-normal max-w-xl mx-auto text-sm leading-relaxed">
          Our physical samples allow you to appreciate the texture, weight, and true color of our premium panels before finalising your design.
        </p>
        <div className="flex justify-center">
          <a
            href={`https://wa.me/916352711793?text=${encodeURIComponent("Hello Nova Decorative! 🏢 I'm interested in your premium interior panels and would like to explore your latest collection. ✨ Kindly share more information. 📁")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-12 py-4 bg-primary text-white text-[12px] font-bold uppercase tracking-[0.1em] rounded-[20px] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <span className="relative z-10 flex items-center gap-3">
              Enquire Now
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetail;