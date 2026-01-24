import React from 'react';
import { Layout } from '../components/Layout';
import { Section, SectionHeader, Button } from '../components/UI';
import { INSTALLATION_STEPS } from '../data';
import { Download, PlayCircle, FileText } from 'lucide-react';

const Installation = () => {
  return (
    <Layout>
      {/* Hero Section - Full Viewport */}
      <section className="snap-section-hero bg-white">
        <div className="container text-center py-20">
          <h1 className="text-4xl md:text-5xl font-light mb-4 text-primary">Installation <span className="text-accent">Guide</span></h1>
          <p className="text-lg text-secondary max-w-xl mx-auto leading-relaxed">
            Installing our panels is simple and quick. Follow our step-by-step guide for a flawless finish.
          </p>
        </div>
      </section>

      {/* Installation Steps + Video - Full Viewport */}
      <Section variant="content" className="border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Steps Side */}
          <div>
            <SectionHeader title="Step-by-Step Process" subtitle="For 3D Wall Panels & Self-Adhesive Sheets" compact />
            <div className="space-y-6">
              {INSTALLATION_STEPS.map((step, index) => (
                <div key={step.id} className="flex gap-5">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-base">
                    {index + 1}
                  </div>
                  <div className="pt-1">
                    <h3 className="text-base font-medium mb-2 text-primary">{step.title}</h3>
                    <p className="text-secondary text-sm leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Video + Downloads Side */}
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-2xl aspect-video flex items-center justify-center relative group cursor-pointer overflow-hidden shadow-lg">
              <img src="https://picsum.photos/id/180/800/450" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="Video Thumbnail" />
              <PlayCircle size={60} className="text-white relative z-10 opacity-90 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-6 text-white text-xs font-bold tracking-widest uppercase">Watch Video Tutorial</span>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <h3 className="text-base font-bold mb-4 text-primary">Downloads</h3>
              <div className="space-y-3">
                <button className="flex items-center justify-between w-full p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors group">
                  <div className="flex items-center">
                    <FileText size={18} className="text-secondary group-hover:text-primary mr-3" />
                    <span className="text-sm font-medium text-primary">Installation Manual (PDF)</span>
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
            <Button variant="primary" className="py-3 px-8">Find an Installer</Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Installation;