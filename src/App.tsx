/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Pizza, 
  Award, 
  Utensils, 
  ChefHat, 
  ShoppingBag, 
  Star,
  Search,
  Instagram,
  Facebook,
  Twitter,
  ChevronRight,
  Flame,
  ArrowRight,
  Clock,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Quote,
  Plus,
  Minus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  NAV_LINKS, 
  FEATURE_CARDS, 
  MENU_ITEMS, 
  SOCIAL_GRID, 
  BRAND_INFO, 
  STORY_V2,
  SERVICES, 
  MENU_CATEGORIES,
  TESTIMONIALS,
  FAQS,
  BLOG_POSTS
} from './constants';

// --- Shared Components ---

const SectionHeader = ({ subtitle, title, light = false }: { subtitle: string, title: string, light?: boolean }) => (
  <div className="mb-16">
    <span className={`${light ? 'text-food-yellow' : 'text-food-mauve'} font-black uppercase text-[10px] sm:text-xs tracking-[0.4em] mb-4 block`}>
      {subtitle}
    </span>
    <h2 
      className={`heading-stylized text-7xl md:text-8xl lg:text-9xl leading-[0.9] pb-4 ${light ? 'text-white' : 'text-food-dark'}`}
      dangerouslySetInnerHTML={{ __html: title }}
    />
  </div>
);

const Button = ({ children, variant = 'primary', className = '', onClick }: { children: React.ReactNode, variant?: 'primary' | 'secondary' | 'outline', className?: string, onClick?: () => void }) => {
  const styles = {
    primary: "bg-food-yellow text-food-dark hover:shadow-xl",
    secondary: "bg-food-dark text-white hover:bg-food-dark/90",
    outline: "border-2 border-food-dark text-food-dark hover:bg-food-dark hover:text-white"
  };
  return (
    <button 
      onClick={onClick}
      className={`${styles[variant]} px-10 py-4 rounded-full font-black text-xs uppercase tracking-widest transition-all ${className}`}
    >
      {children}
    </button>
  );
};

// --- Page: Home ---

const Hero = ({ setPage }: { setPage: (p: string) => void }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden px-6 lg:px-20 bg-pattern">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        <div className="mt-12 lg:mt-0">
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="heading-stylized text-[clamp(50px,10vw,140px)] text-white leading-[1.1] mb-8"
          >
            Get Taste Of<br/>
            <span className="text-food-yellow drop-shadow-[0_10px_30px_rgba(255,206,0,0.4)]">SWEETS</span><br/>
            Of Tradition
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-white/60 max-w-md text-xs sm:text-sm leading-relaxed mb-10 font-bold uppercase tracking-[0.2em]"
          >
            {BRAND_INFO.tagline}. {BRAND_INFO.mission}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-6"
          >
            <Button onClick={() => setPage('menu')}>Explore Sweets</Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-food-dark" onClick={() => setPage('story')}>Since {BRAND_INFO.since}</Button>
          </motion.div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 0.7, rotate: -25 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative z-10 w-full max-w-[500px] lg:max-w-none"
          >
            <div className="relative z-10 rounded-full border-[15px] sm:border-[25px] border-white/5 p-4 sm:p-6 shadow-[0_50px_100px_rgba(0,0,0,0.6)] group">
              <img 
                src="https://www.mishtanna.in/cdn/shop/files/group-indian-assorted-sweets-mithai-with-diya_4455x.jpg?v=1727518897" 
                alt="Signature Sweets" 
                className="w-full aspect-square object-cover rounded-full transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-food-yellow/20 animate-[spin_20s_linear_infinite]" />
            </div>
            
            {/* Floaties */}
            <motion.img 
              animate={{ y: [0, -30, 0], rotate: [0, 45, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              src="https://cdn-icons-png.flaticon.com/512/3014/3014463.png" 
              className="absolute -top-10 -right-5 w-24 h-24 opacity-60 drop-shadow-2xl"
              alt="garnish"
              referrerPolicy="no-referrer"
            />
            <motion.img 
              animate={{ y: [0, 25, 0], rotate: [0, -30, 0] }}
              transition={{ repeat: Infinity, duration: 7 }}
              src="https://cdn-icons-png.flaticon.com/512/3014/3014463.png" 
              className="absolute -bottom-12 -left-8 w-20 h-20 opacity-40 rotate-90"
              alt="garnish"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {/* Background Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full pointer-events-none scale-110" />
        </div>
      </div>
      <div className="absolute right-0 top-0 h-full w-1/3 bg-food-yellow/5 skew-x-[-15deg] translate-x-20 z-0"></div>
    </section>
  );
};

const FeatureSection = () => (
  <section className="relative px-6 py-20 -mt-32 z-20">
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {FEATURE_CARDS.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={`${card.color} ${card.textColor || 'text-white'} p-8 rounded-[50px] aspect-[4/5] flex flex-col items-center text-center justify-center card-shadow group transition-transform hover:-translate-y-2 cursor-pointer`}
        >
          <div className={`mb-6 p-5 rounded-full transition-colors ${card.textColor ? 'bg-black/5' : 'bg-white/10'}`}>
            {card.icon === 'Burger' && <Flame size={48} strokeWidth={1.5} />}
            {card.icon === 'Award' && <Award size={48} strokeWidth={1.5} />}
            {card.icon === 'Utensils' && <Utensils size={48} strokeWidth={1.5} />}
            {card.icon === 'Pizza' && <Pizza size={48} strokeWidth={1.5} />}
          </div>
          <h3 className="text-2xl font-display font-black uppercase mb-4 tracking-tighter transition-all group-hover:scale-110">{card.title}</h3>
          <p className="text-xs font-bold opacity-70 leading-relaxed uppercase tracking-widest">{card.description}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

const FeaturedProducts = ({ setPage }: { setPage: (p: string) => void }) => (
  <section className="py-32 px-6 bg-white overflow-hidden">
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-xl">
          <SectionHeader subtitle="Bestsellers" title="Famous<br/>Delights" />
          <p className="text-food-dark/60 text-lg font-medium leading-relaxed -mt-10">
            Handpicked from our heritage collection, these are the signature sweets that made Kamdhenu a household name in Kolkata.
          </p>
        </div>
        <Button onClick={() => setPage('menu')} variant="outline" className="mb-4">Explore Full Menu</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {MENU_ITEMS.filter(item => item.isBest).slice(0, 3).map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
            onClick={() => setPage('menu')}
          >
            <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden mb-8 border-[12px] border-food-cream group-hover:border-food-yellow transition-all duration-500 shadow-xl">
              <img 
                src={item.image} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                alt={item.name}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-8 right-8 bg-food-dark text-white px-6 py-2 rounded-full text-xs font-black shadow-2xl">
                {item.price}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-food-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-10">
                <Button className="w-full">Enquiry Now</Button>
              </div>
            </div>
            <div className="text-center">
              <h4 className="text-3xl font-display font-black uppercase mb-2 tracking-tight text-food-dark group-hover:text-food-mauve transition-colors">
                {item.name}
              </h4>
              <div className="flex items-center justify-center gap-1.5 mb-4">
                <Star size={14} fill="#ffce00" className="text-food-yellow" />
                <span className="text-sm font-black text-food-dark">{item.rating}</span>
                <span className="text-[10px] uppercase font-black text-food-dark/30 ml-2 tracking-widest">Top Rated</span>
              </div>
              <p className="text-xs font-bold text-food-dark/50 uppercase tracking-widest max-w-[250px] mx-auto leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-32 px-6 bg-food-cream">
    <div className="container mx-auto">
      <SectionHeader subtitle="What they say?" title="Customer<br/>Stories" />
      <div className="grid md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t, i) => (
          <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm relative group overflow-hidden">
            <Quote className="absolute -top-4 -right-4 size-24 text-food-yellow/10 group-hover:text-food-yellow/20 transition-colors" />
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill={i < t.rating ? "#ffce00" : "transparent"} className={i < t.rating ? "text-food-yellow" : "text-gray-200"} />
              ))}
            </div>
            <p className="text-food-dark/70 text-lg italic mb-8 font-serif leading-relaxed line-clamp-4">"{t.text}"</p>
            <div>
              <h4 className="font-display font-black uppercase tracking-tight text-xl">{t.name}</h4>
              <p className="text-[10px] font-black uppercase text-food-mauve tracking-widest">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HomeContact = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <section className="py-32 px-6 bg-food-dark text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-food-yellow/5 rounded-full blur-[100px] -mr-64 -mt-64" />
      <div className="container mx-auto grid lg:grid-cols-2 gap-20 items-start">
        <div>
          <SectionHeader subtitle="Get in touch" title="Reach<br/>Now" light />
          <div className="space-y-8 mt-12">
            {[
              { icon: <Phone size={24} />, label: "Call Us", val: BRAND_INFO.phone },
              { icon: <Mail size={24} />, label: "Email Us", val: BRAND_INFO.email },
              { icon: <MapPin size={24} />, label: "Find Us", val: BRAND_INFO.address },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-6 group">
                <div className="bg-food-yellow text-food-dark p-4 rounded-2xl group-hover:rotate-12 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-food-yellow mb-1">{item.label}</p>
                  <p className="text-xl font-display font-bold">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[50px] border border-white/10">
          <h3 className="text-2xl font-display font-black uppercase mb-10 tracking-tight">Common Questions</h3>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="border-b border-white/10 pb-4">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left py-4 group"
                >
                  <span className="font-bold uppercase text-xs tracking-widest group-hover:text-food-yellow transition-colors">{faq.question}</span>
                  {activeFaq === i ? <Minus size={16} /> : <Plus size={16} />}
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-white/80 leading-relaxed font-medium pb-4">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Page: Menu ---

const MenuView = () => {
  const [filter, setFilter] = useState("All");

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 pb-20 bg-food-cream text-food-dark min-h-screen px-6">
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <span className="text-food-mauve font-black uppercase text-xs tracking-[0.4em] mb-4 block">Pick your favorite</span>
          <h1 className="heading-stylized text-9xl md:text-[180px] leading-none mb-12 text-food-dark">Sweet Delights</h1>
          
          <div className="flex flex-wrap justify-center gap-4">
            {MENU_CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === cat ? 'bg-food-dark text-white scale-110' : 'bg-white text-food-dark hover:bg-food-dark/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.filter(item => filter === "All" || item.category === filter).map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-5 rounded-[45px] shadow-sm hover:shadow-2xl transition-all cursor-pointer group"
            >
              <div className="mb-6 aspect-square rounded-[35px] overflow-hidden relative">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute top-4 right-4 bg-food-yellow text-food-dark px-4 py-1.5 rounded-full text-[10px] font-black shadow-lg">
                  {item.price}
                </div>
              </div>
              <div className="px-4">
                <span className="text-xs font-black uppercase text-food-mauve tracking-widest mb-1 block">{item.category}</span>
                <h4 className="text-2xl font-display font-black uppercase text-food-dark mb-4 tracking-tighter leading-none">{item.name}</h4>
                <p className="text-xs text-food-dark/70 font-bold uppercase leading-relaxed mb-8">{item.description}</p>
                <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-auto">
                   <div className="flex items-center gap-1.5">
                      <Star size={14} fill="#ffce00" className="text-food-yellow" />
                      <span className="text-sm font-black text-food-dark">{item.rating}</span>
                   </div>
                   <button className="bg-food-dark text-white p-3 rounded-full hover:bg-food-yellow hover:text-food-dark transition-colors">
                      <ShoppingBag size={16} />
                   </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// --- Page: Daily (Services) ---

const DailyView = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 pb-20 bg-food-dark text-white min-h-screen">
    <div className="container mx-auto px-6">
      <SectionHeader subtitle="Everyday with us" title="Daily<br/>Rituals" light />
      <div className="grid md:grid-cols-3 gap-10 mt-20">
        {SERVICES.map((s, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-12 rounded-[60px] hover:bg-white/10 transition-all group overflow-hidden relative">
            <div className="size-24 bg-food-yellow text-food-dark rounded-[30px] flex items-center justify-center mb-10 rotate-3 group-hover:rotate-12 transition-transform">
              {s.icon === 'ChefHat' && <ChefHat size={40} />}
              {s.icon === 'ShoppingBag' && <ShoppingBag size={40} />}
              {s.icon === 'Utensils' && <Utensils size={40} />}
            </div>
            <h3 className="text-4xl font-display font-black uppercase mb-6 tracking-tight">{s.title}</h3>
            <p className="text-sm text-white/80 font-medium uppercase tracking-widest leading-relaxed mb-10 max-w-xs">{s.description}</p>
            <button className="flex items-center gap-3 text-food-yellow font-black text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">
              Learn More <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-32 rounded-[60px] overflow-hidden relative h-[500px] border-[15px] border-white/5">
        <img 
          src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=1920&q=80" 
          className="w-full h-full object-cover" 
          alt="Atmosphere" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-food-dark via-transparent to-transparent flex items-end p-16">
          <div className="max-w-xl">
             <h4 className="text-5xl font-display font-black mb-4 uppercase tracking-tight">Purity matters as much as presentation</h4>
             <p className="text-white/60 font-medium uppercase text-xs tracking-widest">Visit our flagship location for a complete sensory experience inspired by traditional Bengali architecture.</p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

// --- Page: Story (About) ---

const StoryView = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 pb-20 bg-food-cream text-food-dark min-h-screen">
    <div className="container mx-auto px-6">
      <SectionHeader subtitle="Since 1997" title="Our<br/>Heritage" />
      
      <div className="space-y-32 mt-20">
        {STORY_V2.map((item, index) => (
          <div key={item.id} className={`grid lg:grid-cols-2 gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
              {item.subtitle && (
                <span className="text-food-mauve font-black uppercase text-xs tracking-[0.3em] mb-4 block">
                  {item.subtitle}
                </span>
              )}
              <h3 className="heading-stylized text-6xl mb-8 leading-tight">{item.title}</h3>
              <p className="text-food-dark/70 text-lg font-medium leading-relaxed whitespace-pre-line">
                {item.content}
              </p>
            </div>
            
            {item.image ? (
              <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl border-[12px] border-white skew-x-1">
                  <img 
                    src={item.image} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                    alt={item.title} 
                    referrerPolicy="no-referrer" 
                  />
                </div>
                {index === 0 && (
                  <div className="absolute -bottom-10 -right-10 bg-food-yellow p-10 rounded-[40px] shadow-2xl max-w-xs rotate-6">
                    <p className="font-serif italic text-xl mb-2 leading-tight">"{BRAND_INFO.mission}"</p>
                    <p className="text-xs font-black uppercase tracking-widest text-food-mauve">— Shri Gautam Ghosh</p>
                  </div>
                )}
              </div>
            ) : (
              <div className={`p-16 border-2 border-dashed border-food-mauve/20 rounded-[60px] flex items-center justify-center bg-white/50 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="text-center">
                  <div className="size-20 bg-food-mauve/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-food-mauve font-black text-2xl">0{index + 1}</span>
                  </div>
                  <p className="text-food-mauve font-black uppercase text-xs tracking-widest leading-relaxed">
                    Excellence In<br/>Every Grain
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-32 p-16 bg-food-yellow rounded-[60px] text-food-dark text-center shadow-2xl">
        <h4 className="heading-stylized text-5xl mb-6">Join our Journey</h4>
        <p className="max-w-2xl mx-auto font-black uppercase text-xs tracking-widest leading-relaxed opacity-80 mb-10">
          From a humble 150sqft shop to a household name across Kolkata, our story is just beginning.
        </p>
        <button className="bg-food-dark text-white px-12 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-xl">
          Contact Us
        </button>
      </div>
    </div>
  </motion.div>
);

// --- Page: Best (Portfolio) ---

const BestView = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 pb-20 bg-food-dark text-white min-h-screen">
    <div className="container mx-auto px-6">
      <SectionHeader subtitle="Curated list" title="Best<br/>Picks" light />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20">
        {MENU_ITEMS.filter(item => item.isBest).map((item, i) => (
          <div key={item.id} className="group relative rounded-[60px] overflow-hidden h-[600px] border-4 border-white/10">
            <img src={item.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={item.name} referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-food-dark via-transparent to-transparent flex flex-col justify-end p-12">
               <span className="text-food-yellow font-black uppercase text-[10px] tracking-widest mb-4">AWARD WINNER {BRAND_INFO.since}</span>
               <h4 className="heading-stylized text-7xl mb-6 leading-none">{item.name}</h4>
               <p className="text-white/90 font-medium uppercase text-xs tracking-widest mb-8 max-w-sm line-clamp-2">{item.description}</p>
               <div className="flex items-center gap-6">
                 <Button className="scale-90 origin-left">Get Aroma</Button>
                 <span className="font-display font-black text-3xl">{item.price}</span>
               </div>
            </div>
            <div className="absolute top-10 right-10 bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20">
               <Star className="text-food-yellow fill-current" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

// --- Page: Blog ---

const BlogView = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 pb-20 bg-food-cream text-food-dark min-h-screen">
    <div className="container mx-auto px-6">
      <SectionHeader subtitle="Journal" title="Blog<br/>Feeds" />
      <div className="grid md:grid-cols-2 gap-12 mt-20">
        {BLOG_POSTS.map((post, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="aspect-[16/10] rounded-[50px] overflow-hidden mb-10 shadow-xl border-[10px] border-white group-hover:border-food-yellow transition-all">
              <img src={post.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={post.title} referrerPolicy="no-referrer" />
            </div>
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-food-dark text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                <Calendar size={12} /> {post.date}
              </span>
              <span className="text-food-dark/40 font-black uppercase text-[10px] tracking-widest">By Food Flow</span>
            </div>
            <h3 className="text-5xl font-display font-black uppercase mb-6 tracking-tight leading-tight group-hover:text-food-mauve transition-colors">
              {post.title}
            </h3>
            <p className="text-food-dark/50 text-sm font-bold uppercase tracking-widest leading-relaxed mb-10 max-w-md">{post.excerpt}</p>
            <button className="flex items-center gap-3 text-food-dark font-black text-xs uppercase tracking-widest group-hover:gap-5 transition-all">
              Read Article <ArrowRight size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

// --- Layout Wrapper ---

const Navbar = ({ activePage, setPage }: { activePage: string, setPage: (p: string) => void }) => {
  const [scrolled, setScrolled] = useState(false);
  const isLightPage = ['menu', 'story', 'blog'].includes(activePage);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = scrolled 
    ? 'bg-food-dark/95 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl' 
    : isLightPage 
      ? 'bg-food-cream/80 backdrop-blur-md py-6' 
      : 'py-6';

  const textColor = (scrolled || !isLightPage) ? 'text-white' : 'text-food-dark';
  const subTextColor = (scrolled || !isLightPage) ? 'text-white/60' : 'text-food-dark/60';
  const hoverBg = (scrolled || !isLightPage) ? 'hover:bg-white/5' : 'hover:bg-food-dark/5';

  return (
    <nav className={`fixed top-0 w-full z-50 px-6 transition-all duration-500 ${navClasses}`}>
      <div className="container mx-auto flex items-center justify-between">
        <div 
          onClick={() => setPage('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="bg-food-yellow rounded-2xl p-2.5 text-food-dark group-hover:rotate-[360deg] transition-transform duration-700">
            <ChefHat size={28} strokeWidth={3} />
          </div>
          <span className={`font-display font-black text-2xl tracking-tighter uppercase leading-[1] ${textColor}`}>
            KAMDHENU<br/><span className="text-food-yellow">SWEETS</span>
          </span>
        </div>

        <div className={`hidden lg:flex items-center gap-2 px-6 py-2.5 rounded-full border shadow-sm transition-colors ${
          (scrolled || !isLightPage) ? 'bg-white/5 border-white/10' : 'bg-food-dark/5 border-food-dark/10'
        }`}>
          {NAV_LINKS.map((link) => (
            <button 
              key={link.id} 
              onClick={() => setPage(link.id)}
              className={`px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                activePage === link.id ? 'bg-food-yellow text-food-dark shadow-md' : `${subTextColor} hover:text-current ${hoverBg}`
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className={`p-2.5 rounded-full cursor-pointer transition-colors backdrop-blur-md lg:bg-transparent ${
            (scrolled || !isLightPage) ? 'text-white bg-white/5' : 'text-food-dark bg-food-dark/5'
          }`}>
            <Search size={20} />
          </div>
          <button className="bg-food-yellow text-food-dark px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-2.5 shadow-lg group">
            <ShoppingBag size={14} fill="currentColor" className="group-hover:-rotate-12 transition-transform" />
            <span className="hidden sm:inline">Enquiry Now</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: string) => void }) => {
  return (
    <footer className="px-6 py-20 bg-food-cream">
      <div className="container mx-auto">
        <div className="bg-food-dark rounded-[60px] p-12 lg:p-20 flex flex-col items-center gap-20 shadow-[-20px_40px_100px_rgba(0,0,0,0.3)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-pattern opacity-[0.03] pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-12 z-10">
            <div className="flex items-center gap-4 cursor-pointer" onClick={() => setPage('home')}>
              <div className="bg-food-yellow rounded-2xl p-3 text-food-dark">
                <ChefHat size={32} strokeWidth={3} />
              </div>
              <span className="font-display font-black text-4xl tracking-tighter uppercase text-white leading-[1]">
                KAMDHENU<br/><span className="text-food-yellow">SWEETS</span>
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
              {NAV_LINKS.map(link => (
                <button 
                  key={link.id}
                  onClick={() => setPage(link.id)}
                  className="text-white/40 hover:text-food-yellow font-black text-[10px] uppercase tracking-[0.4em] transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-6">
              <Instagram size={20} className="text-white/40 hover:text-food-yellow transition-colors cursor-pointer" />
              <Facebook size={20} className="text-white/40 hover:text-food-yellow transition-colors cursor-pointer" />
              <Twitter size={20} className="text-white/40 hover:text-food-yellow transition-colors cursor-pointer" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 w-full gap-12 border-t border-white/5 pt-20 z-10">
            <div>
              <h5 className="text-food-yellow font-black text-xs uppercase tracking-[0.3em] mb-8">Contact Info</h5>
              <div className="space-y-4 opacity-70">
                <p className="text-[10px] font-black uppercase text-white tracking-widest">{BRAND_INFO.address}</p>
                <p className="text-[10px] font-black uppercase text-white tracking-widest">{BRAND_INFO.phone}</p>
                <p className="text-[10px] font-black uppercase text-white tracking-widest">{BRAND_INFO.email}</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[45px] p-8 flex items-center gap-8 group hover:bg-white/10 transition-colors">
              <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-2xl relative">
                <img src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=200&q=80" className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-food-yellow/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <p className="text-white text-[10px] font-black uppercase tracking-widest mb-3 leading-relaxed">Want sweetness at your<br/>special events?</p>
                <button className="text-food-yellow font-black text-xs uppercase tracking-widest flex items-center gap-1 group/btn">
                  Franchise info <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="lg:text-right flex flex-col lg:items-end justify-center">
              <p className="text-food-yellow font-black text-3xl mb-2 font-display">TRADITION</p>
              <p className="text-white/30 text-[10px] font-black uppercase tracking-widest">8:00 AM — 11:30 PM</p>
            </div>
          </div>
        </div>
        <div className="mt-12 text-center">
          <p className="text-food-dark/20 text-[10px] font-black uppercase tracking-[0.6em]">
            © 2026 {BRAND_INFO.name}. All Rights Reserved. Design by <a href="https://ozosoft.in" target="_blank" rel="noopener noreferrer" className="hover:text-food-dark transition-colors">OZOSOFT</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case 'menu': return <MenuView />;
      case 'daily': return <DailyView />;
      case 'story': return <StoryView />;
      case 'best': return <BestView />;
      case 'blog': return <BlogView />;
      default: return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Hero setPage={setCurrentPage} />
          
          {/* New History Section */}
          <section className="py-32 px-6 bg-food-cream">
            <div className="container mx-auto">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                <div className="order-2 lg:order-1">
                  <SectionHeader subtitle="Since 1997" title="Our<br/>Legacy" />
                  <div className="space-y-6 text-food-dark/70 text-lg font-medium leading-relaxed max-w-xl">
                    <p>
                      Established in the year 1997, <span className="text-food-dark font-black">Kamdhenu’s Sweets</span> started its journey in a humble 150sqft shop at Baghajatin in south Kolkata. 
                    </p>
                    <p>
                      Our founder <span className="text-food-dark font-black">Shri Gautam Ghosh</span> began his journey with a vision to treat the people of Kolkata to the opulence of Bengali culture and tradition through the rich taste of Bengali sweets.
                    </p>
                    <p>
                      Within the next three years, he expanded to our flagship store at Baghajatin More. By 2010, we had 8 outlets. Presently, we have 15 outlets serving the authentic beauty of Bengali sweet heritage.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-8 mt-12 mb-12">
                    <div className="border-l-4 border-food-yellow pl-6">
                      <p className="text-4xl font-display font-black mb-1 tracking-tight text-food-dark">15</p>
                      <p className="text-xs font-black uppercase text-food-mauve tracking-widest">Outlets in Kolkata</p>
                    </div>
                    <div className="border-l-4 border-food-yellow pl-6">
                      <p className="text-4xl font-display font-black mb-1 tracking-tight text-food-dark">1997</p>
                      <p className="text-xs font-black uppercase text-food-mauve tracking-widest">Year of Origin</p>
                    </div>
                  </div>
                  <Button onClick={() => setCurrentPage('story')}>Read Full Story</Button>
                </div>
                <div className="order-1 lg:order-2 relative">
                   <div className="aspect-square rounded-[60px] overflow-hidden border-[15px] border-white shadow-2xl skew-y-2">
                      <img 
                        src="https://c.ndtvimg.com/2025-08/1222o4nk_food_295x200_08_August_25.jpg" 
                        alt="Kolkata Tradition" 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                        referrerPolicy="no-referrer"
                      />
                   </div>
                   <div className="absolute -top-10 -left-10 bg-food-yellow p-8 rounded-[40px] shadow-2xl rotate-[-6deg] hidden sm:block">
                      <p className="font-display font-black text-4xl mb-1 italic">150sqft</p>
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Humble Beginning</p>
                   </div>
                </div>
              </div>
            </div>
          </section>

          <FeatureSection />
          
          <FeaturedProducts setPage={setCurrentPage} />

          <Testimonials />
          <HomeContact />
        </motion.div>
      );
    }
  };

  return (
    <div className="relative selection:bg-food-yellow selection:text-food-dark">
      <Navbar activePage={currentPage} setPage={setCurrentPage} />
      <main>
        {renderContent()}
      </main>
      <Footer setPage={setCurrentPage} />
    </div>
  );
}

