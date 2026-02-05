import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Button } from '../components/UI';
import { PRODUCTS } from '../data';
import { Download, Info, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState('');

  // Initialize active image when product loads
  useEffect(() => {
    if (product) setActiveImage(product.image);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-xl text-gray-500 font-light">Product not found.</p>
      </div>
    );
  }

  // Mock gallery images (in a real app, these would come from the product data)
  const galleryImages = [
    product.image,
    `https://picsum.photos/seed/${product.id}1/800/800`,
    `https://picsum.photos/seed/${product.id}2/800/800`,
    `https://picsum.photos/seed/${product.id}3/800/800`,
  ];

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden font-sans">
      {/* Navbar - Sticky or Fixed */}
      <div className="flex-shrink-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <Navbar />
      </div>

      {/* Main Content Split - Fits remaining height */}
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 h-full overflow-hidden">

        {/* LEFT: Immersive Image Gallery - Perfectly Centered */}
        <div className="h-full relative bg-white flex flex-col justify-start lg:justify-center items-center p-6 md:p-12 lg:p-10 lg:pt-32 overflow-hidden">

          <div className="w-full max-w-lg flex flex-col gap-8 md:gap-10">
            {/* Main Image Container */}
            <div className="relative w-full aspect-square rounded-[24px] overflow-hidden shadow-[0_20px_40px_-10px_rgba(18,53,59,0.08)] bg-white group border border-white/50">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={activeImage}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0.8, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </AnimatePresence>
            </div>

            {/* Floating Thumbnail Row */}
            <div className="flex justify-center gap-3">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-16 h-16 rounded-xl overflow-hidden transition-all duration-300 ease-out border-2 ${activeImage === img ? 'opacity-100 scale-105 border-primary shadow-md' : 'opacity-60 hover:opacity-100 hover:scale-105 border-transparent'}`}
                >
                  <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Product Details - Vertically Centered */}
        <div className="h-full bg-white p-8 lg:p-20 flex flex-col justify-center relative shadow-[-10px_0_30px_rgba(18,53,59,0.02)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-md mx-auto w-full"
          >
            {/* Category Breadcrumb */}
            <div className="mb-6">
              <span className="inline-block px-4 py-1.5 bg-accent/5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-accent border border-accent/10">
                {product.category.replace('-', ' ')}
              </span>
            </div>

            {/* Title & Description */}
            <h1 className="text-3xl lg:text-5xl font-light text-primary mb-6 tracking-tight leading-[1.1]">
              {product.name}
            </h1>
            <p className="text-secondary text-base lg:text-lg leading-relaxed font-light mb-10 border-l-2 border-accent pl-6">
              {product.description}
            </p>

            {/* Specifications Grid */}
            <div className="grid grid-cols-2 gap-y-8 gap-x-8 mb-12">
              {[
                { label: 'Material', value: product.specs.material },
                { label: 'Finish', value: product.specs.finish },
                { label: 'Size', value: product.specs.size },
                { label: 'Deep', value: product.specs.thickness }
              ].map((spec) => (
                <div key={spec.label}>
                  <h4 className="text-[10px] uppercase tracking-widest text-secondary/60 mb-2 font-bold">{spec.label}</h4>
                  <p className="text-primary font-medium text-sm md:text-base border-b border-gray-100 pb-2">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="space-y-4">

              <a
                href={`https://wa.me/916352711793?text=Enquiry%20for%20${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#25D366]/20 w-full group relative overflow-hidden"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {/* Flashlight Reflection Effect */}
                <div className="absolute inset-0 -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] w-full h-full z-10 pointer-events-none"></div>

                <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current relative z-20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span className="relative z-20">Enquire Now</span>
              </a>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-4 rounded-[24px] border border-gray-200 text-xs font-bold uppercase tracking-wider text-secondary hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 bg-transparent">
                  <Download size={16} /> Spec Sheet
                </button>
                <button className="flex items-center justify-center gap-2 py-4 rounded-[24px] border border-gray-200 text-xs font-bold uppercase tracking-wider text-secondary hover:bg-primary hover:border-primary hover:text-white transition-all duration-300 bg-transparent">
                  <Info size={16} /> Install Guide
                </button>
              </div>
            </div>

          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;