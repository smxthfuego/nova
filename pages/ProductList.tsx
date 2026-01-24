import React, { useState, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { PRODUCTS, CATEGORIES } from '../data';
import { Filter, ArrowRight, Search } from 'lucide-react';

const ProductList = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialCategory = searchParams.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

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

  return (
    <Layout>
      {/* Hero Section - Full Viewport */}
      <section className="snap-section-hero bg-white">
        <div className="container text-center py-20">
          <h1 className="text-4xl md:text-5xl font-light mb-4 text-primary">Our <span className="text-accent">Collections</span></h1>
          <p className="text-lg text-secondary max-w-2xl mx-auto leading-relaxed">
            Discover our range of premium decorative solutions. From 3D panels to classic ceiling tiles, find the perfect match for your project.
          </p>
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
                    {CATEGORIES.map(cat => (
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

            {/* Product Grid */}
            <div className="flex-grow">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {filteredProducts.map(product => (
                    <div key={product.id} className="group relative">
                      <Link to={`/products/${product.id}`}>
                        {/* Rounded Product Image */}
                        <div className="aspect-square bg-gray-100 overflow-hidden mb-3 relative rounded-xl shadow-sm transition-all duration-300 group-hover:shadow-md">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          {/* Glassmorphism Overlay */}
                          <div className="absolute inset-0 bg-white/20 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                            <div className="px-4 py-2 bg-white/80 backdrop-blur-xl rounded-full shadow-lg transform scale-95 group-hover:scale-100 transition-all duration-500">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-primary">View Details</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-between items-start px-1">
                          <div>
                            <h3 className="text-sm font-medium text-primary group-hover:text-secondary transition-colors">{product.name}</h3>
                            <p className="text-xs text-secondary mt-0.5">{product.category.replace('-', ' ')}</p>
                          </div>
                          <span className="text-sm font-semibold text-primary">{product.priceRange}</span>
                        </div>
                      </Link>
                      <div className="mt-3">
                        <a
                          href={`https://wa.me/15551234567?text=I am interested in ${product.name}`}
                          target="_blank"
                          rel="noreferrer"
                          className="block w-full py-2 border border-gray-200 text-center text-[10px] font-bold uppercase hover:bg-primary hover:text-white hover:border-primary transition-colors rounded-full text-primary tracking-widest"
                        >
                          Enquire
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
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