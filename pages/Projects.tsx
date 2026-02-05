import React, { useState, useMemo } from 'react';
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
      <div id="gallery"></div>

      {/* Projects Gallery Section */}
      <section className="snap-section-content bg-white border-t border-gray-100">
        <div className="container py-12 md:py-16">
          {/* Header with Search */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-2 text-primary">
                Featured <span className="text-accent">Projects</span>
              </h2>
              <p className="text-sm md:text-base text-secondary">Explore our work across various sectors.</p>
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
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

          {/* Projects Grid - 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => openModal(project)}
                className="group cursor-pointer overflow-hidden rounded-2xl shadow-sm border border-gray-100 bg-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-medium text-primary mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-wider rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-secondary text-lg">No projects found matching "{searchQuery}"</p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 text-accent font-medium hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Image Gallery Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
          onClick={closeModal}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>

          {/* Modal Content */}
          <div
            className="relative bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button - Fixed position */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-20 p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors group"
            >
              <X className="w-5 h-5 text-gray-600 group-hover:text-primary" />
            </button>

            {/* Scrollable Content */}
            <div className="overflow-y-auto flex-1 custom-scrollbar">
              {/* Image Container */}
              <div className="relative aspect-[16/10] md:aspect-[16/9] bg-gray-100">
                <img
                  src={selectedProject.images?.[currentImageIndex] || selectedProject.image}
                  alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Navigation Arrows */}
                {selectedProject.images && selectedProject.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage();
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all hover:scale-110"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage();
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all hover:scale-110"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-700" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                {selectedProject.images && selectedProject.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/60 backdrop-blur-sm rounded-full">
                    <span className="text-white text-sm font-medium">
                      {currentImageIndex + 1} / {selectedProject.images.length}
                    </span>
                  </div>
                )}
              </div>

              {/* Project Info */}
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-light text-primary mb-2">
                      {selectedProject.title}
                    </h3>
                    <div className="flex items-center gap-4 text-secondary">
                      <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-bold uppercase tracking-wider rounded-full">
                        {selectedProject.category}
                      </span>
                    </div>
                  </div>

                  {/* Thumbnail Navigation */}
                  {selectedProject.images && selectedProject.images.length > 1 && (
                    <div className="flex gap-2">
                      {selectedProject.images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-14 h-10 md:w-16 md:h-12 rounded-lg overflow-hidden border-2 transition-all ${idx === currentImageIndex
                            ? 'border-accent shadow-md scale-105'
                            : 'border-transparent opacity-60 hover:opacity-100'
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
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Projects;