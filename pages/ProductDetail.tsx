import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { PRODUCTS } from '../data';
import {
  ChevronRight,
  BookOpen,
  Layers,
  ShieldCheck,
  Droplets,
  Flame,
  Feather,
  Zap,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import WhatsAppButton from '../components/WhatsAppButton';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import { CATEGORIES } from '../data';
import { generateProductSEO, generateProductFAQ } from '../utils/seoHelpers';

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialColor = searchParams.get('color');

  const product = PRODUCTS.find(p => p.slug === slug);
  const [activeImage, setActiveImage] = useState('');
  const [activeColorName, setActiveColorName] = useState('');
  const [activeVariantImages, setActiveVariantImages] = useState<string[]>([]);
  const [calcWidth, setCalcWidth] = useState('');
  const [calcHeight, setCalcHeight] = useState('');


  useEffect(() => {
    if (product) {
      const variantToSet = initialColor 
        ? product.variants?.find(v => v.colorName === initialColor)
        : null;

      if (variantToSet && variantToSet.image) {
        setActiveImage(variantToSet.image);
        setActiveColorName(variantToSet.colorName);
        setActiveVariantImages(variantToSet.images || []);
      } else {
        // Fallback to product image or first valid variant image
        const fallbackImage = product.image || product.variants?.[0]?.image || '/placeholder.webp';
        setActiveImage(fallbackImage);
        setActiveColorName(product.colorName || 'Default');
        const initialVariant = product.variants?.find(v => v.image === product.image);
        setActiveVariantImages(initialVariant?.images || []);
      }
    }
  }, [product, initialColor]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F9F9F7] flex items-center justify-center">
        <p className="text-xl text-secondary font-light">Product not found.</p>
      </div>
    );
  }

  const isMockupImage = (img: string, color?: string) => {
    if (!img) return false;
    const fileName = img.split('/').pop()?.toLowerCase() || '';
    const colorNameLower = (color || '').toLowerCase().trim();
    const id = product.id.toLowerCase();
    
    return (
      fileName.includes('mockup') || 
      fileName.includes('mock up') || 
      fileName.includes('mock-up') ||
      colorNameLower.includes('mockup') ||
      colorNameLower === '' ||
      colorNameLower === '400' ||
      colorNameLower === 'default'
    );
  };

  const galleryImages = (product.variants || []).filter(v => !isMockupImage(v.image, v.colorName));
  const mockupGalleryImages = [
    ...(product.variants || []).filter(v => isMockupImage(v.image, v.colorName)).map(v => v.image),
    ...(product.extraImages || [])
  ];

  const thumbnails = galleryImages.length > 0
    ? galleryImages
    : [{ id: '1', colorName: product.colorName || 'Default', image: product.image }];

  const thumbnailsCount = galleryImages.length;
  const remaining = thumbnailsCount > 3 ? thumbnailsCount - 3 : 0;

  const w = parseFloat(calcWidth) || 0;
  const h = parseFloat(calcHeight) || 0;
  const areaSqFt = (w * h).toFixed(2);

  // Category-specific panel coverage (sq ft per panel)
  const getCoverageByCategory = (category: string): { coverage: number; panelSize: string; unit: string } => {
    switch (category) {
      case '3d-wall-panels':
        // 20x20 inch = (20/12) x (20/12) = 1.667 x 1.667 = 2.778 sq ft... but 20x20 inch = 400 sq in = 400/144 = 2.778 sq ft
        return { coverage: 2.778, panelSize: '20×20 Inch', unit: 'per panel' };
      case 'self-adhesive':
        // 20x20 inch = 2.778 sq ft per panel
        return { coverage: 2.778, panelSize: '20×20 Inch', unit: 'per panel' };
      case '2x2-ceiling-tiles':
        // 2x2 ft = 4 sq ft per panel
        return { coverage: 4.0, panelSize: '2×2 Ft', unit: 'per panel' };
      case 'decorative-wall-panels':
        // 2x2 ft = 4 sq ft per panel
        return { coverage: 4.0, panelSize: '2×2 Ft', unit: 'per panel' };
      case 'large-format':
        // 20x40 inch = (20/12) x (40/12) = 1.667 x 3.333 = 5.556 sq ft per panel
        return { coverage: 5.556, panelSize: '20×40 Inch', unit: 'per panel' };
      default:
        // fallback: use product spec size if available
        if (product.specs.size?.includes('20x40') || product.specs.size?.includes('20×40')) {
          return { coverage: 5.556, panelSize: '20×40 Inch', unit: 'per panel' };
        }
        if (product.specs.size?.includes('2ft') || product.specs.size?.includes('2x2') || product.specs.size?.includes('2×2')) {
          return { coverage: 4.0, panelSize: '2×2 Ft', unit: 'per panel' };
        }
        return { coverage: 2.778, panelSize: '20×20 Inch', unit: 'per panel' };
    }
  };

  const { coverage, panelSize, unit } = getCoverageByCategory(product.category);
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

  // Get category info for breadcrumbs and SEO
  const categoryInfo = CATEGORIES.find(c => c.id === product.category);
  const categoryTitle = categoryInfo?.title || product.category.replace(/-/g, ' ');

  // Generate advanced SEO using helpers
  const productSEO = generateProductSEO(
    product.name,
    product.category,
    activeColorName || 'Default',
    product.specs.material || 'Premium Material',
    product.specs.finish || 'Premium Finish',
    product.specs.size || 'Standard Size'
  );

  // Generate FAQ schema
  const faqSchema = generateProductFAQ(product.name, product.category);

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Products', path: '/products' },
    { label: categoryTitle, path: `/products?category=${product.category}` },
    { label: product.name },
  ];

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <SEO
        title={productSEO.title}
        description={productSEO.description}
        keywords={productSEO.keywords}
        canonicalUrl={`/products/${product.slug}`}
        ogImage={activeImage}
        ogType="product"
        productSchema={{
          name: product.name,
          image: activeImage,
          description: product.description,
          brand: 'Nova Decorative',
          category: categoryTitle,
          offers: {
            availability: 'InStock',
            url: `/products/${product.slug}`,
          },
        }}
      />
      {/* FAQ Schema */}
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
      <Navbar />
      <div className="h-[70px] lg:h-[88px] w-full flex-shrink-0" />

      {/* ── HERO: Split Layout ── */}
      <section className="relative w-full border-b border-gray-100">
        {/* ── BREADCRUMBS (Absolute positioned) ── */}
        <div className="absolute top-6 left-6 lg:left-20 z-20">
          <Breadcrumbs items={breadcrumbItems} />
        </div>
        
        {/* Split Background (Now consistent white) */}
        <div className="absolute inset-y-0 left-0 w-1/2 bg-white z-0 hidden lg:block" />

        <div className="relative z-10 max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2">

          {/* ── LEFT: Image & Thumbnails ── */}
          <div className="px-6 lg:px-20 pt-28 lg:pt-36 pb-12 flex flex-col items-center lg:min-h-[calc(100vh-120px)] justify-start">

            {/* Main Image - Square format */}
            <div className="w-full max-w-[420px] aspect-square overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] group cursor-zoom-in relative bg-white border border-gray-100/50">
              {activeImage ? (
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
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                  <p className="text-secondary/40 text-sm">No image available</p>
                </div>
              )}
            </div>

            {/* Gallery Thumbnails */}
            {(activeVariantImages.length > 0 || mockupGalleryImages.length > 0) && (
              <div className="flex justify-center flex-wrap gap-3 mt-4">
                {[
                  activeImage, 
                  ...activeVariantImages.filter(img => img && img !== activeImage),
                  ...mockupGalleryImages.filter(img => img && img !== activeImage)
                ].filter(Boolean).slice(0, 6).map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => img && setActiveImage(img)}
                    className={`w-16 h-16 overflow-hidden border-2 transition-all ${activeImage === img ? 'border-primary shadow-md scale-105' : 'border-gray-100 opacity-60 hover:opacity-100'
                      }`}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            
            {/* Disclaimer Note */}
            <div className="mt-8 max-w-[420px] text-center">
              <div className="inline-flex items-start gap-3 p-4 rounded-2xl bg-[#F9F9F7] border border-gray-100">
                <AlertCircle size={14} className="text-secondary/40 mt-0.5 flex-shrink-0" />
                <p className="text-[10px] text-secondary/60 leading-relaxed font-medium italic">
                  Note: The actual product color may differ slightly from the product photo you see because each laptop and mobile screen may show slight variations.
                </p>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Product Info ── */}
          <div className="px-6 lg:px-24 py-6 lg:py-8 flex flex-col justify-center bg-white lg:min-h-[calc(100vh-120px)]">
            <div className="w-full max-w-[500px]">

              {/* Category Pill & Counter */}
              <div className="mb-4 flex items-center justify-between">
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

              {/* Colour Swatches - Square format */}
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
                        className={`relative w-full aspect-square overflow-hidden transition-all duration-300 border-[2px] shadow-sm ${activeColorName === variant.colorName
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
                  { label: 'Thickness', value: product.specs.thickness },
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

              <div className="space-y-3">
                {/* WhatsApp CTA */}
                <WhatsAppButton 
                  message={`*🌟 NEW PRODUCT ENQUIRY 🌟*\n\n*Product:* ${product.name}\n\n_Sent from Nova Decorative Website_`}
                  label="Enquire Now"
                />

                {/* Secondary row */}
                <div className="flex flex-wrap gap-4">
                  {(() => {
                    let brochureUrl = '';
                    
                    // Determine brochure URL based on category
                    if (product.category === 'large-format') {
                      brochureUrl = 'https://drive.google.com/file/d/1SPLEJ7iSTNXqKM-EPjrUAmjF1p7Aly6j/view?usp=drive_link';
                    } else if (product.category === '2x2-ceiling-tiles' || product.category === 'decorative-wall-panels') {
                      brochureUrl = 'https://drive.google.com/file/d/1xXh5FZQfZ2I4ZvTTHDExKEB-myUPRDxT/view';
                    } else if (product.category === '3d-wall-panels') {
                      brochureUrl = 'https://drive.google.com/file/d/1c1KybgtjKI0NfgpcnCYq3PJ7hZ2TsNu3/view';
                    } else if (product.category === 'self-adhesive') {
                      brochureUrl = 'https://drive.google.com/file/d/13rmnZjeWYooXMo4PnmWAQ4XIiBXIDDWi/view';
                    }

                    return brochureUrl ? (
                      <a
                        href={brochureUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 border border-gray-200 px-8 py-3.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary hover:bg-[#F9F9F7] hover:border-gray-300 hover:text-primary transition-all duration-200"
                      >
                        <BookOpen size={14} />
                        <span>Brochure</span>
                      </a>
                    ) : (
                      <button className="flex items-center justify-center gap-2 border border-gray-200 px-8 py-3.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary hover:bg-[#F9F9F7] hover:border-gray-300 hover:text-primary transition-all duration-200">
                        <BookOpen size={14} />
                        <span>Brochure</span>
                      </button>
                    );
                  })()}
                  <a
                    href="https://drive.google.com/file/d/1n2M4UX4atY8qUHBiUEzj3UT713VjWhMa/view"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-gray-200 px-8 py-3.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary hover:bg-[#F9F9F7] hover:border-gray-300 hover:text-primary transition-all duration-200"
                  >
                    <Layers size={14} />
                    <span>Install Guide</span>
                  </a>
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
                      href={`https://wa.me/919558011107?text=${encodeURIComponent(`*🌟 NEW PROJECT ESTIMATION 🌟*\n\n*Product:* ${product.name}\n*Coverage:* ${areaSqFt} sq.ft\n*Dimensions:* ${calcWidth}x${calcHeight} ft\n*Panels:* ${panelsEstimated} pcs\n\n_Sent from Nova Decorative Website_`)}`}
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
                    Based on {panelSize} panels · {coverage.toFixed(3)} sq.ft coverage {unit}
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
                <div className="aspect-square bg-[#F9F9F7] overflow-hidden mb-5 relative shadow-sm border border-gray-50 group-hover:shadow-md transition-all duration-500">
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
          <WhatsAppButton withArrow />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetail;