import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Calendar, Clock, ArrowRight, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';

import { BLOG_POSTS, BLOG_CATEGORIES as CATEGORIES } from '../src/data/blogs';
import { useSearchParams } from 'react-router-dom';

const Blog = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredPosts = BLOG_POSTS.filter((post) => {
        const matchesSearch = !searchQuery.trim() ||
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <Layout>
            {/* Hero Section - Full Viewport Split Layout */}
            <section className="min-h-screen flex items-center justify-center bg-white overflow-hidden pt-20">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
                        {/* Text Content */}
                        <div className="flex-1 max-w-xl text-center md:text-left order-2 md:order-1 md:pl-20">
                            <h1 className="text-4xl md:text-5xl font-serif leading-[1.1] mb-6 text-[#2C3E50]">
                                From <span className="italic text-[#4B99AD]">daydreaming</span> to <br />
                                I need the <span className="relative inline-block">
                                    <span className="relative z-10">details!</span>
                                </span>
                            </h1>
                            <p className="text-lg md:text-xl text-secondary/80 font-light mb-8 max-w-md mx-auto md:mx-0 leading-relaxed">
                                Premium design insights, structural guides, and creative inspiration to make your renovations easier and more enjoyable.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                <button className="px-8 py-4 bg-[#4B99AD] text-white rounded-full font-bold text-sm tracking-widest uppercase hover:bg-[#3d8395] transition-all shadow-lg hover:shadow-[#4B99AD]/30 hover:-translate-y-1">
                                    Read Articles
                                </button>
                            </div>
                        </div>

                        {/* Hero Illustration */}
                        <div className="flex-1 w-full max-w-lg order-1 md:order-2 relative md:pr-20">
                            <div className="relative z-10 animate-fade-in-up">
                                <img
                                    src="/blog.webp"
                                    alt="Creative Design Illustration"
                                    className="w-full h-auto object-contain drop-shadow-xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Content Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container">
                    {/* Filters Row */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">
                        {/* Category Pills */}
                        <div className="flex flex-wrap gap-2">
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all duration-300 ${selectedCategory === category
                                        ? 'bg-accent text-white'
                                        : 'bg-gray-100 text-secondary hover:bg-gray-200'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* Search Bar */}
                        <div className="relative w-full lg:w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search articles..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all placeholder-gray-400"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Blog Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.map((post) => (
                            <article
                                key={post.id}
                                className="group bg-white rounded-[3rem] overflow-hidden border border-black/5 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col"
                            >
                                <Link to={`/blog/${post.slug}`} className="aspect-video overflow-hidden block bg-white flex items-center justify-center p-4">
                                    <div className="w-full h-full rounded-[2rem] overflow-hidden bg-gray-50/50 flex items-center justify-center border border-black/5 shadow-inner">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="max-h-[85%] max-w-[85%] object-contain transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>
                                </Link>
                                <div className="p-6">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-wider rounded-full">
                                            {post.category}
                                        </span>
                                    </div>
                                    <Link to={`/blog/${post.slug}`} className="block">
                                        <h2 className="text-lg font-medium text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
                                            {post.title}
                                        </h2>
                                    </Link>
                                    <p className="text-secondary text-sm leading-relaxed mb-4 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                        <div className="flex items-center gap-4 text-xs text-secondary">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {formatDate(post.date)}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3.5 h-3.5" />
                                                {post.readTime}
                                            </span>
                                        </div>
                                        <Link to={`/blog/${post.slug}`}>
                                            <span className="text-accent text-xs font-bold uppercase tracking-wide flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                                                Read <ArrowRight className="w-3.5 h-3.5" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* No Results */}
                    {filteredPosts.length === 0 && (
                        <div className="text-center py-16">
                            <p className="text-secondary text-lg">No articles found matching your criteria</p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory('All');
                                }}
                                className="mt-4 text-accent font-medium hover:underline"
                            >
                                Clear filters
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </Layout>
    );
};

export default Blog;
