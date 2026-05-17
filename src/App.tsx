/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  MessageCircle, 
  CheckCircle2, 
  Truck, 
  ShieldCheck, 
  Smartphone,
  ChevronRight,
  Sparkles,
  ArrowRight,
  MapPin
} from 'lucide-react';
import { PRODUCTS, GIFT_SETS, DELIVERY_AREAS, Category, Product } from './constants';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const categories: { key: Category; label: string }[] = [
    { key: 'all', label: 'All Products' },
    { key: 'candle', label: 'Candles' },
    { key: 'mist', label: 'Body Mists' },
    { key: 'soap', label: 'Hand Soaps' },
    { key: 'body', label: 'Body Care' },
    { key: 'handsanitizer', label: 'PocketBac' },
    { key: 'car', label: 'Car Fragrance' },
    { key: 'lip', label: 'Lips' },
  ];

  return (
    <div className="min-h-screen selection:bg-mn-primary selection:text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-mn-warm/90 backdrop-blur-md border-b border-black/5 px-6 lg:px-12 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-serif text-2xl font-bold tracking-tight text-mn-primary">
            Monique <span className="italic text-mn-gold">Shop</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {['Products', 'Gift Sets', 'Delivery', 'Why Us'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-semibold uppercase tracking-widest text-mn-text-soft hover:text-mn-primary transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="#contact" 
            className="mn-pill bg-mn-primary text-white hover:bg-mn-dark"
          >
            Order Now
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-24 lg:pb-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 text-mn-gold font-bold tracking-[0.2em] text-xs uppercase mb-6">
              <div className="h-px w-8 bg-mn-gold" />
              Authentic Fragrances & Body Care
            </div>
            
            <h1 className="font-serif text-5xl lg:text-7xl leading-[1.1] mb-8 text-mn-dark">
              Premium care, <br />
              <span className="italic text-mn-primary">delivered</span> <br />
              to your door.
            </h1>
            
            <p className="text-lg text-mn-text-soft max-w-lg mb-10 leading-relaxed">
              Bath & Body Works, EOS, Palmer's, and Dove. The best scents and body care 
              products, available right here in Jamaica. Sourced directly, delivered with care.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#products" className="mn-pill bg-mn-primary text-white flex items-center gap-2 group">
                Browse Collection 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="https://wa.me/18768447266" target="_blank" rel="noreferrer" className="mn-pill border-2 border-mn-dark text-mn-dark hover:bg-mn-ceramic flex items-center gap-2">
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 grid-rows-2 gap-4 h-[500px]"
          >
            <div className="row-span-2 rounded-3xl overflow-hidden shadow-2xl relative group bg-mn-ceramic">
              <img 
                src="https://i.imgur.com/7SAH8nj.jpeg" 
                alt="Product Showcase" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center p-8 text-center bg-black/20 backdrop-blur-[2px]">
                 <span className="font-serif italic text-white text-3xl">Signature Mists</span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl relative group bg-mn-ceramic">
              <div className="absolute inset-0 bg-gradient-to-br from-mn-gold/20 to-mn-gold/40 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 flex items-center justify-center font-serif italic text-2xl text-mn-dark">Candles</div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl relative group bg-mn-ceramic shadow-mn-primary/10">
              <div className="absolute inset-0 bg-gradient-to-br from-mn-primary/10 to-mn-accent/30 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 flex items-center justify-center font-serif italic text-2xl text-mn-dark">Body Care</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="bg-mn-dark py-6 px-6 lg:px-12 flex flex-wrap justify-center gap-x-12 gap-y-6 text-white text-sm font-medium tracking-wide">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-mn-gold" />
          100% AUTHENTIC
        </div>
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-mn-gold" />
          ISLAND-WIDE DELIVERY
        </div>
        <div className="flex items-center gap-2 text-mn-gold">
          <Sparkles className="w-4 h-4" />
          SECURE PACKAGING
        </div>
        <div className="flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-mn-gold" />
          WHATSAPP ORDERS
        </div>
      </div>

      {/* Products Grid */}
      <section id="products" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-mn-primary font-bold tracking-[0.2em] text-xs uppercase mb-3 block">The Collection</span>
          <h2 className="font-serif text-4xl lg:text-5xl text-mn-dark mb-4">Shop by <span className="italic">Category</span></h2>
          <p className="text-mn-text-soft max-w-md mx-auto">Sourced directly from official stores. The real deal, every time.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`mn-pill border ${
                activeCategory === cat.key 
                ? 'bg-mn-primary border-mn-primary text-white' 
                : 'bg-transparent border-black/10 text-mn-text-soft hover:border-mn-primary hover:text-mn-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="mn-card group overflow-hidden flex flex-col"
              >
                <div className="aspect-square relative flex items-center justify-center p-6 shrink-0" style={{ background: p.gradient }}>
                  {p.badge && (
                    <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider ${
                      p.badgeColor === 'gold' ? 'bg-mn-gold text-mn-dark' : 'bg-mn-primary text-white'
                    }`}>
                      {p.badge}
                    </span>
                  )}
                  <span className="text-center font-serif text-lg opacity-40 group-hover:scale-110 transition-transform duration-500 px-4">
                    {p.name}
                  </span>
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg font-bold text-mn-dark shadow-sm text-sm">
                    ${p.price.toLocaleString()}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-[10px] uppercase tracking-widest text-mn-text-soft font-bold mb-1">
                    {p.brand}
                  </div>
                  <h3 className="font-serif text-xl text-mn-dark mb-2 leading-tight">{p.name}</h3>
                  <p className="text-xs text-mn-text-soft leading-relaxed mb-6 line-clamp-2">
                    {p.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-black/5 mt-auto">
                    <span className="text-[10px] font-bold uppercase py-1 px-3 bg-mn-primary/10 text-mn-primary rounded-full tracking-wider">
                      {p.type}
                    </span>
                    <a href="#contact" className="text-xs font-bold text-mn-text-soft flex items-center gap-1 hover:text-mn-primary transition-colors">
                      Enquire <ChevronRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Featured Sets */}
      <section id="gift-sets" className="bg-mn-ceramic py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-mn-gold font-bold tracking-[0.2em] text-xs uppercase mb-3 block">Bundle & Save</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-mn-dark mb-4">Curated <span className="italic">Gift Sets</span></h2>
            <p className="text-mn-text-soft max-w-md mx-auto">Perfect combinations for gifting or treating yourself.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {GIFT_SETS.map((set, i) => (
              <div key={i} className="mn-card flex flex-col md:flex-row overflow-hidden group">
                <div className="md:w-1/3 min-h-[150px]" style={{ background: set.gradient }} />
                <div className="p-8 flex flex-col justify-center flex-1">
                  <span className="text-[10px] font-bold text-mn-gold uppercase tracking-widest mb-2">{set.tag}</span>
                  <h3 className="font-serif text-2xl text-mn-dark mb-3">{set.name}</h3>
                  <p className="text-sm text-mn-text-soft mb-6 leading-relaxed">
                    {set.items}
                  </p>
                  <a href="#contact" className="text-mn-primary font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all">
                    Enquire about this set <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Areas */}
      <section id="delivery" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="bg-mn-dark rounded-[40px] p-12 lg:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
             <MapPin className="w-48 h-48 rotate-12" />
          </div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-mn-gold font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Where We Deliver</span>
              <h2 className="font-serif text-4xl lg:text-6xl mb-6">Island-wide <span className="italic text-mn-gold">Service</span></h2>
              <p className="text-white/60 text-lg mb-8 max-w-md">
                We take pride in bringing your favorite fragrances directly to you. 
                Our main delivery areas include:
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {DELIVERY_AREAS.map(area => (
                  <div key={area} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-mn-gold" />
                    <span className="text-xl font-medium">{area}</span>
                  </div>
                ))}
              </div>
              <p className="mt-12 text-sm text-white/40 italic">
                * Other areas available upon specialized request.
              </p>
            </div>
            
            <div className="hidden lg:block">
               <div className="mn-card bg-white/5 border border-white/10 p-8 text-center backdrop-blur-md">
                  <div className="w-20 h-20 rounded-full bg-mn-gold/20 flex items-center justify-center mx-auto mb-6 text-mn-gold">
                    <Truck className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-serif mb-4">Fast & Resilient</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    We ensure your products are handled with the utmost care and 
                    delivered in perfect condition. Every package is sealed and 
                    tracked for your peace of mind.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="bg-white py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-mn-gold font-bold tracking-[0.2em] text-xs uppercase mb-4 block">The Experience</span>
            <h2 className="font-serif text-4xl lg:text-6xl mb-8 leading-tight text-mn-dark">
              Shopping with <br />
              <span className="italic font-light font-script text-mn-primary">Monique</span>
            </h2>
            <p className="text-mn-text-soft text-lg mb-12 leading-relaxed">
              We bring the world's favorite fragrances closer to you without the hassle 
              of international shipping. Authentic, local, and reliable.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { icon: <ShieldCheck />, title: 'Genuine Guarantee', desc: 'No fakes. Sourced directly from B&BW US.' },
                { icon: <Smartphone />, title: 'Modern Ordering', desc: 'Place orders easily via WhatsApp or Instagram.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-mn-primary/10 flex items-center justify-center shrink-0 text-mn-primary">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-serif text-lg mb-1 text-mn-dark">{item.title}</h4>
                    <p className="text-mn-text-soft text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-mn-ceramic rounded-3xl p-12 border border-black/5">
            <div className="space-y-8">
              {[
                { label: 'Authenticity', val: '100%', color: 'bg-mn-primary' },
                { label: 'Customer Satisfaction', val: '98%', color: 'bg-mn-gold' },
                { label: 'Reliable Delivery', val: '100%', color: 'bg-mn-dark' }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2 font-bold text-xs uppercase tracking-widest text-mn-dark/80">
                    <span>{stat.label}</span>
                    <span>{stat.val}</span>
                  </div>
                  <div className="h-2 bg-black/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: stat.val }}
                      transition={{ duration: 1, delay: i * 0.2 }}
                      className={`h-full ${stat.color}`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center text-mn-script text-3xl opacity-50 text-mn-dark">
              Scenting Jamaica...
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 lg:px-12 max-w-4xl mx-auto text-center">
        <span className="text-mn-primary font-bold tracking-[0.2em] text-xs uppercase mb-3 block">Get In Touch</span>
        <h2 className="font-serif text-4xl lg:text-5xl text-mn-dark mb-6">Ready to <span className="italic">Order?</span></h2>
        <p className="text-mn-text-soft mb-12 max-w-xl mx-auto leading-relaxed">
          Reach out via WhatsApp or Instagram to place your order or ask about availability. 
          We provide island-wide delivery in Jamaica!
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          <a 
            href="https://wa.me/18768447266" 
            target="_blank" 
            rel="noreferrer"
            className="mn-card p-10 flex flex-col items-center gap-6 group hover:shadow-2xl transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-serif text-2xl mb-2 text-mn-dark">WhatsApp</h3>
              <p className="text-sm text-mn-text-soft">+1 (876) 844-7266</p>
              <p className="text-xs text-mn-primary font-bold mt-2">Click to chat</p>
            </div>
          </a>

          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noreferrer"
            className="mn-card p-10 flex flex-col items-center gap-6 group hover:shadow-2xl transition-all"
          >
            <div className="w-16 h-16 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-500 group-hover:scale-110 transition-transform">
              <Instagram className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-serif text-2xl mb-2 text-mn-dark">Instagram</h3>
              <p className="text-sm text-mn-text-soft">DM for the full catalogue</p>
            </div>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-mn-dark py-16 px-6 lg:px-12 text-center text-white/50">
        <div className="font-serif text-3xl font-bold tracking-tight text-white mb-6">
          Monique <span className="italic text-mn-gold">Shop</span>
        </div>
        <p className="max-w-md mx-auto text-sm leading-relaxed mb-10">
          Authentic Bath & Body Works and More · Island-wide delivery in Jamaica · 
          Scenting your home and life with the best.
        </p>
        
        <div className="flex justify-center gap-8 mb-12">
          {['Products', 'Gift Sets', 'Delivery', 'Contact'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-xs uppercase font-bold tracking-widest hover:text-mn-gold transition-colors">
              {link}
            </a>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 text-[10px] uppercase tracking-widest">
          © 2026 Monique Shop. All rights reserved.
        </div>
      </footer>

      {/* Signature Floating Button (Frap) */}
      <a 
        href="https://wa.me/18768447266" 
        target="_blank" 
        rel="noreferrer"
        className="mn-frap md:hidden"
        title="Quick Order"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
