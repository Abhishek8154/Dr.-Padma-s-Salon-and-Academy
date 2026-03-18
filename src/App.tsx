/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight, 
  Star, 
  Scissors, 
  Sparkles, 
  GraduationCap, 
  CheckCircle2,
  Clock,
  ExternalLink
} from 'lucide-react';

// --- Constants ---
const BUSINESS_NAME = "Dr. Padma's Salon and Academy";
const PHONE_NUMBER = "+919833071330";
const WHATSAPP_NUMBER = "919833071330";
const ADDRESS = "Farad House, Marol Maroshi Rd, Christian Wadi, Marol, Andheri East, Mumbai, Maharashtra 400059, India";
const GOOGLE_MAPS_LINK = "https://maps.app.goo.gl/sTyx1L6vc52QHQSk9";

const SALON_SERVICES = [
  {
    category: "Hair Services",
    icon: <Scissors className="w-6 h-6" />,
    items: ["Haircut & Styling", "Hair Coloring", "Hair Spa & Treatment", "Hair Smoothening / Keratin"]
  },
  {
    category: "Beauty Services",
    icon: <Sparkles className="w-6 h-6" />,
    items: ["Facial & Skin Care", "Waxing & Threading", "Manicure & Pedicure"]
  },
  {
    category: "Makeup Services",
    icon: <Star className="w-6 h-6" />,
    items: ["Bridal Makeup", "Party Makeup", "Engagement Makeup"]
  }
];

const ACADEMY_COURSES = [
  { title: "Professional Beautician Course", duration: "3 Months", level: "Beginner to Advanced" },
  { title: "Hair Styling Course", duration: "1 Month", level: "Professional" },
  { title: "Advanced Makeup Course", duration: "45 Days", level: "Expert" },
  { title: "Bridal Makeup Training", duration: "15 Days", level: "Specialization" }
];

const TESTIMONIALS = [
  { name: "Anjali Sharma", role: "Salon Client", text: "The best hair spa experience I've ever had! Dr. Padma's team is truly professional and the results are amazing." },
  { name: "Priya Patel", role: "Academy Student", text: "I completed my professional beautician course here. The hands-on training and guidance were exceptional." },
  { name: "Sneha Gupta", role: "Bridal Client", text: "Thank you for the stunning bridal makeup! I felt like a princess on my big day. Highly recommended!" }
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80", // Salon Interior
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80", // Hair Styling
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80", // Makeup
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80", // Beauty Treatment
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80", // Academy Training
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=800&q=80"  // Products
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Academy', href: '#academy' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3 shadow-md' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#home" className="flex flex-col">
              <span className={`text-xl md:text-2xl font-bold font-serif ${scrolled ? 'text-gold' : 'text-white'}`}>Dr. Padma's</span>
              <span className={`text-[10px] uppercase tracking-[0.2em] font-sans ${scrolled ? 'text-gray-600' : 'text-white/80'}`}>Salon & Academy</span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium transition-colors hover:text-gold ${scrolled ? 'text-gray-700' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#appointment" 
              className="bg-gold text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all shadow-lg"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-gray-900' : 'text-white'}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-gray-700 hover:text-gold hover:bg-gray-50 rounded-lg"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a 
                  href="#appointment" 
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-gold text-white px-6 py-3 rounded-full font-semibold"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1920&q=80" 
          alt="Luxury Salon" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block text-gold font-semibold tracking-widest uppercase text-sm mb-4">Welcome to Luxury</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-bold leading-tight mb-6">
            Premium Beauty Salon & <br />
            <span className="text-gold-light">Professional Academy</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl">
            Expert hair styling, beauty services and professional beauty training courses in the heart of Andheri East, Mumbai.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#appointment" 
              className="bg-gold text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl flex items-center justify-center gap-2"
            >
              Book Appointment <ChevronRight size={20} />
            </a>
            <a 
              href={`tel:${PHONE_NUMBER}`}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              <Phone size={20} /> Call Now
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-gold rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-soft-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80" 
                alt="Dr. Padma's Salon" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gold/10 rounded-full -z-0 blur-3xl"></div>
            <div className="absolute -top-10 -left-10 w-40 h-40 border-4 border-gold/20 rounded-2xl -z-0"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-semibold uppercase tracking-widest text-sm">About Our Brand</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">Elegance & Excellence <br />In Every Detail</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Dr. Padma's Salon and Academy is a premier destination for beauty and professional education in Andheri East, Mumbai. With years of experience in the beauty industry, we pride ourselves on delivering world-class services using modern techniques and high-quality products.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Our mission is twofold: to enhance your natural beauty through our expert salon services and to empower aspiring beauty professionals through our comprehensive academy courses. Whether you're looking for a transformation or a career, we are here to guide you.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-md">
                  <CheckCircle2 size={24} />
                </div>
                <span className="font-semibold">Expert Stylists</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-md">
                  <Sparkles size={24} />
                </div>
                <span className="font-semibold">Premium Products</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-md">
                  <GraduationCap size={24} />
                </div>
                <span className="font-semibold">Certified Training</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gold shadow-md">
                  <Clock size={24} />
                </div>
                <span className="font-semibold">Modern Techniques</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold font-semibold uppercase tracking-widest text-sm">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">Salon Services</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SALON_SERVICES.map((service, index) => (
            <motion.div 
              key={service.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="w-16 h-16 bg-soft-pink rounded-2xl flex items-center justify-center text-gold mb-8 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-6">{service.category}</h3>
              <ul className="space-y-4">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-600">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <a 
                href="#appointment" 
                className="mt-10 inline-flex items-center gap-2 text-gold font-bold hover:gap-3 transition-all"
              >
                Book Now <ChevronRight size={18} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Academy = () => {
  return (
    <section id="academy" className="py-24 bg-gray-900 text-white overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gold/5 -skew-x-12 transform translate-x-1/4"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-semibold uppercase tracking-widest text-sm">Empowering Careers</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">Professional Beauty Academy</h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Start your journey in the beauty industry with our certified training programs. We offer hands-on experience, expert mentorship, and industry-recognized certifications to help you excel.
            </p>
            
            <div className="space-y-6 mb-12">
              {ACADEMY_COURSES.map((course) => (
                <div key={course.title} className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-xl font-bold text-gold-light">{course.title}</h4>
                    <span className="text-xs bg-gold/20 text-gold px-3 py-1 rounded-full uppercase tracking-wider">{course.duration}</span>
                  </div>
                  <p className="text-sm text-gray-400">Level: {course.level}</p>
                </div>
              ))}
            </div>

            <a 
              href="#appointment" 
              className="inline-block bg-gold text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-xl"
            >
              Enroll in Academy
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=80" 
                alt="Academy Training" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-2xl text-gray-900">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold">500+</p>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Certified Students</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const reasons = [
    { title: "Experienced Experts", desc: "Our team consists of highly skilled and certified beauty professionals.", icon: <Star /> },
    { title: "Premium Products", desc: "We use only top-tier, skin-friendly, and professional-grade products.", icon: <Sparkles /> },
    { title: "Hygienic Environment", desc: "Your safety is our priority. We maintain the highest standards of cleanliness.", icon: <CheckCircle2 /> },
    { title: "Personalized Care", desc: "Every service is tailored to your unique needs and preferences.", icon: <MessageCircle /> }
  ];

  return (
    <section className="py-24 bg-soft-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Why Choose Us?</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => (
            <motion.div 
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-gold mx-auto mb-6 shadow-lg">
                {reason.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{reason.title}</h4>
              <p className="text-gray-600 text-sm">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold font-semibold uppercase tracking-widest text-sm">Visual Journey</span>
          <h2 className="text-4xl font-bold mt-4">Our Gallery</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="aspect-square rounded-xl overflow-hidden shadow-lg"
            >
              <img 
                src={img} 
                alt={`Gallery ${idx}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Client Testimonials</h2>
          <div className="w-24 h-1 bg-gold mx-auto mt-6"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-md relative"
            >
              <div className="flex text-gold mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6">"{t.text}"</p>
              <div>
                <p className="font-bold">{t.name}</p>
                <p className="text-xs text-gold uppercase tracking-wider">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Dr. Padma's Salon & Academy,\n\nI'm interested in an inquiry:\nName: ${formData.name}\nPhone: ${formData.phone}\nService/Course: ${formData.service}\nPreferred Date: ${formData.date}\nMessage: ${formData.message}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info & Map */}
          <div>
            <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-soft-pink rounded-full flex items-center justify-center text-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Our Location</h4>
                  <p className="text-gray-600">{ADDRESS}</p>
                  <a 
                    href={GOOGLE_MAPS_LINK} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gold font-semibold text-sm mt-2 inline-flex items-center gap-1 hover:underline"
                  >
                    Get Directions <ExternalLink size={14} />
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-soft-pink rounded-full flex items-center justify-center text-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Call Us</h4>
                  <p className="text-gray-600">+91 98330 71330</p>
                  <a href={`tel:${PHONE_NUMBER}`} className="text-gold font-semibold text-sm mt-2 inline-block hover:underline">Click to Call</a>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 h-80">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.006616016453!2d72.8767333752061!3d19.11059598209867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c87095555555%3A0x7d0c3c3c3c3c3c3c!2sDr.%20Padma&#39;s%20Salon%20and%20Academy!5e0!3m2!1sen!2sin!4v1710700000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Inquiry Form */}
          <div id="appointment" className="bg-soft-pink p-8 md:p-12 rounded-3xl shadow-xl">
            <h3 className="text-3xl font-bold mb-8">Book an Appointment</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Service or Course Interested In</label>
                <select 
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-white"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="">Select an option</option>
                  <optgroup label="Salon Services">
                    <option value="Hair Styling">Hair Styling</option>
                    <option value="Hair Coloring">Hair Coloring</option>
                    <option value="Facial & Skin Care">Facial & Skin Care</option>
                    <option value="Bridal Makeup">Bridal Makeup</option>
                  </optgroup>
                  <optgroup label="Academy Courses">
                    <option value="Professional Beautician">Professional Beautician Course</option>
                    <option value="Hair Styling Course">Hair Styling Course</option>
                    <option value="Advanced Makeup">Advanced Makeup Course</option>
                  </optgroup>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date</label>
                <input 
                  type="date" 
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message (Optional)</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                  placeholder="Tell us more about your requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-gold text-white py-4 rounded-xl font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                Send Inquiry via WhatsApp <MessageCircle size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-serif font-bold text-gold mb-6">Dr. Padma's</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your premium destination for beauty excellence and professional education in Andheri East, Mumbai.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold transition-all"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold transition-all"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold transition-all"><MessageCircle size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#home" className="hover:text-gold transition-all">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-all">About Us</a></li>
              <li><a href="#services" className="hover:text-gold transition-all">Salon Services</a></li>
              <li><a href="#academy" className="hover:text-gold transition-all">Beauty Academy</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-all">Gallery</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>Haircut & Styling</li>
              <li>Bridal Makeup</li>
              <li>Skin Care & Facials</li>
              <li>Professional Courses</li>
              <li>Advanced Training</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold shrink-0" />
                <span>{ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold shrink-0" />
                <span>+91 98330 71330</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-gold shrink-0" />
                <span>Mon - Sun: 10:00 AM - 08:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-xs">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME}. All Rights Reserved.</p>
          <p className="mt-2">Designed for Excellence in Beauty.</p>
        </div>
      </div>
    </footer>
  );
};

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <a 
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      >
        <MessageCircle size={32} />
      </a>
      <a 
        href={`tel:${PHONE_NUMBER}`}
        className="w-14 h-14 bg-gold text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform md:hidden"
      >
        <Phone size={28} />
      </a>
    </div>
  );
};

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Academy />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
