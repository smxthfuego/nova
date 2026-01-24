import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Section, Button, Input } from '../components/UI';
import { CheckCircle } from 'lucide-react';

const Dealer = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      {/* Hero Section with Form - Full Viewport */}
      <section className="snap-section-hero bg-white">
        <div className="container py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left Content */}
            <div>
              <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-xs font-bold uppercase tracking-widest mb-6 rounded-full">Partner Program</span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-light mb-6 leading-tight text-primary">Grow Your Business with Nova</h1>
              <p className="text-secondary text-base md:text-lg mb-8 leading-relaxed max-w-lg">
                Join our network of elite dealers. Access exclusive pricing, marketing support, and a product range that sells itself.
              </p>
              <ul className="space-y-4 mb-8">
                {['High margins & volume incentives', 'Dedicated account manager', 'Marketing collateral support', 'Priority shipping'].map(item => (
                  <li key={item} className="flex items-center text-primary text-sm md:text-base">
                    <div className="p-1 bg-accent/10 rounded-full mr-3">
                      <CheckCircle size={16} className="text-accent" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Form */}
            <div className="bg-white text-primary p-8 rounded-2xl shadow-xl border border-gray-100">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-bold mb-4 text-primary">Become a Dealer</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <Input placeholder="First Name" required className="bg-white border border-gray-200" />
                    <Input placeholder="Last Name" required className="bg-white border border-gray-200" />
                  </div>
                  <Input placeholder="Company Name" required className="bg-white border border-gray-200" />
                  <Input type="email" placeholder="Email Address" required className="bg-white border border-gray-200" />
                  <Input type="tel" placeholder="Phone Number" required className="bg-white border border-gray-200" />
                  <Input placeholder="City / Region" required className="bg-white border border-gray-200" />
                  <Button fullWidth className="mt-4 py-3">Submit Application</Button>
                  <p className="text-xs text-secondary text-center mt-4">By submitting, you agree to our partner terms.</p>
                </form>
              ) : (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 text-green-600 rounded-full mb-4">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Application Received</h3>
                  <p className="text-secondary text-base">Our partnership team will review your details and contact you within 24 hours.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Partner Benefits - Full Viewport */}
      <Section variant="content" className="border-t border-gray-100">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-light mb-4 text-primary">Why Partner With Us?</h2>
          <p className="text-base md:text-lg text-secondary">We treat our dealers as extensions of our brand. Your success is our success.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="p-8 bg-white text-center hover:shadow-lg transition-all duration-300 rounded-2xl border border-gray-200 hover:border-gray-300">
            <h4 className="text-xl font-medium mb-3 text-primary">Sample Kits</h4>
            <p className="text-sm text-secondary leading-relaxed">Premium sample binders and display boards for your showroom.</p>
          </div>
          <div className="p-8 bg-white text-center hover:shadow-lg transition-all duration-300 rounded-2xl border border-gray-200 hover:border-gray-300">
            <h4 className="text-xl font-medium mb-3 text-primary">Training</h4>
            <p className="text-sm text-secondary leading-relaxed">Regular product knowledge sessions for your sales staff.</p>
          </div>
          <div className="p-8 bg-white text-center hover:shadow-lg transition-all duration-300 rounded-2xl border border-gray-200 hover:border-gray-300">
            <h4 className="text-xl font-medium mb-3 text-primary">Lead Gen</h4>
            <p className="text-sm text-secondary leading-relaxed">We route local customer enquiries directly to authorized dealers.</p>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default Dealer;