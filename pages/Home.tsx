import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Section, SectionHeader, Button } from '../components/UI';
import { CATEGORIES, PRODUCTS, TESTIMONIALS } from '../data';
import { Check, Shield, PenTool, Truck, ArrowRight } from 'lucide-react';
import { TestimonialsColumn } from '../components/ui/testimonials-columns-1';

const Home = () => {
  return (
    <Layout>
      {/* Hero Section - Full Viewport */}
      <section className="snap-section-hero relative bg-primary overflow-hidden h-screen flex items-center justify-center">
        {/* Background Image with Zoom Effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-black/60 z-10"></div> {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-10"></div> {/* Gradient vignette */}
          <img
            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop"
            alt="Modern Interior"
            className="w-full h-full object-cover transition-transform duration-[20000ms] hover:scale-110 motion-safe:animate-pulse-slow scale-105"
            style={{ animation: 'none', transform: 'scale(1.05)' }} // Static scale for stability, CSS animation would be better with keyframes
          />
        </div>

        <div className="container relative z-20 text-center px-4 pt-10">
          <div className="max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up">

            {/* Brand Line */}
            <div className="mb-6 opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards]">
              <span className="inline-block py-1.5 px-5 border border-white/20 rounded-full text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-white/90 backdrop-blur-md bg-white/5">
                Est. 2010 • Architectural Excellence
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight mb-8 leading-[1.1] text-white drop-shadow-2xl">
              Design That <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">Transforms</span> Spaces
            </h1>

            {/* Two Line Copy */}
            <div className="space-y-4 mb-12">
              <p className="text-base md:text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                Where architectural precision meets timeless elegance.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto">
              <Link to="/products" className="group">
                <div className="relative px-8 py-4 bg-accent overflow-hidden rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(75,153,173,0.6)] hover:scale-105">
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <span className="relative flex items-center justify-center font-bold tracking-[0.15em] text-xs uppercase text-white">
                    Explore Collections <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>

              <Link to="/dealers" className="group">
                <div className="relative px-8 py-4 bg-transparent border border-white/30 overflow-hidden rounded-full transition-all duration-300 hover:bg-white hover:text-primary hover:border-white hover:scale-105 backdrop-blur-sm">
                  <span className="relative flex items-center justify-center font-bold tracking-[0.15em] text-xs uppercase text-white group-hover:text-primary transition-colors">
                    Become A Dealer
                  </span>
                </div>
              </Link>
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        </div>
      </section>

      {/* Category Highlights - Full Viewport */}
      <Section variant="content" className="bg-white">
        <div className="mb-10 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-3 text-primary">
            Curated <span className="text-accent">Collections</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-secondary">Explore our range of premium surface solutions designed to elevate any environment.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {CATEGORIES.map(cat => (
            <Link key={cat.id} to={`/products?category=${cat.id}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-xl mb-3 shadow-sm border border-gray-100 transition-shadow duration-300 group-hover:shadow-md">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pr-2">
                <h3 className="text-base md:text-lg font-medium text-primary mb-1 group-hover:text-gray-600 transition-colors">{cat.title}</h3>
                <p className="text-xs text-secondary leading-relaxed line-clamp-2 hidden md:block">{cat.description}</p>
                <span className="inline-flex items-center text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-primary relative pb-1 mt-2">
                  View Range
                  <ArrowRight size={10} className="ml-1 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Why Choose Nova - Full Viewport */}
      <section className="snap-section-content bg-white border-t border-gray-100">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Content Left */}
            <div className="order-2 lg:order-1">
              <div className="mb-6">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-4 text-primary">Why <span className="text-accent">Nova Decorative</span>?</h2>
                <p className="text-sm md:text-base text-secondary leading-relaxed max-w-lg">
                  We combine manufacturing precision with design innovation to deliver architectural products that define premium spaces.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {[
                  { icon: Shield, title: "Premium Quality", desc: "High-grade, durable raw materials." },
                  { icon: PenTool, title: "Modern Designs", desc: "Trend-setting patterns by top designers." },
                  { icon: Check, title: "Easy Installation", desc: "Quick, hassle-free implementation." },
                  { icon: Truck, title: "Wide Distribution", desc: "Fast shipping across the country." },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-start p-4 md:p-5 bg-white rounded-xl shadow-sm border border-gray-200 transition-all hover:shadow-md hover:border-gray-300">
                    <div className="flex items-center mb-2 w-full">
                      <div className="p-2 bg-gray-50 rounded-lg text-accent mr-2">
                        <item.icon className="w-4 h-4" strokeWidth={1.5} />
                      </div>
                      <h4 className="font-semibold text-xs md:text-sm text-primary">{item.title}</h4>
                    </div>
                    <p className="text-[11px] md:text-xs text-secondary leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link to="/about"><Button variant="outline" withIcon className="text-xs py-3">Our Journey</Button></Link>
              </div>
            </div>

            {/* Image Right */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative aspect-[4/3] w-full bg-gray-100 overflow-hidden rounded-2xl shadow-lg">
                <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" alt="Quality Manufacturing" className="w-full h-full object-cover" />

                {/* Integrated Stats Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-4">
                  <div className="text-center px-2">
                    <span className="block text-2xl font-bold text-primary leading-none mb-1">15+</span>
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

      {/* Featured Products - Full Viewport */}
      <Section variant="content" className="border-t border-gray-100">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-2 text-primary">
              Trending <span className="text-accent">Now</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-secondary">Our best-selling designs of the season.</p>
          </div>
          <Link to="/products" className="hidden md:block text-xs font-bold uppercase tracking-widest hover:text-accent border-b border-primary pb-1">View All</Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">
          {PRODUCTS.slice(0, 4).map(product => (
            <div key={product.id} className="group cursor-pointer">
              <Link to={`/products/${product.id}`}>
                <div className="aspect-square bg-gray-50 overflow-hidden mb-4 relative rounded-lg transition-all duration-500">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-[9px] font-bold uppercase tracking-widest text-primary rounded-sm shadow-sm">
                      {product.category.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                <h3 className="text-sm font-medium mb-1 text-primary group-hover:text-gray-600 transition-colors">{product.name}</h3>
                <p className="text-[10px] text-secondary uppercase tracking-widest">{product.priceRange}</p>
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Application Areas - Full Viewport */}
      <section className="snap-section-content bg-white border-t border-gray-100">
        <div className="container">
          <div className="mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-3 text-primary">
              <span className="text-accent">Applications</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-secondary">Versatile solutions for every sector.</p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
            {['Residential', 'Commercial', 'Hospitality', 'Retail', 'Film Sets', 'Events'].map((app, idx) => (
              <div key={idx} className="border border-gray-200 p-4 md:p-6 flex items-center justify-center text-center hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 aspect-square cursor-default rounded-xl hover:scale-105 group">
                <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-primary group-hover:text-primary">{app}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Full Viewport */}
      <section className="snap-section-content bg-white border-t border-gray-100 overflow-hidden">
        <div className="container relative">
          <div className="mb-10 md:mb-12 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-3 text-primary">
              Trusted by <span className="text-accent">Professionals</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-secondary">See what our customers have to say about us.</p>
          </div>

          <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[600px] overflow-hidden">
            <TestimonialsColumn
              testimonials={[...TESTIMONIALS, ...TESTIMONIALS]}
              duration={25}
            />
            <TestimonialsColumn
              testimonials={[...TESTIMONIALS.reverse(), ...TESTIMONIALS]}
              className="hidden md:block"
              duration={30}
            />
            <TestimonialsColumn
              testimonials={[...TESTIMONIALS, ...TESTIMONIALS.reverse()]}
              className="hidden lg:block"
              duration={28}
            />
          </div>
        </div>
      </section>

      {/* CTA Section - Full Viewport */}
      <section className="bg-white text-center border-t border-gray-100 py-16 md:py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light mb-4 text-primary">Ready to <span className="text-accent">transform</span> your space?</h2>
            <p className="text-base md:text-lg text-secondary mb-8 leading-relaxed max-w-xl mx-auto">
              Download our comprehensive catalogue or get in touch with our team for a personalized quote.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
              <Link to="/contact"><Button className="py-3 px-6">Enquire Now</Button></Link>
              <a href="/catalog.pdf" download><Button variant="secondary" className="py-3 px-6">Download Catalogue</Button></a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;