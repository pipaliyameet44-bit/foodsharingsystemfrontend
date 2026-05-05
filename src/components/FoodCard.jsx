import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const FoodCard = ({ food }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="card group cursor-pointer"
    >
      <Link to={`/food/${food._id}`}>
        <div className="relative h-52 overflow-hidden">
          <img
            src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'}
            alt={food.title}
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'; }}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-primary-700 shadow-sm">
            {food.category}
          </div>
          <div className="absolute top-3 right-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-3 py-1 rounded-lg text-sm font-bold shadow-lg shadow-primary-500/30">
            ₹{food.price}
          </div>

          {/* Hover arrow */}
          <div className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
            <ArrowUpRight className="w-5 h-5 text-primary-600" />
          </div>
        </div>

        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-base font-bold text-slate-800 line-clamp-1 group-hover:text-primary-700 transition-colors">{food.title}</h3>
            <div className="flex items-center text-amber-500 font-bold ml-2 shrink-0">
              <Star className="w-3.5 h-3.5 fill-current mr-0.5" />
              <span className="text-xs">4.5</span>
            </div>
          </div>

          <p className="text-slate-400 text-sm mb-4 line-clamp-2 leading-relaxed">
            {food.description}
          </p>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center text-slate-500 text-xs">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-[8px] font-bold mr-1.5">
                {food.cookId?.name?.charAt(0) || 'C'}
              </div>
              <span className="font-medium">{food.cookId?.name || 'Local Kitchen'}</span>
            </div>
            <div className="flex items-center text-slate-400 text-xs">
              <Clock className="w-3 h-3 mr-1" />
              <span>20-30 min</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default FoodCard;
