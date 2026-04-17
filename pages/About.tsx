import React from 'react';
import { motion } from 'motion/react';
import { Layout } from '../components/Layout';
import { Award, Handshake, ShieldCheck, Building2, CheckCircle2, Sparkles, PenTool, Factory, Droplets, Wind, Flame, Star, Target, Lightbulb } from 'lucide-react';
import SEO from '../components/SEO';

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
    { year: "2019", event: "Company established with a vision for architectural excellence" },
    { year: "2020", event: "Started exporting to USA, Canada, and Singapore" },
    { year: "2022", event: "Launched 20×20 inch Self-Adhesive Wall Panels" },
    { year: "2023", event: "Launched 3D Wall Panels" },
    { year: "2024", event: "Launched 20×40 inch Self-Adhesive Wall Panels" },
    { year: "2025", event: "Launched Pastel Colors and Mirror Panels" },
  ];

  return (
    <Layout>
      <SEO
        title="About Us - Premium Decorative Panel Manufacturer"
        description="Learn about Nova Decorative, India's leading manufacturer of premium 3D wall panels, ceiling tiles, and decorative surfaces. Committed to quality, innovation, and customer satisfaction since our inception."
        keywords="about nova decorative, wall panel manufacturer, ceiling tile manufacturer india, premium interior surfaces, architectural panels, decorative panel company"
        canonicalUrl="/about"
        ogType="website"
      />
      <div className="min-h-screen">
        {/* Hero Section - Split Layout matching Blog/Dealer */}
        <section className="min-h-screen flex items-center justify-center bg-white overflow-hidden pt-20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row max-lg:flex-col items-center justify-between gap-12 lg:gap-20">
              {/* Text Content */}
              <div className="flex-1 max-w-xl text-center md:text-left order-2 md:order-1 md:pl-10">
                <div className="mb-6 opacity-0 animate-[fadeIn_1s_ease-out_0.3s_forwards] flex justify-center md:justify-start">
                  <span className="inline-block py-1.5 px-5 border border-accent/20 rounded-full text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase text-accent/90 backdrop-blur-md bg-accent/5">
                    Est. 2019 • Architectural Excellence
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl max-md:text-3xl font-serif leading-[1.1] mb-6 text-[#2C3E50] animate-fade-in-up">
                  Crafting <br />
                  <span className="italic text-[#4B99AD]">Excellence</span>
                </h1>
                <p className="text-lg md:text-xl max-md:text-sm text-secondary/80 font-light mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                  With over 7 years of excellence in architectural surfaces, we've been transforming spaces across the nation with premium ceiling tiles and decorative wall panels.
                </p>

                {/* Minimal Stats integrated into hero */}
                <div className="grid grid-cols-3 gap-6 max-w-md mx-auto md:mx-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                  <div className="text-center md:text-left">
                    <div className="text-2xl md:text-3xl font-serif text-accent mb-1">7+</div>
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
                  <div className="relative">
                    <img
                      src="/nova3dlogo.webp"
                      alt="Nova Decorative Logo"
                      className="w-full h-full object-contain opacity-90 transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Story Section - Refined Editorial Layout */}
        <section className="relative py-20 md:py-24 bg-white overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <motion.div
              animate={{
                x: [0, 80, 0],
                y: [0, -40, 0],
                rotate: [0, 45, 0]
              }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -top-24 -left-24 w-80 h-80 bg-accent/5 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                x: [0, -60, 0],
                y: [0, 80, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 -right-32 w-[24rem] h-[24rem] bg-primary/5 rounded-full blur-[100px]"
            />
            <div className="absolute bottom-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-gray-100 to-transparent"></div>
          </div>

          <div className="container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* Image Column */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 order-2 lg:order-1"
              >
                <div className="relative group">
                  {/* Decorative Frame */}
                  <div className="absolute -inset-4 border border-accent/20 rounded-[3rem] -z-10 group-hover:inset-0 transition-all duration-700"></div>

                  <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl luxury-shadow border border-white">
                    <img
                      src="/nova-hq.webp" // Replaced with a more architectural placeholder
                      alt="Nova Manufacturing Excellence"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200";
                      }}
                    />

                    {/* Immersive Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-40"></div>

                    {/* Floating Detail Card */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white shadow-lg">
                          <Factory size={20} />
                        </div>
                        <div>
                          <div className="text-white font-bold text-sm uppercase tracking-widest">Global Standards</div>
                          <div className="text-white/70 text-[10px] uppercase tracking-wider">Manufacturing Hub</div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Text Column */}
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-8 lg:pl-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <span className="inline-block py-1 px-4 bg-accent/5 border border-accent/10 rounded-full text-[9px] font-bold tracking-[0.3em] uppercase text-accent mb-5">
                    Our Heritage
                  </span>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl max-md:text-2xl font-serif text-[#2C3E50] leading-tight tracking-tight">
                    The Nova <span className="italic text-[#4B99AD]">Narrative</span>
                  </h2>
                </motion.div>

                <div className="space-y-5 text-base md:text-lg text-secondary/80 font-light leading-relaxed">
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                  >
                    Founded in 2019, Nova Decorative began with a focused vision: to bridge the gap between architectural imagination and technical reality. What started as an ambitious venture has evolved into a pioneer of premium surface solutions.
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="border-l-4 border-accent/20 pl-6 py-1 italic font-serif text-[#4B99AD]/80"
                  >
                    "We don't just manufacture panels; we engineer the backdrop of modern living."
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                  >
                    Today, our state-of-the-art facility utilizes cutting-edge technology to produce 3D wall panels and acoustic solutions that grace the interiors of luxury hotels, corporate HQs, and premium residences nationwide.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="pt-4"
                >
                  <div className="flex flex-wrap gap-8 md:gap-10">
                    <div>
                      <div className="text-2xl font-light text-primary mb-1">1000+</div>
                      <div className="text-[9px] uppercase tracking-widest text-[#4B99AD] font-bold">Installations</div>
                    </div>
                    <div className="w-px h-6 bg-gray-100 place-self-center"></div>
                    <div>
                      <div className="text-2xl font-light text-primary mb-1">Nationwide</div>
                      <div className="text-[9px] uppercase tracking-widest text-[#4B99AD] font-bold">Presence</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Presence Section - Country Flags */}
        <section className="min-h-screen flex items-center justify-center py-20 md:py-24 bg-white border-t border-gray-100 relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/[0.02] rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/[0.02] rounded-full blur-[100px] pointer-events-none"></div>

          <div className="container relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="text-center mb-16 md:mb-20"
            >
              <span className="inline-block py-1 px-4 bg-accent/5 border border-accent/10 rounded-full text-[9px] font-bold tracking-[0.3em] uppercase text-accent mb-6">
                Global Reach
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl max-md:text-2xl font-serif text-[#2C3E50] mb-6 leading-tight">
                Trusted <span className="italic text-[#4B99AD]">Worldwide</span>
              </h2>
              <p className="text-lg md:text-xl max-md:text-sm text-secondary/70 font-light max-w-2xl mx-auto leading-relaxed">
                Our premium architectural surfaces grace spaces across continents, bringing Nova quality to discerning clients globally.
              </p>
            </motion.div>

            {/* Country Flags Grid - 5 per row */}
            <div className="grid grid-cols-5 max-md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
              {[
                {
                  name: "USA",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="900" height="600" fill="#B22234"/>
                      {Array.from({length: 7}, (_, i) => (
                        <rect key={i} y={i * 92.3} width="900" height="46.15" fill="#FFFFFF"/>
                      ))}
                      <rect width="360" height="315" fill="#3C3B6E"/>
                      <g fill="#FFFFFF">
                        {Array.from({length: 50}, (_, i) => {
                          const row = Math.floor(i / 10);
                          const col = i % 10;
                          const offsetX = row % 2 === 1 ? 18 : 0;
                          return (
                            <circle key={i} cx={36 + col * 36 + offsetX} cy={31.5 + row * 31.5} r="8"/>
                          );
                        })}
                      </g>
                    </svg>
                  )
                },
                {
                  name: "Canada",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="225" height="600" fill="#FF0000"/>
                      <rect x="225" width="450" height="600" fill="#FFFFFF"/>
                      <rect x="675" width="225" height="600" fill="#FF0000"/>
                      <g transform="translate(450,300)" fill="#FF0000">
                        <path d="M-60,-60 L-30,-30 L-45,-15 L-15,-45 L0,-30 L15,-45 L45,-15 L30,-30 L60,-60 L45,-45 L60,-30 L30,0 L45,15 L15,0 L0,15 L-15,0 L-45,15 L-30,0 L-60,-30 L-45,-45 Z"/>
                      </g>
                    </svg>
                  )
                },
                {
                  name: "Malaysia",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      {Array.from({length: 14}, (_, i) => (
                        <rect key={i} y={i * 42.86} width="900" height="42.86" fill={i % 2 === 0 ? "#CC0001" : "#FFFFFF"}/>
                      ))}
                      <rect width="450" height="300" fill="#010066"/>
                      <g transform="translate(225,150)">
                        <circle r="60" fill="#FCC116"/>
                        <circle cx="15" r="48" fill="#010066"/>
                        <g fill="#FCC116">
                          {Array.from({length: 14}, (_, i) => {
                            const angle = (i * 360 / 14 - 90) * Math.PI / 180;
                            return <circle key={i} cx={Math.cos(angle) * 75} cy={Math.sin(angle) * 75} r="6"/>;
                          })}
                        </g>
                      </g>
                    </svg>
                  )
                },
                {
                  name: "Singapore",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="900" height="300" fill="#ED2939"/>
                      <rect y="300" width="900" height="300" fill="#FFFFFF"/>
                      <circle cx="225" cy="150" r="60" fill="#FFFFFF"/>
                      <circle cx="240" cy="150" r="48" fill="#ED2939"/>
                      <g fill="#FFFFFF" transform="translate(225,150)">
                        {Array.from({length: 5}, (_, i) => (
                          <circle key={i} cx={Math.cos(i * 2 * Math.PI / 5 - Math.PI/2) * 25} cy={Math.sin(i * 2 * Math.PI / 5 - Math.PI/2) * 25} r="4"/>
                        ))}
                      </g>
                    </svg>
                  )
                },
                {
                  name: "Australia",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="900" height="600" fill="#012169"/>
                      <g fill="#FFFFFF">
                        <rect width="360" height="300"/>
                        <rect x="150" width="60" height="300" fill="#C8102E"/>
                        <rect y="120" width="360" height="60" fill="#C8102E"/>
                      </g>
                      <g fill="#FFFFFF">
                        <circle cx="675" cy="150" r="8"/>
                        <circle cx="750" cy="200" r="6"/>
                        <circle cx="720" cy="250" r="5"/>
                        <circle cx="800" cy="300" r="7"/>
                        <circle cx="650" cy="350" r="6"/>
                      </g>
                    </svg>
                  )
                },
                {
                  name: "Dubai",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="225" height="600" fill="#CE1126"/>
                      <rect x="225" width="675" height="200" fill="#009639"/>
                      <rect x="225" y="200" width="675" height="200" fill="#FFFFFF"/>
                      <rect x="225" y="400" width="675" height="200" fill="#000000"/>
                    </svg>
                  )
                },
                {
                  name: "India",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="900" height="200" fill="#FF9933"/>
                      <rect y="200" width="900" height="200" fill="#FFFFFF"/>
                      <rect y="400" width="900" height="200" fill="#138808"/>
                      <circle cx="450" cy="300" r="40" fill="none" stroke="#000080" strokeWidth="2"/>
                      <g stroke="#000080" strokeWidth="1" fill="#000080">
                        {Array.from({length: 24}, (_, i) => (
                          <line key={i} x1="450" y1="260" x2="450" y2="270" transform={`rotate(${i * 15} 450 300)`}/>
                        ))}
                      </g>
                    </svg>
                  )
                },
                {
                  name: "Vietnam",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="900" height="600" fill="#DA251D"/>
                      <g transform="translate(450,300)" fill="#FFFF00">
                        {Array.from({length: 5}, (_, i) => {
                          const angle = (i * 144 - 90) * Math.PI / 180;
                          return <circle key={i} cx={Math.cos(angle) * 80} cy={Math.sin(angle) * 80} r="12"/>;
                        })}
                      </g>
                    </svg>
                  )
                },
                {
                  name: "Mexico",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="300" height="600" fill="#006847"/>
                      <rect x="300" width="300" height="600" fill="#FFFFFF"/>
                      <rect x="600" width="300" height="600" fill="#CE1126"/>
                      <g transform="translate(450,300)">
                        <circle r="60" fill="#8B4513"/>
                        <path d="M-20,-40 L0,-60 L20,-40 L15,-20 L-15,-20 Z" fill="#228B22"/>
                      </g>
                    </svg>
                  )
                },
                {
                  name: "United Kingdom",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="900" height="600" fill="#012169"/>
                      <g fill="#FFFFFF">
                        <rect x="375" width="150" height="600"/>
                        <rect y="225" width="900" height="150"/>
                      </g>
                      <g fill="#C8102E">
                        <rect x="405" width="90" height="600"/>
                        <rect y="255" width="900" height="90"/>
                      </g>
                      <g fill="#FFFFFF" stroke="#C8102E" strokeWidth="30">
                        <path d="M0,0 L900,600 M900,0 L0,600"/>
                      </g>
                    </svg>
                  )
                },
                {
                  name: "Netherlands",
                  flag: (
                    <svg viewBox="0 0 900 600" className="w-full h-full">
                      <rect width="900" height="200" fill="#AE1C28"/>
                      <rect y="200" width="900" height="200" fill="#FFFFFF"/>
                      <rect y="400" width="900" height="200" fill="#21468B"/>
                    </svg>
                  )
                }
              ].map((country, index) => (
                <motion.div
                  key={country.name}
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                  className="group flex flex-col items-center"
                >
                  <div className="relative w-16 h-12 md:w-20 md:h-15 lg:w-24 lg:h-18 rounded-lg overflow-hidden shadow-lg border border-gray-200 group-hover:shadow-xl transition-all duration-300 mb-4">
                    {country.flag}
                  </div>
                  <span className="text-xs md:text-sm font-medium text-primary group-hover:text-accent transition-colors duration-300 text-center">
                    {country.name}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Bottom Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-center mt-16 md:mt-20"
            >
              <div className="flex justify-center items-center gap-8 md:gap-12">
                <div>
                  <div className="text-2xl md:text-3xl font-light text-accent mb-1">10+</div>
                  <div className="text-[10px] uppercase tracking-widest text-secondary font-bold">Countries</div>
                </div>
                <div className="w-px h-8 bg-gray-200"></div>
                <div>
                  <div className="text-2xl md:text-3xl font-light text-accent mb-1">5</div>
                  <div className="text-[10px] uppercase tracking-widest text-secondary font-bold">Continents</div>
                </div>
                <div className="w-px h-8 bg-gray-200"></div>
                <div>
                  <div className="text-2xl md:text-3xl font-light text-accent mb-1">Global</div>
                  <div className="text-[10px] uppercase tracking-widest text-secondary font-bold">Shipping</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision Section - Refined Editorial */}
        <section className="py-20 md:py-24 bg-white relative overflow-hidden border-t border-gray-100">
          {/* Subtle Branded Bloom */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-accent/[0.02] rounded-full blur-[100px] pointer-events-none"></div>

          <div className="container relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

              {/* Mission Column */}
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-12"
                >
                  <div className="flex items-center gap-5">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="w-16 h-16 rounded-2xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center justify-center relative overflow-hidden group shrink-0"
                    >
                      <div className="absolute inset-0 bg-accent/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                      <Target className="w-6 h-6 text-accent relative z-10" />
                    </motion.div>
                    <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent"></div>
                  </div>

                  <div>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl max-md:text-2xl font-serif text-[#2C3E50] mb-6 leading-[1.1]">
                      Our <span className="italic text-[#4B99AD] block md:inline">Mission</span>
                    </h3>
                  <div>
                    <p className="text-lg md:text-xl max-md:text-sm text-secondary/70 font-light leading-relaxed max-w-xl">
                      To redefine architectural boundaries by engineering <span className="text-primary font-medium">superior surfaces</span> that balance aesthetic poetry with manufacturing precision.
                    </p>
                  </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-4">
                    <div className="space-y-3">
                      <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-accent/60">Excellence</div>
                      <div className="h-0.5 w-8 bg-accent/20"></div>
                      <p className="text-sm text-secondary/60 leading-relaxed">Pioneering new standards in surface engineering and durability.</p>
                    </div>
                    <div className="space-y-3">
                      <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-accent/60">Partnership</div>
                      <div className="h-0.5 w-8 bg-accent/20"></div>
                      <p className="text-sm text-secondary/60 leading-relaxed">Building lifelong relationships through absolute transparency.</p>
                    </div>
                  </div>
                </motion.div>

                {/* Vertical Architectural Line */}
                <div className="absolute -left-10 md:-left-16 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-100 to-transparent hidden md:block"></div>
              </div>

              {/* Vision Column */}
              <div className="relative pt-12 lg:pt-32">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-12"
                >
                  <div className="flex items-center gap-5">
                    <motion.div
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                      className="w-16 h-16 rounded-2xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 flex items-center justify-center relative overflow-hidden group shrink-0"
                    >
                      <div className="absolute inset-0 bg-[#4B99AD]/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                      <Lightbulb className="w-6 h-6 text-[#4B99AD] relative z-10" />
                    </motion.div>
                    <div className="h-px flex-1 bg-gradient-to-r from-gray-200 to-transparent"></div>
                  </div>

                  <div>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl max-md:text-2xl font-serif text-[#2C3E50] mb-6 leading-[1.1]">
                      Our <span className="italic text-[#4B99AD] block md:inline">Vision</span>
                    </h3>
                  <div>
                    <p className="text-lg md:text-xl max-md:text-sm text-secondary/70 font-light leading-relaxed max-w-xl">
                      To be the silent orchestrator of <span className="text-primary font-medium">iconic spaces</span>, where every surface tells a story of innovation and enduring quality.
                    </p>
                  </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-4">
                    <div className="space-y-3">
                      <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#4B99AD]/60">Trust</div>
                      <div className="h-0.5 w-8 bg-[#4B99AD]/20"></div>
                      <p className="text-sm text-secondary/60 leading-relaxed">Becoming India's most respected architectural surface brand.</p>
                    </div>
                    <div className="space-y-3">
                      <div className="text-[10px] font-bold tracking-[0.4em] uppercase text-[#4B99AD]/60">Ecology</div>
                      <div className="h-0.5 w-8 bg-[#4B99AD]/20"></div>
                      <p className="text-sm text-secondary/60 leading-relaxed">Harmonizing advanced manufacturing with green responsibility.</p>
                    </div>
                  </div>
                </motion.div>

                {/* Dot Pattern Decorative */}
                <div className="absolute -right-12 -top-12 w-40 h-40 opacity-[0.03] pointer-events-none -z-10 hidden md:block" style={{ backgroundImage: 'radial-gradient(#000 1.5px, transparent 1.5px)', backgroundSize: '20px 20px' }}></div>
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

            <div className="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-6 md:gap-8">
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

        {/* Product Advantages Section - Premium Minimalist Grid */}
        <section className="py-24 md:py-32 bg-white relative overflow-hidden border-t border-gray-100">
          <div className="container relative z-10">
            <div className="text-center mb-16 md:mb-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-5xl font-serif text-[#2C3E50] mb-6">
                  Product <span className="italic text-[#4B99AD]">Advantages</span>
                </h2>
                <div className="h-1 w-12 bg-accent/20 mx-auto"></div>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 max-w-7xl mx-auto">
              {[
                {
                  title: "Fire A Rated",
                  desc: "Safety certified",
                  icon: <Flame className="w-7 h-7" />,
                  accent: "text-orange-500",
                  bg: "bg-orange-50/50"
                },
                {
                  title: "Water Resistant",
                  desc: "Moisture proof",
                  icon: <Droplets className="w-7 h-7" />,
                  accent: "text-blue-500",
                  bg: "bg-blue-50/50"
                },
                {
                  title: "Dust Proof",
                  desc: "Easy clean",
                  icon: <Sparkles className="w-7 h-7" />,
                  accent: "text-accent",
                  bg: "bg-accent/5"
                },
                {
                  title: "Light Weight",
                  desc: "Easy install",
                  icon: <Wind className="w-7 h-7" />,
                  accent: "text-teal-500",
                  bg: "bg-teal-50/50"
                }
              ].map((advantage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-[0_5px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] transition-all duration-500 text-center"
                >
                  <div className={`w-16 h-16 ${advantage.bg} rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 relative overflow-hidden`}>
                    <div className={`${advantage.accent} relative z-10`}>
                      {advantage.icon}
                    </div>
                  </div>

                  <h3 className="text-xl font-medium text-primary mb-3 tracking-tight">
                    {advantage.title}
                  </h3>
                  <p className="text-secondary/60 text-sm font-light tracking-wide uppercase">
                    {advantage.desc}
                  </p>

                  {/* Subtle hover indicator */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-accent/20 group-hover:w-12 transition-all duration-500"></div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Decorative Corner Element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/[0.01] rounded-full blur-[100px] pointer-events-none"></div>
        </section>
      </div>
    </Layout>
  );
};

export default About;