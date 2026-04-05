import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Instagram, MapPin, Clock, Mail, ChevronRight, Dumbbell, Award, Users, ShieldCheck, Star, MessageCircle, Send } from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Membership', href: '#membership' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-lg border-b border-gold/20' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
            <Dumbbell className="text-black" size={24} />
          </div>
          <span className="text-xl font-display font-extrabold tracking-tighter uppercase">
            Gold's <span className="text-gold">Gym</span>
            <span className="block text-[10px] tracking-[0.2em] -mt-1 text-gray-400">Jalgaon</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium hover:text-gold transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#membership"
            className="bg-gold text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-gold-light transition-all transform hover:scale-105"
          >
            JOIN NOW
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-b border-gold/20 md:hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium hover:text-gold transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#membership"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-gold text-black px-6 py-3 rounded-lg text-center font-bold"
              >
                JOIN NOW
              </a>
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
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-gold font-bold tracking-[0.3em] uppercase mb-4 block">Know Your Own Strength</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-extrabold leading-tight mb-6">
            TRANSFORM YOUR BODY AT <span className="gold-text-gradient">GOLD'S GYM</span> JALGAON
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-xl">
            World-class fitness with expert trainers, advanced equipment, and a community that pushes you to be your best.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#membership"
              className="bg-gold text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gold-light transition-all flex items-center justify-center gap-2 group"
            >
              JOIN NOW <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all text-center"
            >
              BOOK FREE TRIAL
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold"
      >
        <div className="w-6 h-10 border-2 border-gold rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-gold rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-gold z-10"></div>
            <img
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop"
              alt="Gym Interior"
              className="rounded-lg shadow-2xl relative z-0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-gold z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl mb-6">ABOUT <span className="text-gold">US</span></h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Gold's Gym Jalgaon is a world-class fitness center located in Ramdas Colony. We provide top-quality fitness programs with professional trainers and advanced equipment to help you achieve your fitness goals.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Certified Trainers</h4>
                  <p className="text-sm text-gray-500">Expert guidance for every workout.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gold/10 rounded-lg text-gold">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Premium Equipment</h4>
                  <p className="text-sm text-gray-500">Latest world-class machines.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: 'Strength Training', icon: <Dumbbell />, desc: 'Build muscle and increase power with our heavy-duty equipment.' },
    { title: 'Weight Loss', icon: <Users />, desc: 'Customized programs designed to burn fat and tone your body.' },
    { title: 'Personal Training', icon: <Award />, desc: 'One-on-one sessions with our elite certified fitness experts.' },
    { title: 'Cardio Training', icon: <ShieldCheck />, desc: 'High-energy cardiovascular workouts for heart health.' },
    { title: 'Functional Training', icon: <Users />, desc: 'Improve daily performance with movement-based exercises.' },
  ];

  return (
    <section id="services" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 uppercase">Our <span className="text-gold">Services</span></h2>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl hover:border-gold/50 transition-all group"
            >
              <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center text-gold mb-6 group-hover:bg-gold group-hover:text-black transition-all">
                {service.icon}
              </div>
              <h3 className="text-2xl mb-4">{service.title}</h3>
              <p className="text-gray-400">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Facilities = () => {
  const facilities = [
    "Modern Equipment",
    "Certified Trainers",
    "Clean & Spacious Gym",
    "Locker & Changing Rooms",
    "Steam & Sauna",
    "Nutrition Counseling"
  ];

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl mb-8 uppercase">World Class <span className="text-gold">Facilities</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {facilities.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                    <ShieldCheck size={14} />
                  </div>
                  <span className="text-gray-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" className="rounded-lg h-64 w-full object-cover" alt="Facility 1" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" className="rounded-lg h-64 w-full object-cover mt-8" alt="Facility 2" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 uppercase">Our <span className="text-gold">Gallery</span></h2>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="overflow-hidden rounded-xl h-72"
            >
              <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover hover:opacity-80 transition-opacity" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Membership = () => {
  const plans = [
    { name: 'Basic Plan', price: '1,999', features: ['Gym Access', 'Locker Room', 'Standard Equipment', '1 Trainer Session'] },
    { name: 'Standard Plan', price: '3,499', features: ['Gym Access', 'Locker Room', 'All Equipment', 'Group Classes', 'Personalized Diet Plan'], popular: true },
    { name: 'Premium Plan', price: '5,999', features: ['24/7 Access', 'Private Locker', 'Personal Trainer', 'Spa & Sauna', 'Nutritionist Support', 'Monthly Body Scan'] },
  ];

  return (
    <section id="membership" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 uppercase">Membership <span className="text-gold">Plans</span></h2>
          <p className="text-gray-400">Choose the plan that fits your fitness journey</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-3xl border ${plan.popular ? 'border-gold bg-gold/5' : 'border-white/10 bg-white/5'} flex flex-col`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">₹{plan.price}</span>
                <span className="text-gray-500">/month</span>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-gray-300">
                    <ShieldCheck size={18} className="text-gold" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.popular ? 'bg-gold text-black hover:bg-gold-light' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                GET STARTED
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Rahul Sharma", role: "Member", text: "The best gym in Jalgaon! The trainers are very professional and the equipment is world-class. Highly recommended for serious fitness enthusiasts.", rating: 5 },
    { name: "Priya Patil", role: "Member", text: "Clean, spacious, and very motivating environment. I've seen amazing results in just 3 months with their personal training program.", rating: 5 },
    { name: "Amit Deshmukh", role: "Member", text: "Top-notch facilities. The steam and sauna are a great bonus after a heavy workout. Gold's Gym really knows their strength!", rating: 4 },
  ];

  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 uppercase">Member <span className="text-gold">Stories</span></h2>
          <div className="w-24 h-1 bg-gold mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="glass-card p-8 rounded-2xl">
              <div className="flex gap-1 mb-4 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-gold font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <h4 className="font-bold">{review.name}</h4>
                  <p className="text-xs text-gray-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl mb-8 uppercase">Get In <span className="text-gold">Touch</span></h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Location</h4>
                  <p className="text-gray-400">
                    Shanti Arcade, 2nd & 3rd Floor, Plot No. 15,<br />
                    S. No. 450/4, Ramdas Colony,<br />
                    College Road, Jalgaon - 425001, Maharashtra
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Call Us</h4>
                  <p className="text-gray-400">0257-2220202</p>
                  <p className="text-gray-400">+91 9822289222</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email</h4>
                  <p className="text-gray-400">jalgaon@goldsgym.in</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Working Hours</h4>
                  <p className="text-gray-400">Mon - Sat: 6:00 AM - 10:00 PM</p>
                  <p className="text-gray-400">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="mt-12 h-64 rounded-2xl overflow-hidden border border-white/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.6865611448!2d75.5562!3d21.0053!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd90fb49f000001%3A0x6d9448f247738f6a!2sGold's%20Gym%20Jalgaon!5e0!3m2!1sen!2sin!4v1712280000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="glass-card p-10 rounded-3xl">
            <h3 className="text-2xl font-bold mb-8">Send us a Message</h3>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-all" placeholder="+91 98222 89222" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-gold outline-none transition-all" placeholder="Tell us about your fitness goals..."></textarea>
              </div>
              <button className="w-full bg-gold text-black py-4 rounded-xl font-bold hover:bg-gold-light transition-all flex items-center justify-center gap-2">
                SEND MESSAGE <Send size={18} />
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
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                <Dumbbell className="text-black" size={24} />
              </div>
              <span className="text-2xl font-display font-extrabold tracking-tighter uppercase">
                Gold's <span className="text-gold">Gym</span>
              </span>
            </a>
            <p className="text-gray-500 max-w-sm mb-8">
              The most recognized name in fitness worldwide. Gold's Gym Jalgaon brings you the ultimate fitness experience with world-class standards.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/goldsgymjalgaon/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black transition-all">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#membership" className="hover:text-gold transition-colors">Membership</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Contact Info</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold shrink-0" />
                <span>Shanti Arcade, Ramdas Colony, Jalgaon</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <span>+91 9822289222</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold shrink-0" />
                <span>jalgaon@goldsgym.in</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-10 border-t border-white/5 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Gold's Gym Jalgaon. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919822289222"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
    >
      <MessageCircle size={28} />
      <span className="absolute right-full mr-4 bg-white text-black px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
        Chat with us!
      </span>
    </a>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Facilities />
      <Gallery />
      <Membership />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
