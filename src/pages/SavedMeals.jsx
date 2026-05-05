import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Search, Utensils, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SavedMeals = () => {
  const navigate = useNavigate();
  const favorites = [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Your Favorites</h1>
          <p className="text-slate-400 text-sm mt-1">All the dishes you've loved in one place.</p>
        </div>
        <div className="bg-red-50 px-4 py-2 rounded-xl flex items-center space-x-2 text-red-500 font-bold text-sm border border-red-100">
          <Heart className="w-4 h-4 fill-current" />
          <span>{favorites.length} Saved</span>
        </div>
      </div>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" />
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-white border border-slate-100 rounded-3xl p-16 text-center shadow-sm">
          <div className="w-20 h-20 bg-gradient-to-br from-red-50 to-pink-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-red-300" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-3">No favorites yet</h2>
          <p className="text-slate-400 text-sm mb-8 max-w-sm mx-auto">Start exploring and save your favorite dishes by clicking the heart icon on any food item.</p>
          <button onClick={() => navigate('/')} className="btn-primary flex items-center space-x-2 mx-auto">
            <Search className="w-4 h-4" /><span>Discover Food</span>
          </button>
        </motion.div>
      )}

      <div className="mt-16">
        <div className="flex items-center space-x-2 mb-6">
          <Sparkles className="w-5 h-5 text-primary-500" />
          <h3 className="text-xl font-bold text-slate-900">Popular Right Now</h3>
        </div>
        <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-10 text-center border border-slate-100">
          <Utensils className="w-10 h-10 text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">Explore our featured dishes to find your next favorite meal.</p>
        </div>
      </div>
    </div>
  );
};

export default SavedMeals;
