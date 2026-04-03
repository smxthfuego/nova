import React, { useState, useMemo, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { PROJECTS } from '../data';
import { Search, X, ChevronLeft, ChevronRight, MapPin, ArrowRight } from 'lucide-react';
import { Project } from '../types';

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Filter projects based on search
  const filteredProjects = useMemo(() => {
    if (!searchQuery.trim()) return PROJECTS;
    const query = searchQuery.toLowerCase();
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const ITEMS_PER_PAGE = 16;
  const [currentPage, setCurrentPage] = useState(1);

  // Pagination logic
  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const currentProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProjects, currentPage]);

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: document.getElementById('gallery')?.offsetTop ? document.getElementById('gallery')!.offsetTop - 100 : 0, behavior: 'smooth' });
  };

  // Reset pagination on search
  useMemo(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Modal handlers
  const openModal = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'auto';
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const nextImage = () => {
    if (selectedProject?.images) {
      setCurrentImageIndex((prev) =>
        prev === selectedProject.images!.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject?.images) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.images!.length - 1 : prev - 1
      );
    }
  };

  return (
    <Layout>
      {/* Hero Section - Full Viewport Split Layout matching Blog/Installation style */}
      <section className="min-h-screen flex items-center justify-center bg-white overflow-hidden pt-20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
            {/* Refined Left Side Content - Organized into 2 Rows */}
            <div className="flex-1 max-w-2xl text-center md:text-left order-2 md:order-1 md:pl-10 lg:pl-20">
              {/* Row 1: Massive Headline */}
              <div className="mb-10 md:mb-12">
                <h1 className="text-4xl md:text-5xl lg:text-5xl font-serif leading-[1.05] text-[#2C3E50] animate-fade-in-up">
                  Architectural <span className="italic text-[#4B99AD]">Excellence</span> <br />
                  Inspiration Gallery
                </h1>
              </div>

              {/* Row 2: Content, Stats & CTA Block */}
              <div className="space-y-10 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <p className="text-lg md:text-xl text-secondary/80 font-light max-w-lg mx-auto md:mx-0 leading-relaxed">
                  Discover how Nova Decorative transforms ordinary spaces into extraordinary experiences through our curated portfolio of premium installations.
                </p>

                {/* Stats Integrated Cleanly */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 md:gap-10">
                  <div className="flex flex-col">
                    <span className="text-2xl md:text-3xl font-light text-primary">150+</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold">Projects Done</span>
                  </div>
                  <div className="w-px h-10 bg-gray-100 hidden sm:block"></div>
                  <div className="flex flex-col">
                    <span className="text-2xl md:text-3xl font-light text-primary">25+</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold">Indian Cities</span>
                  </div>
                  <div className="w-px h-10 bg-gray-100 hidden sm:block"></div>
                  <div className="flex flex-col">
                    <span className="text-2xl md:text-3xl font-light text-primary">98%</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-bold">Happy Clients</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a href="#gallery" className="inline-flex items-center px-10 py-4 bg-[#4B99AD] text-white rounded-full font-bold text-sm tracking-[0.15em] uppercase hover:bg-[#3d8395] transition-all shadow-xl hover:shadow-[#4B99AD]/40 hover:-translate-y-1 group">
                    Explore Gallery <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Hero Illustration - Area for PNG icon */}
            <div className="flex-1 w-full max-w-lg order-1 md:order-2 relative md:pr-20">
              <div className="relative z-10 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                <img
                  src="/projects.webp"
                  alt="Portfolio Projects Illustration"
                  className="w-full h-auto object-contain"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop";
                    e.currentTarget.className = "w-full h-auto object-cover rounded-3xl";
                  }}
                />
              </div>
              {/* Decorative accent behind icon */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#4B99AD]/5 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Anchor for gallery */}
      <div id="gallery" className="scroll-mt-24"></div>

      {/* Projects Gallery Section */}
      <section className="snap-section-content bg-white border-t border-gray-100">
        <div className="container py-12 md:py-16">
          {/* Gallery Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif text-primary mb-4">
              Our <span className="italic text-accent">Portfolio</span>
            </h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          </div>

          {/* Projects Grid - 4 columns (LG) */}
          <div className="mb-4 text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-secondary/60">
              Showing {Math.min(currentPage * ITEMS_PER_PAGE, filteredProjects.length)} of {filteredProjects.length} {filteredProjects.length === 1 ? 'Image' : 'Images'}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {currentProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => openModal(project)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-sm border border-gray-100 bg-white hover:shadow-xl transition-all duration-500"
              >
                <div className="aspect-square overflow-hidden bg-gray-100 relative group">
                  <img
                    src={project.thumbnail || project.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onLoad={(e) => {
                      (e.target as HTMLImageElement).classList.add('opacity-100');
                    }}
                  />
                  {/* Subtle Loading Animation Background */}
                  <div className="absolute inset-0 bg-gray-100 -z-10 animate-pulse"></div>
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="mt-16 flex items-center justify-center gap-2">
              <button
                onClick={() => goToPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2.5 rounded-full border border-gray-200 text-secondary hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              
              <div className="flex items-center gap-2 px-4">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
                      currentPage === page
                        ? 'bg-accent text-white shadow-lg shadow-accent/20'
                        : 'text-secondary hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2.5 rounded-full border border-gray-200 text-secondary hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}

          {/* No Results */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-gray-300" />
              </div>
              <p className="text-secondary text-lg">No projects found matching "{searchQuery}"</p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 text-accent font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Image Gallery Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-4"
          onClick={closeModal}
        >
          {/* Backdrop with extreme blur for focus */}
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md animate-fade-in"></div>

          {/* Modal Container */}
          <div
            className="relative w-full max-w-6xl max-h-[95vh] flex flex-col items-center justify-center animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-0 right-0 z-20 p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all hover:rotate-90 group"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Main Image Area */}
            <div className="relative w-full flex items-center justify-center" style={{ maxHeight: '80vh' }}>
              <img
                key={`${selectedProject.id}-${currentImageIndex}`}
                src={selectedProject.images?.[currentImageIndex] || selectedProject.image}
                alt={`${selectedProject.title}`}
                className="max-w-full max-h-[80vh] w-auto h-auto object-contain shadow-2xl rounded-lg animate-fade-in"
              />

              {/* Navigation Arrows - Floating Style */}
              {selectedProject.images && selectedProject.images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      prevImage();
                    }}
                    className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-full text-white transition-all hover:scale-110 active:scale-95"
                  >
                    <ChevronLeft className="w-8 h-8" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      nextImage();
                    }}
                    className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 backdrop-blur-sm rounded-full text-white transition-all hover:scale-110 active:scale-95"
                  >
                    <ChevronRight className="w-8 h-8" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Info Bar - Minimalist (Removed all text) */}
            <div className="mt-8 text-center text-white space-y-2 animate-fade-in-up">
              {/* Labels removed per request */}

              {/* Thumbnails if multiple images exists */}
              {selectedProject.images && selectedProject.images.length > 1 && (
                <div className="mt-6 flex justify-center gap-3">
                  {selectedProject.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                        idx === currentImageIndex
                          ? 'border-accent scale-110 shadow-lg shadow-accent/20'
                          : 'border-white/10 opacity-40 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Projects;