import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Section, Button, Input } from '../components/UI';
import { CheckCircle } from 'lucide-react';

const Dealer = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    type: '',
    location: '',
    description: ''
  });
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const toggleProduct = (product: string) => {
    setSelectedProducts(prev => 
      prev.includes(product) 
        ? prev.filter(p => p !== product) 
        : [...prev, product]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Format message for WhatsApp
    const whatsappMessage = 
      `*🌟 NEW DEALER APPLICATION 🌟*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Company:* ${formData.company}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Location:* ${formData.location}%0A` +
      `*Type:* ${formData.type || 'Not specified'}%0A%0A` +
      `*Products:* ${selectedProducts.join(', ') || 'None selected'}%0A%0A` +
      `*Message:*%0A${formData.description || 'No additional requirements'}%0A%0A` +
      `_Sent from Nova Decorative Website_`;

    const whatsappNumber = "919558011107";
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');
    
    setSubmitted(true);
  };

  return (
    <Layout>
      {/* Hero Section - Split Layout matching Blog page */}
      <section className="min-h-screen flex items-center justify-center bg-white overflow-hidden pt-20">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="max-w-xl text-center md:text-left order-2 md:order-1 md:pl-10">

              <h1 className="text-4xl md:text-5xl font-serif leading-[1.1] mb-6 text-[#2C3E50] animate-fade-in-up">
                Grow Your Business <br />
                with <span className="italic text-[#4B99AD]">Premium Design</span>
              </h1>
              <p className="text-lg md:text-xl text-secondary/80 font-light mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                Join our network of elite dealers. Access exclusive pricing, marketing support, and a product range that transforms spaces effortlessly.
              </p>
              <ul className="space-y-4 mb-10 overflow-hidden">
                {['High margins & volume incentives', 'Dedicated account management', 'Marketing collateral support', 'Priority global shipping'].map((item, i) => (
                  <li key={item} className="flex items-center text-primary text-sm md:text-base animate-slide-in-right" style={{ animationDelay: `${i * 100 + 200}ms` }}>
                    <div className="p-1.5 bg-[#4B99AD]/10 rounded-full mr-4">
                      <CheckCircle size={18} className="text-[#4B99AD]" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Side Illustration */}
            <div className="flex-1 w-full max-w-lg order-1 md:order-2 relative md:pr-10 mx-auto">
              <div className="relative z-10 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <img
                  src="/dealership.webp" // Placeholder
                  alt="Partner Program Illustration"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#4B99AD]/5 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Dealer Application Form Section - Curved & Elegant */}
      <section className="py-20 bg-white">
        <div className="container max-w-4xl px-4">
          <div className="bg-white p-10 md:p-14 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 border border-gray-100 animate-scale-in">
            {!submitted ? (
              <>
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#2C3E50] mb-4">Dealer Application Form</h2>
                  <p className="text-secondary max-w-md mx-auto text-base">Please provide your business details for a personalized partnership quote.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="space-y-2.5">
                      <label className="text-sm font-semibold text-[#2C3E50] ml-1" htmlFor="name">Full Name *</label>
                      <input
                        className="flex h-12 w-full rounded-2xl border border-gray-200 bg-white px-5 py-2 text-base placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4B99AD]/30 focus:border-[#4B99AD] transition-all duration-300"
                        id="name"
                        required
                        placeholder="e.g., Jane Smith"
                        value={formData.name}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-2.5">
                      <label className="text-sm font-semibold text-[#2C3E50] ml-1" htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        className="flex h-12 w-full rounded-2xl border border-gray-200 bg-white px-5 py-2 text-base placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4B99AD]/30 focus:border-[#4B99AD] transition-all duration-300"
                        id="email"
                        required
                        placeholder="jane@business.com"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="space-y-2.5">
                      <label className="text-sm font-semibold text-[#2C3E50] ml-1" htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        className="flex h-12 w-full rounded-2xl border border-gray-200 bg-white px-5 py-2 text-base placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4B99AD]/30 focus:border-[#4B99AD] transition-all duration-300"
                        id="phone"
                        required
                        placeholder="+91 00000 00000"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-2.5">
                      <label className="text-sm font-semibold text-[#2C3E50] ml-1" htmlFor="company">Company Name *</label>
                      <input
                        className="flex h-12 w-full rounded-2xl border border-gray-200 bg-white px-5 py-2 text-base placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4B99AD]/30 focus:border-[#4B99AD] transition-all duration-300"
                        id="company"
                        required
                        placeholder="Your Firm Name"
                        value={formData.company}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="space-y-2.5">
                      <label className="text-sm font-semibold text-[#2C3E50] ml-1" htmlFor="type">Business Type</label>
                      <div className="relative">
                        <select
                          className="flex h-12 w-full appearance-none rounded-2xl border border-gray-200 bg-white px-5 py-2 text-sm placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4B99AD]/30 focus:border-[#4B99AD] transition-all duration-300"
                          id="type"
                          value={formData.type}
                          onChange={handleInputChange}
                        >
                          <option value="" disabled>Select business type</option>
                          <option value="retailer">Retailer / Showroom</option>
                          <option value="distributor">Distributor / Wholesaler</option>
                          <option value="architect">Architect / Designer</option>
                          <option value="contractor">Contractor / Builder</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      <label className="text-sm font-semibold text-[#2C3E50] ml-1" htmlFor="location">City / Region *</label>
                      <input
                        className="flex h-12 w-full rounded-2xl border border-gray-200 bg-white px-5 py-2 text-base placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4B99AD]/30 focus:border-[#4B99AD] transition-all duration-300"
                        id="location"
                        required
                        placeholder="e.g., Mumbai, MH"
                        value={formData.location}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <label className="text-sm font-semibold text-[#2C3E50] ml-1 block">Products of Interest</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 bg-gray-50/50 p-6 rounded-3xl border border-gray-100/50">
                      {['20x20 Inch Self Adhesive Wall Panels', 'Ceiling Tiles', '3D Wall Panels', 'Jharukha Series', 'Mirror Series', 'Full Collection'].map((item) => (
                        <div key={item} className="flex items-start group cursor-pointer">
                          <div className="relative flex items-center mt-0.5">
                            <input
                              type="checkbox"
                              id={item}
                              className="peer h-5 w-5 rounded-lg border-gray-300 text-[#4B99AD] focus:ring-[#4B99AD] cursor-pointer transition-all appearance-none border checked:bg-[#4B99AD] checked:border-transparent"
                              checked={selectedProducts.includes(item)}
                              onChange={() => toggleProduct(item)}
                            />
                            <svg className="absolute w-3.5 h-3.5 text-white pointer-events-none hidden peer-checked:block left-[3px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                          </div>
                          <label
                            htmlFor={item}
                            className="text-sm font-medium text-secondary ml-3 cursor-pointer group-hover:text-[#4B99AD] transition-colors"
                          >
                            {item}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <label className="text-sm font-semibold text-[#2C3E50] ml-1" htmlFor="description">Message / Requirements</label>
                    <textarea
                      className="flex w-full rounded-[2rem] border border-gray-200 bg-white px-6 py-4 text-sm placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4B99AD]/30 focus:border-[#4B99AD] min-h-[140px] transition-all duration-300"
                      id="description"
                      placeholder="Please describe your business model, current scale, and how you plan to showcase Nova products..."
                      value={formData.description}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>

                  <button
                    className="inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-2xl text-base font-bold tracking-widest ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B99AD] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-[#4B99AD] text-white hover:bg-[#3d8395] h-14 px-10 py-2 w-full shadow-xl shadow-[#4B99AD]/20 hover:shadow-2xl hover:shadow-[#4B99AD]/30 hover:-translate-y-1 uppercase"
                    type="submit"
                  >
                    Submit Application
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" /></svg>
                  </button>
                  <p className="text-[11px] text-secondary/60 text-center font-medium uppercase tracking-tighter">
                    By submitting, you agree to our authorized dealer terms & privacy policy.
                  </p>
                </form>
              </>
            ) : (
              <div className="text-center py-16 animate-fade-in-up">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#4B99AD]/10 text-[#4B99AD] rounded-full mb-8">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-[#2C3E50]">Application Received!</h3>
                <p className="text-secondary text-lg mb-8 max-w-sm mx-auto leading-relaxed">
                  Thank you for your interest. Our dealer coordinator will review your application and reach out within 24-48 business hours.
                </p>
                <div className="flex justify-center">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-8 py-3 rounded-full border border-[#4B99AD] text-[#4B99AD] font-bold hover:bg-[#4B99AD] hover:text-white transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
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