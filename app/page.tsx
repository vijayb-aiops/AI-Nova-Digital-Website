'use client';

import React, { useState, useRef } from 'react';
import { 
  Cpu, 
  Cloud, 
  ShieldCheck, 
  Database, 
  ArrowRight, 
  Menu, 
  X, 
  Mail, 
  Phone, 
  MapPin,
  Globe,
  Zap,
  Layers,
  BarChart
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Hero3D from '@/app/components/Hero3D';
import emailjs from '@emailjs/browser';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const services = [
    {
      title: "Artificial Intelligence",
      description: "Custom LLMs, computer vision, and predictive analytics tailored for enterprise scale.",
      icon: <Cpu className="w-8 h-8 text-blue-500" />,
    },
    {
      title: "Cloud Solutions",
      description: "Architecting resilient, scalable multi-cloud environments on AWS, Azure, and GCP.",
      icon: <Cloud className="w-8 h-8 text-cyan-500" />,
    },
    {
      title: "DevOps Excellence",
      description: "Automating CI/CD pipelines and infrastructure as code for rapid, reliable delivery.",
      icon: <Zap className="w-8 h-8 text-purple-500" />,
    },
    {
      title: "MLOps Strategy",
      description: "Bridging the gap between ML development and production with robust operational frameworks.",
      icon: <Layers className="w-8 h-8 text-indigo-500" />,
    },
    {
      title: "Data Engineering",
      description: "Building high-performance data pipelines and warehouses for real-time insights.",
      icon: <Database className="w-8 h-8 text-emerald-500" />,
    },
    {
      title: "Cybersecurity",
      description: "Advanced threat detection and zero-trust architecture for modern digital assets.",
      icon: <ShieldCheck className="w-8 h-8 text-rose-500" />,
    }
  ];

  const industries = [
    "Finance", "Healthcare", "Retail", "Manufacturing", "Energy", "Logistics"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Note: In a real production app, these would be environment variables
      // For this demonstration, we'll use placeholders that the user can fill
      // await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY');
      
      // Simulating API call for demonstration
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSubmitStatus('success');
      formRef.current.reset();
    } catch (error) {
      console.error('Email error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[60]"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="font-bold text-xl">A</span>
            </div>
            <span className="font-bold text-xl tracking-tight">AI NOVA <span className="text-blue-500">DIGITAL</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#industries" className="hover:text-white transition-colors">Industries</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="px-5 py-2.5 bg-white text-black rounded-full hover:bg-gray-200 transition-all">
              Get Started
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#0a0a0a] pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-semibold">
              <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#industries" onClick={() => setIsMenuOpen(false)}>Industries</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-blue-500">Contact Us</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <Hero3D />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-blue-400 uppercase bg-blue-400/10 border border-blue-400/20 rounded-full">
                Next-Gen IT Consulting
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-8">
                Architecting the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Intelligence</span> of Tomorrow.
              </h1>
              <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                AI Nova Digital Inc. empowers enterprises with cutting-edge AI, Cloud, and MLOps solutions. We transform complex challenges into competitive advantages.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all group"
                >
                  Explore Services <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-semibold transition-all"
                >
                  View Case Studies
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            {...fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Our Core Expertise</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Comprehensive technology solutions designed to scale your business and optimize performance.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                whileHover={{ y: -10, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/50 transition-all group"
              >
                <div className="mb-6 p-3 bg-white/5 rounded-xl w-fit group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">Serving Diverse Industries</h2>
              <p className="text-gray-400 text-lg mb-8">
                We don't believe in one-size-fits-all. Our experts bring deep domain knowledge to solve industry-specific challenges across the global market.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {industries.map((industry, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    {industry}
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <div className="h-48 bg-gradient-to-br from-blue-600/20 to-transparent rounded-2xl border border-white/10 flex items-center justify-center">
                  <BarChart className="w-12 h-12 text-blue-500" />
                </div>
                <div className="h-64 bg-gradient-to-br from-purple-600/20 to-transparent rounded-2xl border border-white/10 flex items-center justify-center">
                  <Globe className="w-12 h-12 text-purple-500" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-64 bg-gradient-to-br from-cyan-600/20 to-transparent rounded-2xl border border-white/10 flex items-center justify-center">
                  <ShieldCheck className="w-12 h-12 text-cyan-500" />
                </div>
                <div className="h-48 bg-gradient-to-br from-emerald-600/20 to-transparent rounded-2xl border border-white/10 flex items-center justify-center">
                  <Database className="w-12 h-12 text-emerald-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-3xl border border-white/10 p-8 lg:p-16"
          >
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl lg:text-5xl font-bold mb-6">Let's Build the Future</h2>
                <p className="text-gray-400 text-lg mb-10">
                  Ready to accelerate your digital transformation? Contact our team of experts for a consultation.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase font-semibold">Email Us</p>
                      <p className="text-lg">hello@ainovadigital.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                      <Phone className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase font-semibold">Call Us</p>
                      <p className="text-lg">+1 (555) 000-0000</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 uppercase font-semibold">Visit Us</p>
                      <p className="text-lg">Silicon Valley, CA</p>
                    </div>
                  </div>
                </div>
              </div>

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Full Name</label>
                    <input 
                      required
                      name="user_name"
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" 
                      placeholder="John Doe" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Email Address</label>
                    <input 
                      required
                      name="user_email"
                      type="email" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" 
                      placeholder="john@company.com" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Service Interest</label>
                  <select 
                    name="service"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                  >
                    <option className="bg-[#0a0a0a]">Artificial Intelligence</option>
                    <option className="bg-[#0a0a0a]">Cloud Solutions</option>
                    <option className="bg-[#0a0a0a]">DevOps / MLOps</option>
                    <option className="bg-[#0a0a0a]">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Message</label>
                  <textarea 
                    required
                    name="message"
                    rows={4} 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors" 
                    placeholder="Tell us about your project..." 
                  />
                </div>
                
                <button 
                  disabled={isSubmitting}
                  type="submit"
                  className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                    submitStatus === 'success' ? 'bg-green-600' : 
                    submitStatus === 'error' ? 'bg-red-600' : 
                    'bg-blue-600 hover:bg-blue-700'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : submitStatus === 'success' ? (
                    'Message Sent!'
                  ) : submitStatus === 'error' ? (
                    'Error Sending'
                  ) : (
                    'Send Message'
                  )}
                </button>
                
                {submitStatus === 'success' && (
                  <p className="text-green-400 text-sm text-center">Thank you! We'll get back to you shortly.</p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center">
              <span className="font-bold text-sm">A</span>
            </div>
            <span className="font-bold tracking-tight">AI NOVA DIGITAL</span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 AI Nova Digital Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
