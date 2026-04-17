import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Send, Clock, ShieldCheck, PenTool, Truck } from "lucide-react";
import SendButton from "@/components/ui/send-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/components/SEO";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Format the message for WhatsApp
    const whatsappMessage = 
      `*🌟 NEW WEBSITE INQUIRY 🌟*%0A%0A` +
      `*Form:* Contact Us%0A` +
      `*Name:* ${formData.fullName}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Phone:* ${formData.phone || 'Not provided'}%0A` +
      `*Subject:* ${formData.subject}%0A%0A` +
      `*Message:*%0A${formData.message}%0A%0A` +
      `_Sent from Nova Decorative Website_`;

    // WhatsApp number
    const whatsappNumber = "919558011107"; // Updated to Nova Decorative contact

    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, '_blank');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <SEO
        title="Contact Us - Get in Touch with Nova Decorative"
        description="Contact Nova Decorative for premium 3D wall panels, ceiling tiles, and decorative surfaces. Call +91-9558011107 or visit our showroom. Expert consultation and support available."
        keywords="contact nova decorative, wall panel supplier, ceiling tile dealer, decorative panel showroom, interior design consultation, architectural surfaces india"
        canonicalUrl="/contact"
        ogType="website"
      />
      <div className="w-full bg-white">
        <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 bg-white overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

        <div className="container mx-auto max-w-7xl relative z-10 text-center mt-16 md:mt-24">
          <h1 className="text-4xl md:text-5xl lg:text-7xl max-md:text-3xl font-light mb-6 text-primary tracking-tight">
            Let's Transform Your <span className="font-serif italic text-accent">Space</span>
          </h1>
          <p className="text-lg md:text-xl max-md:text-sm text-secondary font-light max-w-2xl mx-auto leading-relaxed px-4">
            Whether you're looking for premium ceiling tiles, wall panels, or a complete design consultation, we're here to bring your vision to life.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">

            {/* Contact Information */}
            <div className="space-y-10">
              <div>
                <h2 className="text-3xl font-light text-primary mb-6">Contact Information</h2>
                <p className="text-secondary leading-relaxed mb-8">
                  Visit our showroom to see our collection in person, or reach out to us directly. We're committed to providing exceptional service for all your decorative needs.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 transition-colors hover:border-accent/20 hover:shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-accent">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-primary mb-1">The Office</h3>
                      <p className="text-secondary text-sm leading-relaxed">
                        217 Amar Arcade 1 Manhar plot Opp.Rajkot Peoples co op bank Rajkot-360002
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 transition-colors hover:border-accent/20 hover:shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-accent">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-primary mb-1">Phone</h3>
                      <p className="text-secondary text-sm">
                        <a href="tel:+919558011107" className="hover:text-accent transition-colors">+91 95580 11107</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 transition-colors hover:border-accent/20 hover:shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-accent">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-primary mb-1">Email</h3>
                      <p className="text-secondary text-sm">
                        <a href="mailto:info@novadecorative.com" className="hover:text-accent transition-colors">info@novadecorative.com</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 transition-colors hover:border-accent/20 hover:shadow-sm">
                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-accent">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-primary mb-1">Business Hours</h3>
                      <p className="text-secondary text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mini Features Grid */}
              <div className="grid grid-cols-3 max-md:grid-cols-1 gap-6 pt-8 border-t border-gray-100">
                <div className="text-center group">
                  <div className="mx-auto w-12 h-12 rounded-full bg-accent/5 flex items-center justify-center mb-3 group-hover:bg-accent/10 transition-colors">
                    <ShieldCheck className="w-6 h-6 text-accent" strokeWidth={1.5} />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Premium Quality</h4>
                </div>
                <div className="text-center group">
                  <div className="mx-auto w-12 h-12 rounded-full bg-accent/5 flex items-center justify-center mb-3 group-hover:bg-accent/10 transition-colors">
                    <Truck className="w-6 h-6 text-accent" strokeWidth={1.5} />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Worldwide Delivery</h4>
                </div>
                <div className="text-center group">
                  <div className="mx-auto w-12 h-12 rounded-full bg-accent/5 flex items-center justify-center mb-3 group-hover:bg-accent/10 transition-colors">
                    <PenTool className="w-6 h-6 text-accent" strokeWidth={1.5} />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Custom Designs</h4>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="relative">
              <Card className="bg-white border-none shadow-2xl shadow-gray-200/50">
                <CardContent className="p-8 md:p-10">
                  <div className="mb-8">
                    <h3 className="text-2xl font-light text-primary mb-2">Send us a message</h3>
                    <p className="text-sm text-secondary">Fill out the form below and we'll get back to you shortly.</p>
                  </div>

                  <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">Name</label>
                        <Input
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Your Name"
                          className="bg-white border-gray-100 focus:bg-white focus:border-accent transition-all h-11"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-secondary">Phone</label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 Phone Number"
                          className="bg-white border-gray-100 focus:bg-white focus:border-accent transition-all h-11"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-secondary">Email</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        className="bg-white border-gray-100 focus:bg-white focus:border-accent transition-all h-11"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-secondary">Subject</label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="Project Inquiry / Product Question"
                        className="bg-white border-gray-100 focus:bg-white focus:border-accent transition-all h-11"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-secondary">Message</label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your project requirements..."
                        rows={4}
                        className="bg-white border-gray-100 focus:bg-white focus:border-accent transition-all resize-none"
                        required
                      />
                    </div>

                    <SendButton type="submit" className="w-full shadow-none">
                      <span className="flex items-center justify-center gap-2">
                        <Send className="h-4 w-4" />
                        Send Message
                      </span>
                    </SendButton>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Quick Contact Section */}
      <section className="py-12 px-4 sm:px-6 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-light text-primary mb-4">Need Quick Assistance?</h3>
            <p className="text-secondary mb-6 leading-relaxed">
              Chat with us directly on WhatsApp for instant support, product inquiries, or project discussions.
            </p>
            <a
              href="https://wa.me/919558011107"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.106"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
    </>
  );
};

export default Contact;