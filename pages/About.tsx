import React from 'react';
import { Layout } from '../components/Layout';
import { Award, Handshake, ShieldCheck, Building2, CheckCircle2, Sparkles, PenTool, Factory, Droplets, Wind, Flame, Star } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent" />,
      title: "Premium Quality",
      description: "Every product undergoes rigorous quality checks to meet international standards."
    },
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: "Design Excellence",
      description: "We collaborate with leading designers to create trend-setting patterns."
    },
    {
      icon: <Handshake className="w-8 h-8 text-accent" />,
      title: "Customer Focus",
      description: "Your satisfaction drives us, with personalized service and dedicated support."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-accent" />,
      title: "Innovation",
      description: "Constantly pushing boundaries with new materials and manufacturing techniques."
    }
  ];

  const milestones = [
    { year: "2008", event: "Founded as a boutique gypsum molding unit" },
    { year: "2012", event: "Expanded into 3D wall panels production" },
    { year: "2015", event: "Launched self-adhesive product line" },
    { year: "2018", event: "Opened 50,000 sq. ft. state-of-the-art facility" },
    { year: "2021", event: "Achieved ISO certification for quality management" },
    { year: "2024", event: "Leading manufacturer in architectural surfaces" },
  ];

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Hero Section - Split Layout matching Blog/Dealer */}
        <section className="min-h-screen flex items-center justify-center bg-white overflow-hidden pt-20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
              {/* Text Content */}
              <div className="flex-1 max-w-xl text-center md:text-left order-2 md:order-1 md:pl-10">
                <div className="mb-6 opacity-0 animate-[fadeIn_1s_ease-out_0.3s_forwards] flex justify-center md:justify-start">
                  <span className="inline-block py-1.5 px-5 border border-accent/20 rounded-full text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-accent/90 backdrop-blur-md bg-accent/5">
                    Est. 2010 • Architectural Excellence
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-6 text-[#2C3E50] animate-fade-in-up">
                  Crafting <br />
                  <span className="italic text-[#4B99AD]">Excellence</span>
                </h1>
                <p className="text-lg md:text-xl text-secondary/80 font-light mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                  With over 15 years of excellence in architectural surfaces, we've been transforming spaces across the nation with premium ceiling tiles and decorative wall panels.
                </p>

                {/* Minimal Stats integrated into hero */}
                <div className="grid grid-cols-3 gap-6 max-w-md mx-auto md:mx-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                  <div className="text-center md:text-left">
                    <div className="text-2xl md:text-3xl font-serif text-accent mb-1">15+</div>
                    <p className="text-secondary text-[10px] uppercase tracking-widest font-bold font-gilmer">Years</p>
                  </div>
                  <div className="text-center md:text-left border-x border-gray-100">
                    <div className="text-2xl md:text-3xl font-serif text-accent mb-1">1000+</div>
                    <p className="text-secondary text-[10px] uppercase tracking-widest font-bold">Projects</p>
                  </div>
                  <div className="text-center md:text-left">
                    <div className="text-2xl md:text-3xl font-serif text-accent mb-1">50K</div>
                    <p className="text-secondary text-[10px] uppercase tracking-widest font-bold">Sq. Ft.</p>
                  </div>
                </div>
              </div>

              {/* Hero Illustration/Image */}
              <div className="flex-1 w-full max-w-lg order-1 md:order-2 relative md:pr-10 mx-auto">
                <div className="relative z-10 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                  <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl luxury-shadow border border-gray-100 bg-white p-12">
                    <img
                      src="/logo.png"
                      alt="Nova Decorative Logo"
                      className="w-full h-full object-contain opacity-90 transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  {/* Floating Card Detail */}
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden md:block animate-bounce-slow">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-accent/10 rounded-xl">
                        <Award className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-primary">ISO Certified</div>
                        <div className="text-[10px] text-secondary text-gilmer">Quality Guaranteed</div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#4B99AD]/5 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-20 bg-white border-t border-gray-100">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-light text-primary mb-4">
                  Our <span className="text-accent">Story</span>
                </h2>
                <div className="space-y-4 text-base md:text-lg text-secondary leading-relaxed">
                  <p>
                    Founded in 2008 in India, Nova Decorative Industries began with a simple
                    vision: to provide world-class architectural surfaces that combine aesthetic
                    excellence with manufacturing precision.
                  </p>
                  <p>
                    What started as a small boutique gypsum molding unit has evolved into a
                    premier manufacturer of advanced architectural surfaces. We've successfully
                    completed over 1,000+ installations across residential, commercial, and
                    hospitality sectors.
                  </p>
                  <p>
                    Today, our 50,000 sq. ft. state-of-the-art facility utilizes cutting-edge
                    technology to produce 3D wall panels, PVC ceiling tiles, and acoustic solutions
                    that grace the interiors of 5-star hotels, corporate headquarters, and luxury
                    residences nationwide.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                  <img
                    src="/logo.png"
                    alt="Nova Decorative Industries"
                    className="w-full h-full object-contain p-12 bg-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-16 md:py-20 bg-white border-t border-gray-100">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-accent to-accent/70 p-0.5 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-white h-full p-8 rounded-2xl">
                  <h3 className="text-2xl font-light text-primary mb-4">Our <span className="text-accent">Mission</span></h3>
                  <ul className="space-y-4 text-secondary leading-relaxed">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                      <span>To elevate architectural interiors by engineering superior decorative surfaces that enhance building aesthetics and functionality.</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                      <span>To deliver premium solutions that consistently set new industry benchmarks for quality, design innovation, and environmental responsibility.</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                      <span>To commit to exceptional customer satisfaction through responsive support and personalized service that builds lasting partnerships.</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bg-gradient-to-br from-accent/70 to-accent p-0.5 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-white h-full p-8 rounded-2xl">
                  <h3 className="text-2xl font-light text-primary mb-4">Our <span className="text-accent">Vision</span></h3>
                  <ul className="space-y-4 text-secondary leading-relaxed">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                      <span>To become the most trusted name in India's architectural surfaces industry, recognized for integrity and uncompromising quality.</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                      <span>To be synonymous with cutting-edge innovation, constantly integrating sustainable materials and advanced manufacturing techniques.</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                      <span>To achieve a future where our products define premium spaces and inspire design excellence in every project we touch.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-20 bg-white border-t border-gray-100">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light text-primary mb-4">
                Our Core <span className="text-accent">Values</span>
              </h2>
              <p className="text-lg text-secondary">
                The principles that drive everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {values.map((value, index) => (
                <div key={index} className="border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white">
                  <div className="p-6 md:p-8 text-center">
                    <div className="mb-6 flex justify-center">
                      {value.icon}
                    </div>
                    <h3 className="text-lg font-medium text-primary mb-3">
                      {value.title}
                    </h3>
                    <p className="text-secondary text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 md:py-20 bg-white border-t border-gray-100">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light text-primary mb-4">
                Our <span className="text-accent">Journey</span>
              </h2>
              <p className="text-lg text-secondary">
                Milestones in our success story
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-0.5 h-full bg-accent/20"></div>

                {milestones.map((milestone, index) => (
                  <div key={index} className={`relative flex items-center mb-8 ${index % 2 !== 0 ? 'md:justify-end' : ''}`}>
                    <div className={`w-full md:max-w-md pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                      <div className="border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition-all bg-white">
                        <div className="p-5">
                          <div className="flex items-center space-x-4">
                            <div className="text-xl md:text-2xl font-light text-accent">
                              {milestone.year}
                            </div>
                            <div className="h-8 w-px bg-gray-200"></div>
                            <div className="text-secondary text-sm md:text-base">
                              {milestone.event}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-white shadow-md"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Manufacturing Excellence */}
        <section className="py-16 md:py-20 bg-white border-t border-gray-100">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light mb-4 text-primary">
                Manufacturing <span className="text-accent">Excellence</span>
              </h2>
              <p className="text-lg text-secondary">
                State-of-the-art facility driving innovation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
              <div className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:shadow-lg transition-shadow">
                <Factory className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-medium mb-3 text-primary">Advanced Technology</h3>
                <p className="text-secondary text-sm">
                  Cutting-edge machinery for precision manufacturing and quality control
                </p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:shadow-lg transition-shadow">
                <PenTool className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-medium mb-3 text-primary">Design Studio</h3>
                <p className="text-secondary text-sm">
                  In-house design team creating exclusive patterns and finishes
                </p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:shadow-lg transition-shadow">
                <ShieldCheck className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-medium mb-3 text-primary">Quality Assurance</h3>
                <p className="text-secondary text-sm">
                  ISO-certified processes ensuring every product meets strict standards
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className="py-16 md:py-20 bg-white border-t border-gray-100">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-light mb-4 text-primary">
                Product <span className="text-accent">Advantages</span>
              </h2>
              <p className="text-lg text-secondary max-w-2xl mx-auto">
                Our products are engineered with quality and durability in mind
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
              <div className="bg-white rounded-2xl p-6 md:p-8 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-medium mb-2 text-primary">A Rated</h3>
                <p className="text-secondary text-sm">
                  Premium quality certified products
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 md:p-8 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Droplets className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-medium mb-2 text-primary">Water Resistant</h3>
                <p className="text-secondary text-sm">
                  Moisture-proof for any environment
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 md:p-8 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wind className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-medium mb-2 text-primary">Dust Proof</h3>
                <p className="text-secondary text-sm">
                  Easy to clean and maintain
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 md:p-8 text-center border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Flame className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-medium mb-2 text-primary">Fire Resistant</h3>
                <p className="text-secondary text-sm">
                  Safe and fire-retardant materials
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;