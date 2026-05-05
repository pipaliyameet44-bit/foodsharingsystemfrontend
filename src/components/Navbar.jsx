import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, UtensilsCrossed, Menu } from 'lucide-react';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <UtensilsCrossed className="w-8 h-8 text-primary-500" />
            <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              HomeFood
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-slate-600 hover:text-primary-500 font-medium">Explore</Link>
            {user?.role === 'user' && (
              <>
                <Link to="/orders" className="text-slate-600 hover:text-primary-500 font-medium">My Orders</Link>
                <Link to="/cart" className="relative p-2 text-slate-600 hover:text-primary-500">
                  <ShoppingCart className="w-6 h-6" />
                  {cartItems.length > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-secondary-500 text-white text-[10px] flex items-center justify-center rounded-full">
                      {cartItems.length}
                    </span>
                  )}
                </Link>
              </>
            )}
            {user?.role === 'cook' && (
              <Link to="/cook/dashboard" className="text-slate-600 hover:text-primary-500 font-medium">Kitchen Dashboard</Link>
            )}
            {user?.role === 'admin' && (
              <Link to="/admin/dashboard" className="text-slate-600 hover:text-primary-500 font-medium">Admin Panel</Link>
            )}

            {user ? (
              <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-slate-200">
                <span className="text-sm font-medium text-slate-700">Hi, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="p-2 text-slate-500 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-slate-600 font-medium hover:text-primary-500">Login</Link>
                <Link to="/register" className="btn-primary">Register</Link>
              </div>
            )}
          </div>

          <div className="md:hidden">
            <Menu className="w-6 h-6 text-slate-600" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
