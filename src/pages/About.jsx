import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShieldCheck, Users, Clock } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Happy Users', value: '10K+', icon: Users, color: 'text-blue-500' },
    { label: 'Home Cooks', value: '500+', icon: Heart, color: 'text-red-500' },
    { label: 'Meals Delivered', value: '50K+', icon: Clock, color: 'text-green-500' },
    { label: 'Certified Kitchens', value: '100%', icon: ShieldCheck, color: 'text-primary-500' },
  ];

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-500/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black mb-6"
          >
            Reviving the Taste of <span className="text-primary-400">Home</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
          >
            We believe that the best food isn't made in factories or commercial kitchens—it's made at home, with love, tradition, and fresh ingredients.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 -mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-slate-50`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-1">{stat.value}</h3>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-lg text-slate-500 mb-8 leading-relaxed">
              Founded in 2026, HomeFood was born out of a simple realization: in our fast-paced world, we've lost touch with the nourishing, authentic meals our grandparents used to make. 
              <br /><br />
              Our platform empowers talented home cooks to share their heritage and culinary skills with their neighbors, creating a sustainable food ecosystem that reduces waste and promotes healthy eating.
            </p>
            <div className="space-y-4">
              {[
                'Empowering local home cooks',
                'Promoting authentic cultural cuisines',
                'Reducing industrial food waste',
                'Building stronger neighborhood connections'
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="font-bold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800" 
              className="rounded-[40px] shadow-2xl"
              alt="Cooking with love"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 max-w-xs">
              <p className="italic text-slate-600 mb-4">"HomeFood changed my life. I can finally share my family recipes while earning from my own kitchen."</p>
              <p className="font-bold text-slate-900">— Chef Maria</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
