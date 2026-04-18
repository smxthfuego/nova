import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { PRODUCTS, CATEGORIES } from '../data';
import { Filter, ArrowRight, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import SEO from '../components/SEO';
import { generateCategorySEO } from '../utils/seoHelpers';

const PRODUCTS_PER_PAGE = 12;

const HERO_IMAGES = ['/1.jpg', '/2.jpg', '/3.jpg', '/4.jpg'];

const ProductList = () => {
  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setHeroSlide(p => (p + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(t);
  }, []);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('q') || '';
  const selectedColors = useMemo(() => searchParams.get('colors')?.split(',') || [], [searchParams]);
  const colorPrefix = searchParams.get('colorPrefix') || '';
  const colorExcludePrefix = searchParams.get('colorExcludePrefix') || '';
  const multicolorMode = searchParams.get('multicolor') === 'true';
  const selectedSizes = useMemo(() => searchParams.get('sizes')?.split(',').filter(Boolean) || [], [searchParams]);
  const selectedDepths = useMemo(() => searchParams.get('depths')?.split(',').filter(Boolean) || [], [searchParams]);
  const selectedApps = useMemo(() => searchParams.get('apps')?.split(',').filter(Boolean) || [], [searchParams]);

  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Correctly extract unique filter options based on the available products in the current category
  const filterCriteria = useMemo(() => {
    const productsInCat = selectedCategory === 'all' 
      ? PRODUCTS 
      : PRODUCTS.filter(p => p.category === selectedCategory);

    const colors = new Set<string>();
    const sizes = new Set<string>();
    const depths = new Set<string>();
    const apps = new Set<string>();

    productsInCat.forEach(p => {
      if (p.specs?.size) sizes.add(p.specs.size);
      if (p.specs?.thickness) depths.add(p.specs.thickness);
      if (p.applications) p.applications.forEach(a => apps.add(a));
      if (p.variants) {
        p.variants.forEach(v => {
          const isMockup = v.colorName?.toLowerCase().includes('mockup') || 
                          v.colorName === '' || 
                          v.colorName === '400' || 
                          v.colorName?.toLowerCase() === p.id.toLowerCase() ||
                          (v.image && v.image.split('/').pop()?.toLowerCase() === `${p.id.toLowerCase()}.webp`);
          if (v.colorName && !isMockup) {
            colors.add(v.colorName);
          }
        });
      } else if (p.colorName) {
        const isMockup = p.colorName.toLowerCase().includes('mockup') || 
                        p.colorName === '' || 
                        p.colorName === '400' || 
                        p.colorName.toLowerCase() === p.id.toLowerCase() ||
                        (p.image && p.image.split('/').pop()?.toLowerCase() === `${p.id.toLowerCase()}.webp`);
        if (!isMockup) colors.add(p.colorName);
      }
    });

    return {
      colors: Array.from(colors).sort(),
      sizes: Array.from(sizes).sort(),
      depths: Array.from(depths).sort(),
      apps: Array.from(apps).sort(),
    };
  }, [selectedCategory]);

  const updateFilters = (key: string, values: string[]) => {
    const newParams = new URLSearchParams(searchParams);
    if (values.length > 0) {
      newParams.set(key, values.join(','));
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const toggleFilter = (list: string[], key: string, item: string) => {
    if (list.includes(item)) {
      updateFilters(key, list.filter(i => i !== item));
    } else {
      updateFilters(key, [...list, item]);
    }
  };

  const setSearchQuery = (q: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (q) {
      newParams.set('q', q);
    } else {
      newParams.delete('q');
    }
    setSearchParams(newParams);
  };

  const setSelectedCategory = (cat: string) => {
    const newParams = new URLSearchParams(); // Reset all other filters when changing category majorly? 
    // Or just change category and keep others? User said "UX is hard". Usually changing category might reset others.
    if (cat === 'all') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams);
  };

  // Reset page when criteria change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, selectedColors, selectedSizes, selectedDepths, selectedApps]);

  // Derived state for filtering
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    // Special case: Multicolor mode shows ALL products from ALL categories
    if (multicolorMode) {
      // Skip all filters, just randomize and return all products
      return [...result].sort(() => Math.random() - 0.5);
    }

    // Filter by Category (support multiple categories separated by comma)
    if (selectedCategory !== 'all') {
      const categories = selectedCategory.split(',').map(c => c.trim());
      result = result.filter(p => categories.includes(p.category));
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    // Filter by Color Prefix (e.g., "Antique" matches "Antique Brass", "Antique Gold", etc.)
    // Only show products where the main/default color starts with the prefix
    if (colorPrefix) {
      result = result.filter(p => p.colorName?.startsWith(colorPrefix));
    }

    // Filter by Colors (pattern match - includes any color that contains the selected color name)
    // But excludes colors that start with the colorExcludePrefix (e.g., exclude "Antique" colors)
    if (selectedColors.length > 0) {
      result = result.filter(p => {
        const productColors = p.variants 
          ? p.variants.map(v => v.colorName) 
          : [p.colorName];
        // Check if any product color contains any of the selected colors
        // AND does not start with the exclude prefix
        return selectedColors.some(sc => 
          productColors.some(pc => 
            pc?.includes(sc) && 
            (!colorExcludePrefix || !pc?.startsWith(colorExcludePrefix))
          )
        );
      });
    }

    // Filter by Sizes
    if (selectedSizes.length > 0) {
      result = result.filter(p => selectedSizes.includes(p.specs?.size));
    }

    // Filter by Depths
    if (selectedDepths.length > 0) {
      result = result.filter(p => selectedDepths.includes(p.specs?.thickness));
    }

    // Filter by Applications
    if (selectedApps.length > 0) {
      result = result.filter(p => 
        p.applications && selectedApps.some(sa => p.applications.includes(sa))
      );
    }

    // Randomize products when:
    // 1. Multiple categories are selected (for Pastel Series)
    // 2. Using colorPrefix (for Antique Series)
    // 3. Multiple colors are selected (for Metallic Series)
    // 4. Single color selected across all categories (for Pearl White Series)
    if ((selectedCategory !== 'all' && selectedCategory.includes(',')) || 
        colorPrefix || 
        selectedColors.length > 1 ||
        (selectedColors.length === 1 && selectedCategory === 'all')) {
      result = [...result].sort(() => Math.random() - 0.5);
    }

    return result;
  }, [selectedCategory, searchQuery, selectedColors, colorPrefix, colorExcludePrefix, multicolorMode, selectedSizes, selectedDepths, selectedApps]);

  const totalVariantCount = useMemo(() => {
    let count = 0;
    filteredProducts.forEach(p => {
      if (p.variants) {
        const validVariants = p.variants.filter(v => {
          const isMockup = v.colorName?.toLowerCase().includes('mockup') ||
                          v.colorName === '' ||
                          v.colorName === '400' ||
                          v.colorName?.toLowerCase() === p.id.toLowerCase() ||
                          (v.image && v.image.split('/').pop()?.toLowerCase() === `${p.id.toLowerCase()}.webp`);
          return !isMockup;
        });
        const variantsToCount = selectedColors.length > 0
          ? validVariants.filter(v => 
              selectedColors.some(sc => v.colorName?.includes(sc)) &&
              (!colorExcludePrefix || !v.colorName?.startsWith(colorExcludePrefix))
            )
          : validVariants;
        count += (variantsToCount?.length || 0);
      } else {
        count += 1;
      }
    });
    return count;
  }, [filteredProducts, selectedColors, colorExcludePrefix]);

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentCategoryTitle = selectedCategory === 'all' 
    ? 'All Collections' 
    : CATEGORIES.find(c => c.id === selectedCategory)?.title || 'Products';

  // Generate advanced SEO using helpers
  const categorySEO = selectedCategory === 'all'
    ? {
        title: 'Premium Decorative Wall Panels & Ceiling Tiles | Buy Online India',
        description: `Shop ${totalVariantCount}+ premium decorative wall panels, 3D wall panels, ceiling tiles online. Water-resistant, fire-rated, easy installation. Free shipping across India. Best prices guaranteed. Transform your space today.`,
        keywords: 'decorative wall panels India, 3D wall panels online, ceiling tiles India, self adhesive panels, buy wall panels online, decorative panels manufacturer, premium wall decor, luxury interior panels, wall panels price, ceiling tiles price',
        h1: 'Premium Decorative Wall Panels & Ceiling Tiles - Buy Online India'
      }
    : generateCategorySEO(selectedCategory, filteredProducts.length, totalVariantCount);

  return (
    <Layout>
      <SEO
        title={categorySEO.title}
        description={categorySEO.description}
        keywords={categorySEO.keywords}
        canonicalUrl={selectedCategory === 'all' ? '/products' : `/products?category=${selectedCategory}`}
        ogType="website"
      />
      {/* Hero Section - Immersive Full Viewport */}
      <section className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image Slider */}
        <div className="absolute inset-0 z-0">
          {HERO_IMAGES.map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Collections Background"
              className={`absolute inset-0 w-full h-full object-cover object-center scale-[1.01] transition-opacity duration-1000 ${i === heroSlide ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60"></div>
        </div>

        {/* Slider Arrows */}
        <button onClick={() => setHeroSlide(p => (p - 1 + HERO_IMAGES.length) % HERO_IMAGES.length)} className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all hidden md:block">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button onClick={() => setHeroSlide(p => (p + 1) % HERO_IMAGES.length)} className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all hidden md:block">
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {HERO_IMAGES.map((_, i) => (
            <button key={i} onClick={() => setHeroSlide(i)} className={`h-2 rounded-full transition-all ${i === heroSlide ? 'bg-white w-8' : 'bg-white/50 w-2'}`} />
          ))}
        </div>

        <div className="container relative z-10 text-center px-4 animate-fade-in">
          <div className="max-w-5xl mx-auto space-y-8">
            <h1 className="text-6xl md:text-8xl lg:text-9xl max-md:text-4xl max-sm:text-3xl font-serif font-medium tracking-tight text-white drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
              Our <span className="italic bg-clip-text text-transparent bg-gradient-to-r from-accent via-white to-accent animate-shine">Collections</span>
            </h1>
            <p className="text-xl md:text-3xl max-md:text-sm text-white/95 font-light leading-relaxed max-w-4xl mx-auto drop-shadow-lg px-4">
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

                {/* Clear All Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <h3 className="font-bold text-[10px] uppercase tracking-[0.2em] text-secondary">Filters</h3>
                  {(selectedColors.length > 0 || selectedSizes.length > 0 || selectedDepths.length > 0 || selectedApps.length > 0 || searchQuery) && (
                    <button 
                      onClick={() => setSearchParams({ category: selectedCategory === 'all' ? '' : selectedCategory })}
                      className="text-[10px] font-bold text-accent hover:underline uppercase tracking-tighter"
                    >
                      Reset All
                    </button>
                  )}
                </div>

                {/* Categories - Quick Switching */}
                <div className="mb-8">
                  <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-primary">Collections</h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedCategory('all')}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all border ${selectedCategory === 'all' ? 'bg-primary text-white border-primary shadow-md' : 'text-secondary border-gray-100 hover:border-gray-200 bg-white'}`}
                    >
                      All
                    </button>
                    {CATEGORIES.filter(cat => !cat.hideFromSidebar).map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all border ${selectedCategory === cat.id ? 'bg-primary text-white border-primary shadow-md' : 'text-secondary border-gray-100 hover:border-gray-200 bg-white'}`}
                      >
                        {cat.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Filters */}
                {filterCriteria.sizes.length > 0 && (
                  <div className="mb-8">
                    <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-primary">By Size</h4>
                    <div className="space-y-1 text-sm text-secondary">
                      {filterCriteria.sizes.map(size => (
                        <label key={size} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={selectedSizes.includes(size)}
                            onChange={() => toggleFilter(selectedSizes, 'sizes', size)}
                            className="w-4 h-4 rounded text-primary focus:ring-primary border-gray-300" 
                          />
                          <span className="text-xs">{size}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Application Filters */}
                {filterCriteria.apps.length > 0 && selectedCategory !== 'accessories' && (
                  <div className="mb-8">
                    <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-primary">By Application</h4>
                    <div className="space-y-1 text-sm text-secondary">
                      {filterCriteria.apps.map(app => (
                        <label key={app} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={selectedApps.includes(app)}
                            onChange={() => toggleFilter(selectedApps, 'apps', app)}
                            className="w-4 h-4 rounded text-primary focus:ring-primary border-gray-300" 
                          />
                          <span className="text-xs">{app}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Depth Filters */}
                {filterCriteria.depths.length > 0 && (
                  <div className="mb-8">
                    <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-primary">Material Thickness</h4>
                    <div className="space-y-1 text-sm text-secondary">
                      {filterCriteria.depths.map(depth => (
                        <label key={depth} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={selectedDepths.includes(depth)}
                            onChange={() => toggleFilter(selectedDepths, 'depths', depth)}
                            className="w-4 h-4 rounded text-primary focus:ring-primary border-gray-300" 
                          />
                          <span className="text-xs">{depth}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Color Filters */}
                {filterCriteria.colors.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-bold text-xs uppercase tracking-widest mb-4 text-primary">By Colour</h4>
                    <div className="space-y-1 text-sm text-secondary max-h-48 overflow-y-auto pr-2 custom-scrollbar border-y border-gray-50 py-2">
                      {filterCriteria.colors.map(color => (
                        <label key={color} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                          <input 
                            type="checkbox" 
                            checked={selectedColors.includes(color)}
                            onChange={() => toggleFilter(selectedColors, 'colors', color)}
                            className="w-4 h-4 rounded text-primary focus:ring-primary border-gray-300" 
                          />
                          <span className="text-xs line-clamp-1">{color}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>

            {/* Product Grid Area */}
            <div className="flex-grow">
              {/* Result Summary */}
              <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
                <span className="text-[10px] max-md:text-[8px] font-bold uppercase tracking-[0.2em] text-secondary/60">
                  {(() => {
                    const cat = CATEGORIES.find(c => c.id === selectedCategory);
                    const displayCount = cat?.totalImages ?? totalVariantCount;
                    return `Showing ${displayCount} Options across ${filteredProducts.length} ${filteredProducts.length === 1 ? 'Product' : 'Products'}`;
                  })()}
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
                    {paginatedProducts.map(product => {
                      const validVariants = (product.variants || []).filter(v => {
                        const isMockup = v.colorName?.toLowerCase().includes('mockup') || 
                                        v.colorName === '' || 
                                        v.colorName === '400' || 
                                        v.colorName?.toLowerCase() === product.id.toLowerCase() ||
                                        (v.image && v.image.split('/').pop()?.toLowerCase() === `${product.id.toLowerCase()}.webp`);
                        return !isMockup;
                      });

                      // Priority 1: If colorPrefix is active, find the variant matching the prefix
                      const prefixMatchedVariant = colorPrefix 
                        ? validVariants.find(v => v.colorName?.startsWith(colorPrefix))
                        : null;

                      // Priority 2: If specific colors are selected, find matching variant (pattern match)
                      // Exclude variants that start with colorExcludePrefix
                      const colorMatchedVariant = selectedColors.length > 0 
                        ? (validVariants.find(v => 
                            selectedColors.some(sc => v.colorName?.includes(sc)) &&
                            (!colorExcludePrefix || !v.colorName?.startsWith(colorExcludePrefix))
                          ) || null)
                        : null;
                      
                      // Priority 3: For multicolor mode, pick a truly random variant
                      // Priority 4: For visual variety, pick a variant based on ID hash
                      const randomVariant = multicolorMode && validVariants.length > 0
                        ? validVariants[Math.floor(Math.random() * validVariants.length)]
                        : null;
                      
                      const varietyIndex = product.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % (validVariants.length || 1);
                      const defaultVariant = validVariants[varietyIndex] || validVariants[0];

                      // Determine which variant to display (prefix takes priority, then color match, then random for multicolor, then default)
                      const matchedVariant = prefixMatchedVariant || colorMatchedVariant || randomVariant;

                      const displayImage = matchedVariant?.image || defaultVariant?.image || product.image;
                      const displayColor = matchedVariant?.colorName || defaultVariant?.colorName || product.colorName;
                      const detailUrl = matchedVariant 
                        ? `/products/${product.slug}?color=${encodeURIComponent(matchedVariant.colorName)}`
                        : `/products/${product.slug}`;

                      return (
                        <div key={product.id} className="group bg-white border border-gray-100 rounded-[1.5rem] p-2 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
                          <Link to={detailUrl} className="block relative aspect-square overflow-hidden bg-gray-100">
                            <img
                              src={displayImage}
                              alt={product.name}
                              className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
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
                              <div className="flex items-center justify-between">
                                {product.category !== 'charcoal-louvers' && (
                                  <p className="text-[10px] font-bold uppercase tracking-widest text-secondary/70">{product.category.replace('-', ' ')}</p>
                                )}
                                {displayColor && (
                                  <span className="text-[9px] text-accent font-medium italic">{displayColor}</span>
                                )}
                              </div>
                            </div>

                          <div className="mt-auto">
                            <a
                              href={`https://wa.me/919558011107?text=${encodeURIComponent(`*🌟 NEW PRODUCT ENQUIRY 🌟*\n\n*Product:* ${product.name}\n\n_Sent from Nova Decorative Website_`)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="block w-full py-3 bg-gray-50 border border-transparent rounded-xl text-center text-[10px] font-bold uppercase tracking-widest text-primary hover:bg-primary hover:text-white transition-all duration-300 group-hover:border-primary/10"
                            >
                              Enquire
                            </a>
                          </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Pagination Controls - Responsive Scaling */}
                  {totalPages > 1 && (
                    <div className="mt-12 flex items-center justify-center gap-2 max-sm:gap-1.5 px-4 overflow-hidden">
                      <button
                        onClick={() => { setCurrentPage(prev => Math.max(1, prev - 1)); scrollToTop(); }}
                        disabled={currentPage === 1}
                        className="p-2 max-sm:p-1.5 rounded-lg border border-gray-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                      >
                        <ChevronLeft size={18} />
                      </button>

                      <div className="flex items-center gap-1.5 max-sm:gap-1">
                        {(() => {
                          const range = [];
                          const delta = 2; // Show +/- 2 pages (approx 5 buttons) on all screens
                          for (let i = Math.max(1, currentPage - delta); i <= Math.min(totalPages, currentPage + delta); i++) {
                            range.push(i);
                          }

                          return range.map((pageNum) => (
                            <button
                              key={pageNum}
                              onClick={() => { setCurrentPage(pageNum); scrollToTop(); }}
                              className={`w-10 h-10 max-sm:w-8 max-sm:h-8 rounded-lg text-sm max-sm:text-xs font-medium transition-all ${currentPage === pageNum ? 'bg-primary text-white shadow-lg' : 'hover:bg-gray-50 text-secondary border border-gray-200'}`}
                            >
                              {pageNum}
                            </button>
                          ));
                        })()}
                      </div>

                      <button
                        onClick={() => { setCurrentPage(prev => Math.min(totalPages, prev + 1)); scrollToTop(); }}
                        disabled={currentPage === totalPages}
                        className="p-2 max-sm:p-1.5 rounded-lg border border-gray-200 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                      >
                        <ChevronRight size={18} />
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