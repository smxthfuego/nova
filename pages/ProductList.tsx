import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { PRODUCTS, CATEGORIES } from '../data';
import { Filter, ArrowRight, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const PRODUCTS_PER_PAGE = 12;

const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'all';
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const setSelectedCategory = (cat: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'all') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams);
  };

  // Reset page when category or search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  // Derived state for filtering
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    // Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    return result;
  }, [selectedCategory, searchQuery]);

  const totalVariantCount = useMemo(() => {
    const uniqueImages = new Set<string>();
    filteredProducts.forEach(p => {
      if (p.variants) {
        p.variants.forEach(v => {
          if (v.image) uniqueImages.add(v.image);
          if (v.images) v.images.forEach(img => uniqueImages.add(img));
        });
      } else if (p.image) {
        uniqueImages.add(p.image);
      }
    });
    return uniqueImages.size;
  }, [filteredProducts]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout>
      {/* Hero Section - Immersive Full Viewport */}
      <section className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src="/collections-hero-full.png"
            alt="Collections Background"
            className="w-full h-full object-cover object-center scale-[1.01]"
          />
          {/* Subtle Contrast Gradient for depth and text legibility */}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>
        </div>

        <div className="container relative z-10 text-center px-4 animate-fade-in">
          <div className="max-w-5xl mx-auto space-y-8">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-medium tracking-tight text-white drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
              Our <span className="text-secondary italic">Collections</span>
            </h1>
            <p className="text-xl md:text-3xl text-white/95 font-light leading-relaxed max-w-4xl mx-auto drop-shadow-lg">
              Architectural surface solutions that redefine the boundary between imagination and reality.
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* Products Section - Scrollable within viewport */}
      <section className="snap-section-content bg-white border-t border-gray-100">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

            {/* Mobile Filter Toggle */}
            <button
              className="lg:hidden flex items-center justify-center w-full py-3 border border-gray-200 font-bold uppercase text-xs rounded-xl text-primary"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={14} className="mr-2" /> Filters & Search
            </button>

            {/* Sidebar Filters */}
            <aside className={`w-full lg:w-64 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="lg:sticky lg:top-24 p-6 bg-white border border-gray-200 rounded-xl">

                {/* Search Bar */}
                <div className="mb-6 relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/5 shadow-sm text-primary placeholder-gray-400 transition-all"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                </div>

                <div className="mb-6">
                  <h3 className="font-bold text-xs uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 text-primary">Category</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={`block text-sm w-full text-left py-2 px-3 rounded-lg transition-colors ${selectedCategory === 'all' ? 'bg-gray-50 text-primary font-bold' : 'text-secondary hover:bg-gray-50'}`}
                    >
                      All Products
                    </button>
                    {CATEGORIES.filter(cat => !cat.hideFromSidebar).map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`block text-sm w-full text-left py-2 px-3 rounded-lg transition-colors ${selectedCategory === cat.id ? 'bg-gray-50 text-primary font-bold' : 'text-secondary hover:bg-gray-50'}`}
                      >
                        {cat.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mock Filters for demonstration */}
                <div>
                  <h3 className="font-bold text-xs uppercase tracking-widest mb-4 border-b border-gray-100 pb-2 text-primary">Application</h3>
                  <div className="space-y-2 text-sm text-secondary">
                    <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary border-gray-300" />
                      <span>Residential</span>
                    </label>
                    <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary border-gray-300" />
                      <span>Commercial</span>
                    </label>
                    <label className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary border-gray-300" />
                      <span>Hospitality</span>
                    </label>
                  </div>
                </div>
              </div>
            </aside>

            {/* Product Grid Area */}
            <div className="flex-grow">
              {/* Result Summary */}
              <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary/60">
                  Showing {totalVariantCount} Options across {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
                </span>

                {selectedCategory !== 'all' && (
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent/80 px-3 py-1 bg-accent/5 rounded-full">
                    {CATEGORIES.find(c => c.id === selectedCategory)?.title}
                  </span>
                )}
              </div>

              {filteredProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {paginatedProducts.map(product => (
                      <div key={product.id} className="group bg-white border border-gray-100 rounded-[1.5rem] p-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
                        <Link to={`/products/${product.slug}`} className="block relative aspect-square overflow-hidden bg-gray-100 rounded-2xl">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          {/* Glassmorphism Overlay */}
                          <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="px-5 py-2.5 bg-white/90 backdrop-blur-md rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">View</span>
                            </div>
                          </div>
                        </Link>

                        <div className="px-3 pb-2 pt-4 flex flex-col flex-grow">
                          <div className="mb-4">
                            <h3 className="text-base font-medium text-primary mb-1">{product.name}</h3>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-secondary/70">{product.category.replace('-', ' ')}</p>
                          </div>

                          <div className="mt-auto">
                            <a
                              href={`https://wa.me/15551234567?text=I am interested in ${product.name}`}
                              target="_blank"
                              rel="noreferrer"
                              className="block w-full py-3 bg-gray-50 border border-transparent rounded-xl text-center text-[10px] font-bold uppercase tracking-widest text-primary hover:bg-primary hover:text-white transition-all duration-300 group-hover:border-primary/10"
                            >
                              Enquire
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pagination Controls */}
                  {totalPages > 1 && (
                    <div className="mt-12 flex items-center justify-center gap-2">
                      <button
                        onClick={() => { setCurrentPage(prev => Math.max(1, prev - 1)); scrollToTop(); }}
                        disabled={currentPage === 1}
                        className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                      >
                        <ChevronLeft size={20} />
                      </button>

                      <div className="flex items-center gap-1">
                        {[...Array(totalPages)].map((_, i) => (
                          <button
                            key={i + 1}
                            onClick={() => { setCurrentPage(i + 1); scrollToTop(); }}
                            className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${currentPage === i + 1 ? 'bg-primary text-white shadow-lg' : 'hover:bg-gray-50 text-secondary border border-gray-200'}`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={() => { setCurrentPage(prev => Math.min(totalPages, prev + 1)); scrollToTop(); }}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-16 text-secondary bg-white border border-gray-100 rounded-xl">
                  <p className="text-base">{searchQuery ? `No products match "${searchQuery}"` : "No products found in this category."}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProductList;