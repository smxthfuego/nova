import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { BLOG_POSTS } from '../src/data/blogs';
import { Calendar, Clock, Share2, Facebook, Twitter, Linkedin, ArrowLeft, Lightbulb, Bookmark } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const BlogDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const post = BLOG_POSTS.find((p) => p.slug === slug);

    if (!post) {
        return (
            <Layout>
                <div className="min-h-screen flex items-center justify-center bg-[#f9f9f7]">
                    <div className="text-center">
                        <h1 className="text-4xl font-headline font-black mb-6 text-[#1a1c1b]">Article Not Found</h1>
                        <Link to="/blog" className="text-[#006577] hover:underline flex items-center justify-center gap-2 font-headline font-bold uppercase tracking-widest text-xs">
                            <ArrowLeft size={16} /> Back to Blog
                        </Link>
                    </div>
                </div>
            </Layout>
        );
    }

    const relatedPosts = BLOG_POSTS
        .filter((p) => p.category === post.category && p.slug !== post.slug)
        .slice(0, 3);

    const formatDate = (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "image": post.image,
        "datePublished": post.date,
        "author": {
            "@type": "Organization",
            "name": "Nova Decorative"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Nova Decorative",
            "logo": {
                "@type": "ImageObject",
                "url": "https://nova-decorative.com/logo.png"
            }
        },
        "description": post.metaDescription
    };

    return (
        <Layout>
            <Helmet>
                <title>{post.metaTitle} | Nova Blog</title>
                <meta name="description" content={post.metaDescription} />
                <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800;900&family=Work+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
                <script type="application/ld+json">
                    {JSON.stringify(jsonLd)}
                </script>
            </Helmet>

            <div className="bg-[#f9f9f7] text-[#1a1c1b] font-body selection:bg-[#2b7e92] selection:text-white pt-24">
                {/* ── ABSTRACT HERO SECTION ── */}
                <header className="max-w-7xl mx-auto px-6 md:px-12 mb-24 relative pt-16">
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="max-w-3xl flex flex-col items-start gap-4">
                            <Link 
                                to="/blog" 
                                className="inline-flex items-center gap-2 text-[#006577] hover:gap-4 transition-all duration-200 font-headline font-bold uppercase tracking-[0.2em] text-[10px] mb-4 hover:opacity-70"
                            >
                                <ArrowLeft size={12} /> Back to stories
                            </Link>

                            <div className="inline-flex items-center px-4 py-1.5 bg-[#006577]/10 text-[#006577] text-[0.7rem] font-black tracking-[0.2em] uppercase rounded-full mb-8">
                                <span className="w-2 h-2 rounded-full bg-[#006577] mr-2 animate-pulse"></span>
                                {post.category}
                            </div>
                            <h1 className="text-4xl md:text-6xl font-black text-[#1a1c1b] editorial-heading-shadow font-headline leading-[1.1] mb-10 tracking-tight">
                                {post.title}
                            </h1>
                            <div className="flex flex-wrap items-center gap-8 text-[#64748B] text-sm font-medium">
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} />
                                    <time>{formatDate(post.date)}</time>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={16} />
                                    <span>{post.readTime}</span>
                                </div>
                            </div>
                        </div>

                        {/* Glassmorphism Visual Interest */}
                        <div className="relative h-[400px] hidden lg:block">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-[#006577]/5 via-[#4e6073]/5 to-transparent rounded-full blur-3xl"></div>
                            <div className="absolute top-10 right-10 w-64 h-64 abstract-shape bg-[#006577]/20 mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                            <div className="absolute bottom-10 left-10 w-72 h-72 abstract-shape bg-[#4e6073]/20 mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                            <div className="relative glass-morphism w-full h-full rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center">
                                <div className="p-12 text-center">
                                    <div className="text-[120px] font-black text-[#006577]/5 font-headline leading-none select-none">N</div>
                                    <p className="text-[#64748B] font-headline tracking-widest uppercase text-xs mt-4">Essential Design</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* ── UNIFIED ARTICLE CONTENT ── */}
                <article className="max-w-4xl mx-auto px-6 md:px-12 space-y-16 pb-32">
                    <section className="space-y-10">
                        <div className="text-2xl md:text-3xl leading-snug text-[#64748B] font-light italic border-l-4 border-[#006577]/20 pl-8 py-2 mb-12">
                            {post.excerpt}
                        </div>

                        {/* Main Image */}
                        <div className="my-16 rounded-3xl overflow-hidden shadow-2xl bg-white border border-black/5 group aspect-video flex items-center justify-center">
                            <img
                                src={post.image}
                                alt={post.imageAlt}
                                title={post.imageAlt}
                                className="max-h-full max-w-full object-contain transition-transform duration-1000 group-hover:scale-105 p-8"
                            />
                        </div>

                        <div 
                            className="prose prose-xl max-w-none text-[#1a1c1b]/80 leading-relaxed font-body editorial-prose"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Curated Callout */}
                        <div className="my-16 p-12 md:p-16 bg-[#eeeeec] rounded-[2.5rem] flex flex-col items-center text-center relative overflow-hidden group">
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#006577]/5 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
                            <div className="relative z-10 max-w-2xl">
                                <Lightbulb className="w-12 h-12 text-[#006577] mb-6 mx-auto" strokeWidth={1.5} />
                                <h3 className="text-2xl font-black font-headline text-[#1a1c1b] mb-4 uppercase tracking-widest">Designing with Intent</h3>
                                <p className="text-[#64748B] text-lg">"The use of space is not just about aesthetics; it's about guiding the soul through a visual journey of products and patterns."</p>
                            </div>
                        </div>

                        {/* Article Footer Back Link */}
                        <div className="pt-20 border-t border-black/5 flex justify-center">
                            <Link 
                                to="/blog" 
                                className="group flex flex-col items-center gap-4 text-center"
                            >
                                <div className="w-12 h-12 rounded-full bg-white border border-black/5 flex items-center justify-center text-[#006577] group-hover:bg-[#006577] group-hover:text-white transition-all duration-300 shadow-sm">
                                    <ArrowLeft size={20} />
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#64748B]">Back to all articles</span>
                            </Link>
                        </div>
                    </section>
                </article>

                {/* ── KEEP EXPLORING SECTION ── */}
                <section className="max-w-7xl mx-auto px-6 md:px-12 pb-32">
                    <h2 className="text-3xl md:text-4xl font-black text-[#1a1c1b] font-headline mb-16 tracking-tight">Keep Exploring</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {relatedPosts.map((rPost) => (
                            <Link key={rPost.id} to={`/blog/${rPost.slug}`} className="group block bg-white rounded-[3rem] p-4 border border-black/5 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                <div className="relative aspect-video rounded-3xl overflow-hidden mb-8 bg-white flex items-center justify-center p-4">
                                    <div className="w-full h-full rounded-[2rem] overflow-hidden bg-[#eeeeec]/30 flex items-center justify-center border border-black/5 shadow-inner">
                                        <img 
                                            src={rPost.image} 
                                            alt={rPost.imageAlt}
                                            title={rPost.imageAlt}
                                            className="max-h-[85%] max-w-[85%] object-contain group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1c1b]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem]"></div>
                                </div>
                                <div className="px-2">
                                    <div className="text-[0.65rem] font-black text-[#006577] uppercase tracking-[0.25em] mb-4 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#006577]"></span>
                                        Curated / {rPost.category}
                                    </div>
                                    <h3 className="text-xl font-black text-[#1a1c1b] font-headline leading-tight group-hover:text-[#006577] transition-colors line-clamp-2">
                                        {rPost.title}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800;900&family=Work+Sans:wght@300;400;500;600&display=swap');
                
                .font-headline { font-family: 'Plus Jakarta Sans', sans-serif; }
                .font-body { font-family: 'Work Sans', sans-serif; }
                
                .editorial-heading-shadow {
                    text-shadow: 0px 2px 4px rgba(44, 62, 80, 0.1);
                }
                .glass-morphism {
                    background: rgba(255, 255, 255, 0.7);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                }
                .abstract-shape {
                    border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
                }
                
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                
                @keyframes blob {
                    0% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                    100% { transform: translate(0px, 0px) scale(1); }
                }

                .editorial-prose h2 { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 2.25rem; font-weight: 900; tracking: -0.025em; margin-top: 4rem; margin-bottom: 2rem; color: #1a1c1b; }
                .editorial-prose h3 { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 1.5rem; font-weight: 800; tracking: -0.025em; margin-top: 3rem; margin-bottom: 1.5rem; color: #1a1c1b; }
                .editorial-prose p { margin-bottom: 2rem; line-height: 1.8; color: rgba(26, 28, 27, 0.8); }
                .editorial-prose strong { color: #1a1c1b; font-weight: 800; }
                .editorial-prose ul:not(.list-disc):not(.list-decimal) { list-style-type: none; padding-left: 0; margin-bottom: 2rem; }
                .editorial-prose ul:not(.list-disc):not(.list-decimal) li { position: relative; padding-left: 1.5rem; margin-bottom: 1rem; color: rgba(26, 28, 27, 0.8); }
                .editorial-prose ul:not(.list-disc):not(.list-decimal) li::before { content: ""; position: absolute; left: 0; top: 0.6em; width: 0.5rem; h-0.5rem; background: #006577; border-radius: 99px; opacity: 0.3; }

                /* Premium Comparison Table Styling */
                .editorial-prose table {
                    width: 100%;
                    border-collapse: separate;
                    border-spacing: 0;
                    margin: 3rem 0;
                    background: white;
                    border-radius: 2rem;
                    overflow: hidden;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.03);
                    border: 1px solid rgba(0,0,0,0.05);
                }
                .editorial-prose th {
                    background: linear-gradient(to right, #eeeeec, #f9f9f7);
                    color: #1a1c1b;
                    font-family: 'Plus Jakarta Sans', sans-serif;
                    font-weight: 900;
                    text-transform: uppercase;
                    font-size: 0.7rem;
                    letter-spacing: 0.15em;
                    padding: 2rem 2.5rem;
                    text-align: left;
                    border-bottom: 1px solid rgba(0,0,0,0.05);
                }
                .editorial-prose td {
                    padding: 1.75rem 2.5rem;
                    border-bottom: 1px solid rgba(0,0,0,0.03);
                    color: rgba(26, 28, 27, 0.7);
                    font-size: 1rem;
                    transition: all 0.3s ease;
                }
                .editorial-prose tr:nth-child(even) td {
                    background: rgba(0,0,0,0.005);
                }
                .editorial-prose tr:hover td {
                    background: #006577/5;
                    color: #006577;
                }
                .editorial-prose tr:last-child td {
                    border-bottom: none;
                }
                .editorial-prose td:first-child {
                    font-weight: 800;
                    color: #1a1c1b;
                    background: rgba(0,0,0,0.015);
                    border-right: 1px solid rgba(0,0,0,0.02);
                }
                
                @media (max-width: 640px) {
                    .editorial-prose table {
                        display: block;
                        overflow-x: auto;
                        white-space: nowrap;
                    }
                }
            `}</style>
        </Layout>
    );
};

export default BlogDetail;
