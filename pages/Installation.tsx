import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Section, SectionHeader, Button } from '../components/UI';
import { Download, PlayCircle, FileText, Layers, Square } from 'lucide-react';
import WhatsAppButton from '../components/WhatsAppButton';

// Installation steps for 20x20 Inch Self Adhesive Wall Panels
const SELF_ADHESIVE_STEPS = [
  {
    id: 1,
    title: 'Surface Preparation',
    description: 'Ensure the wall surface is clean, dry, and smooth. Remove any dust, grease, or peeling paint. The surface should be flat for optimal adhesion.',
  },
  {
    id: 2,
    title: 'Measurement & Planning',
    description: 'Measure your wall area and plan the layout. Start from a corner or the center depending on the design pattern you want to achieve.',
  },
  {
    id: 3,
    title: 'Peel & Position',
    description: 'Peel off a small portion of the backing paper. Position the panel on the wall and align carefully before pressing.',
  },
  {
    id: 4,
    title: 'Press & Smooth',
    description: 'Press firmly from center outward to remove air bubbles. Use a soft cloth or roller to ensure complete adhesion.',
  },
  {
    id: 5,
    title: 'Trim & Finish',
    description: 'Use a sharp utility knife to trim edges around outlets, corners, or ceiling lines for a clean finish.',
  },
];

// Installation steps for Decorative Ceiling Tiles
const CEILING_TILE_STEPS = [
  {
    id: 1,
    title: 'Grid System Setup',
    description: 'Install the suspension grid system first. Ensure the main runners and cross tees are level and properly spaced (typically 2ft x 2ft or 2ft x 4ft).',
  },
  {
    id: 2,
    title: 'Surface Preparation',
    description: 'For direct mount tiles, ensure the ceiling surface is clean, dry, and structurally sound. Mark guidelines from the center of the room.',
  },
  {
    id: 3,
    title: 'Adhesive Application',
    description: 'Apply construction adhesive in a zigzag pattern on the back of the tile. For drop-in tiles, simply place them in the grid.',
  },
  {
    id: 4,
    title: 'Tile Placement',
    description: 'Press the tile firmly against the ceiling, holding for 30 seconds. Work from the center outward for best results.',
  },
  {
    id: 5,
    title: 'Edge Tiles & Finishing',
    description: 'Measure and cut border tiles to fit. Seal any gaps with paintable caulk. Apply paint if using paintable tiles.',
  },
];

const Installation = () => {
  const [activeTab, setActiveTab] = useState<'self-adhesive' | 'ceiling-tiles'>('self-adhesive');

  const currentSteps = activeTab === 'self-adhesive' ? SELF_ADHESIVE_STEPS : CEILING_TILE_STEPS;

  return (
    <Layout>
      {/* Hero Section - Full Viewport Split Layout matching Blog style */}
      <section className="min-h-screen flex items-center justify-center bg-white overflow-hidden pt-20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
            {/* Text Content */}
            <div className="flex-1 max-w-xl text-center md:text-left order-2 md:order-1 md:pl-20">
              <h1 className="text-4xl md:text-5xl font-serif leading-[1.1] mb-6 text-[#2C3E50] animate-fade-in-up">
                Master the Art of <br />
                <span className="italic text-[#4B99AD]">Perfect Installation</span>
              </h1>
              <p className="text-lg md:text-xl text-secondary/80 font-light mb-8 max-w-md mx-auto md:mx-0 leading-relaxed animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                Expert guides, technical specifications, and step-by-step videos to help you achieve a professional finish with Nova products.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <a href="#guides" className="px-8 py-4 bg-[#4B99AD] text-white rounded-full font-bold text-sm tracking-widest uppercase hover:bg-[#3d8395] transition-all shadow-lg hover:shadow-[#4B99AD]/30 hover:-translate-y-1">
                  View Guides
                </a>
                <Button variant="outline" className="rounded-full px-8 py-4 text-sm">
                  Watch Tutorials
                </Button>
              </div>
            </div>

            {/* Hero Illustration - Area cleared for a clean PNG icon */}
            <div className="flex-1 w-full max-w-lg order-1 md:order-2 relative md:pr-20">
              <div className="relative z-10 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <img
                  src="/installation.webp"
                  alt="Installation Guide Illustration"
                  className="w-full h-auto object-contain"
                  onError={(e) => {
                    // Fallback without any box shadow or background
                    e.currentTarget.src = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop";
                    e.currentTarget.className = "w-full h-auto object-cover rounded-3xl";
                  }}
                />
              </div>
              {/* Subtle background glow removed for maximum icon focus */}
            </div>
          </div>
        </div>
      </section>

      {/* Anchor for guides */}
      <div id="guides"></div>

      {/* Tab Navigation */}
      <Section variant="content" className="border-t border-gray-100 !pt-8 !pb-0 !min-h-0">
        <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
          <button
            onClick={() => setActiveTab('self-adhesive')}
            className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-medium transition-all duration-300 ${activeTab === 'self-adhesive'
              ? 'bg-accent text-white shadow-lg shadow-accent/30'
              : 'bg-gray-50 text-secondary hover:bg-gray-100 border border-gray-200'
              }`}
          >
            <Square className="w-5 h-5" />
            20x20 Inch Self Adhesive Wall Panels
          </button>
          <button
            onClick={() => setActiveTab('ceiling-tiles')}
            className={`flex-1 flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-medium transition-all duration-300 ${activeTab === 'ceiling-tiles'
              ? 'bg-accent text-white shadow-lg shadow-accent/30'
              : 'bg-gray-50 text-secondary hover:bg-gray-100 border border-gray-200'
              }`}
          >
            <Layers className="w-5 h-5" />
            Decorative Ceiling Tiles and Wall Panels
          </button>
        </div>
      </Section>

      {/* Installation Steps + Video - Full Viewport */}
      <Section variant="content" className="!pt-10 !pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto px-4 md:px-6">
          {/* Steps Side */}
          <div className="bg-gray-50/50 rounded-2xl p-6 md:p-8">
            <SectionHeader
              title="Step-by-Step Process"
              subtitle={activeTab === 'self-adhesive' ? 'For 20x20 Inch Self Adhesive Wall Panels' : 'For Decorative Ceiling Tiles and Wall Panels'}
              compact
            />
            <div className="space-y-4 mt-6">
              {currentSteps.map((step, index) => (
                <div key={step.id} className="flex gap-4 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="pt-0.5">
                    <h3 className="text-sm font-semibold mb-1 text-primary">{step.title}</h3>
                    <p className="text-secondary text-xs leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Video + Downloads Side */}
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-2xl aspect-video flex items-center justify-center relative group cursor-pointer overflow-hidden shadow-lg">
              <img
                src={activeTab === 'self-adhesive'
                  ? "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop"
                  : "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=800&auto=format&fit=crop"
                }
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                alt="Video Thumbnail"
              />
              <PlayCircle size={60} className="text-white relative z-10 opacity-90 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-6 text-white text-xs font-bold tracking-widest uppercase">
                Watch {activeTab === 'self-adhesive' ? 'Self-Adhesive' : 'Ceiling Tile'} Tutorial
              </span>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="text-base font-bold mb-4 text-primary">Downloads</h3>
              <div className="space-y-3">
                <button className="flex items-center justify-between w-full p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group">
                  <div className="flex items-center">
                    <FileText size={18} className="text-secondary group-hover:text-primary mr-3" />
                    <span className="text-sm font-medium text-primary">
                      {activeTab === 'self-adhesive' ? 'Self-Adhesive Installation Manual' : 'Ceiling Tile Installation Manual'} (PDF)
                    </span>
                  </div>
                  <Download size={16} className="text-gray-400" />
                </button>
                <button className="flex items-center justify-between w-full p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group">
                  <div className="flex items-center">
                    <FileText size={18} className="text-secondary group-hover:text-primary mr-3" />
                    <span className="text-sm font-medium text-primary">Technical Data Sheet</span>
                  </div>
                  <Download size={16} className="text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section - Full Viewport */}
      <section className="snap-section-cta bg-white border-t border-gray-100">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-light mb-6 text-primary">Need Professional Help?</h2>
            <p className="text-lg text-secondary mb-8 leading-relaxed">
              We have a network of certified installers across the country who can help execute your project to perfection.
            </p>
            <div className="flex justify-center">
              <WhatsAppButton 
                message="Hello Nova Decorative! 🏢 I need professional help with installing your premium panels. ✨ Kindly guide me on finding a certified installer. 🛠️"
                label="Get Professional Help"
                withArrow
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Installation;