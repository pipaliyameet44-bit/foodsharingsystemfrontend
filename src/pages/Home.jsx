import React, { useState, useEffect } from 'react';
import { fetchFoods } from '../services/api';
import FoodCard from '../components/FoodCard';
import { Search, Loader2, Utensils, ShoppingBag, Sparkles, ChevronRight, Flame, X } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
  { name: 'Veg', emoji: '🥬' }, { name: 'Non-Veg', emoji: '🍗' },
  { name: 'Dessert', emoji: '🍰' }, { name: 'Snack', emoji: '🍟' }, { name: 'Main Course', emoji: '🍛' }
];

const steps = [
  { step: '01', title: 'Browse & Discover', desc: 'Explore homemade dishes from talented cooks nearby.', icon: Search, gradient: 'from-blue-500 to-indigo-500' },
  { step: '02', title: 'Order with Ease', desc: 'Pick favorites, add to cart, and order securely.', icon: ShoppingBag, gradient: 'from-primary-500 to-emerald-500' },
  { step: '03', title: 'Enjoy Your Meal', desc: 'Get food delivered fresh or pick it up directly.', icon: Flame, gradient: 'from-secondary-500 to-amber-500' },
];

const Home = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState(20000);

  useEffect(() => {
    const loadFoods = async () => {
      setLoading(true);
      try { const { data } = await fetchFoods({ search, category, maxPrice }); setFoods(data); }
      catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    const t = setTimeout(loadFoods, 500);
    return () => clearTimeout(t);
  }, [search, category, maxPrice]);

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-primary-900">
        <div className="absolute inset-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="absolute top-20 -left-20 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 -right-20 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md text-white/90 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/10">
            <Sparkles className="w-4 h-4 text-primary-400" /><span>Fresh homemade food from local cooks</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Delicious Home-Cooked<br />
            <span className="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">Meals, Delivered Fresh</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-slate-300 mb-10 max-w-xl mx-auto">
            Connect with home cooks nearby and enjoy fresh, healthy, authentic homemade food.
          </motion.p>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-2xl">
            <div className="flex-grow flex items-center px-4 w-full">
              <Search className="text-slate-400 w-5 h-5 mr-3 shrink-0" />
              <input type="text" placeholder="Search for dishes, cuisines..." className="w-full py-2.5 text-slate-800 outline-none bg-transparent text-sm"
                value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <button className="w-full sm:w-auto btn-primary h-11 px-8 text-sm !rounded-xl shrink-0">Find Food</button>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 mt-12 flex flex-col md:flex-row gap-8 relative z-20">
        
        {/* Left Sidebar Filter */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 sticky top-24 space-y-8">
            <div>
              <h3 className="font-bold text-slate-800 mb-4 flex items-center">
                <Sparkles className="w-4 h-4 mr-2 text-primary-500" />
                Categories
              </h3>
              <div className="flex flex-col space-y-2">
                <button onClick={() => setCategory('')}
                  className={`flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all ${!category ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
                  <span className="w-6 text-left">🍽️</span> All Dishes
                </button>
                {categories.map(c => (
                  <button key={c.name} onClick={() => setCategory(c.name)}
                    className={`flex items-center px-4 py-3 rounded-xl text-sm font-semibold transition-all ${category === c.name ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
                    <span className="w-6 text-left">{c.emoji}</span> {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-4 flex items-center justify-between">
                <span>Max Price</span>
                <span className="text-primary-600">₹{maxPrice}</span>
              </h3>
              <input 
                type="range" 
                min="10" 
                max="20000" 
                step="50"
                value={maxPrice} 
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary-500 focus:outline-none"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
                <span>₹10</span>
                <span>₹20,000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Food Grid */}
        <div className="flex-grow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">{category ? `${category} Specials` : 'All Homemade Dishes'}</h2>
              <p className="text-sm text-slate-400 mt-1">{loading ? 'Loading...' : `${foods.length} dishes available`}</p>
            </div>
            {category && <button onClick={() => setCategory('')} className="text-sm text-primary-600 hover:text-primary-700 font-semibold flex items-center transition-colors">Clear Filter <X className="w-4 h-4 ml-1" /></button>}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                  <div className="h-52 shimmer" /><div className="p-5 space-y-3"><div className="h-4 shimmer rounded-lg w-3/4" /><div className="h-3 shimmer rounded-lg" /><div className="h-3 shimmer rounded-lg w-1/2" /></div>
                </div>
              ))}
            </div>
          ) : foods.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {foods.map((food, i) => (
                <motion.div key={food._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                  <FoodCard food={food} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-100">
              <Utensils className="w-10 h-10 text-slate-200 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800 mb-2">No dishes found</h3>
              <p className="text-slate-400 mb-6">Try adjusting your search or filters</p>
              <button onClick={() => { setSearch(''); setCategory(''); }} className="btn-primary">Clear Filters</button>
            </div>
          )}
        </div>
      </div>

      {/* How It Works */}
      <section className="py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="inline-block text-sm font-bold text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">HOW IT WORKS</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Three Simple Steps</h2>
          <p className="text-slate-400 mb-16 max-w-lg mx-auto">Getting fresh, homemade food is easier than you think.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="relative bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
                <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <div className="absolute top-6 right-6 text-4xl font-black text-slate-100 group-hover:text-primary-100 transition-colors">{item.step}</div>
                <h3 className="text-lg font-bold text-slate-800 mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
