import React, { useState, useMemo } from 'react';
import { Layout } from '../components/Layout';
import { PROJECTS } from '../data';
import { Search, X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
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
      {/* Hero Section */}
      <section className="snap-section-hero relative bg-primary overflow-hidden h-screen flex items-center justify-center">
        {/* Background Image with Zoom Effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-black/60 z-10"></div> {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-10"></div> {/* Gradient vignette */}
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2700&auto=format&fit=crop"
            alt="Our Projects"
            className="w-full h-full object-cover transition-transform duration-[20000ms] hover:scale-110 motion-safe:animate-pulse-slow scale-105"
            style={{ animation: 'none', transform: 'scale(1.05)' }} // Static scale for stability
          />
        </div>

        <div className="container relative z-20 text-center px-4 pt-10">
          <div className="max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up">

            {/* Brand Line */}
            <div className="mb-6 opacity-0 animate-[fadeIn_1s_ease-out_0.5s_forwards]">
              <span className="inline-block py-1.5 px-5 border border-white/20 rounded-full text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-white/90 backdrop-blur-md bg-white/5">
                Our Work • Portfolio
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight mb-8 leading-[1.1] text-white drop-shadow-2xl">
              Projects That <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">Inspire</span> Excellence.
            </h1>

            {/* Two Line Copy */}
            <div className="space-y-4 mb-12">
              <p className="text-base md:text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
                Discover how Nova Decorative transforms ordinary spaces into extraordinary experiences.
              </p>
            </div>

            {/* Stats Row - Keeping the stats but styling them more minimally like the home aesthetic if needed, but for now just cleaner text */}
            <div className="flex items-center justify-center gap-8 md:gap-16 opacity-80">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-light text-white mb-1">150+</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Projects</div>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-light text-white mb-1">25+</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Cities</div>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-light text-white mb-1">98%</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-medium">Satisfaction</div>
              </div>
            </div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        </div>
      </section>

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
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-secondary text-sm">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{project.location}</span>
                    </div>
                    <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-wider rounded-full">
                      {project.category}
                    </span>
                  </div>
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
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        <span>{selectedProject.location}</span>
                      </div>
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