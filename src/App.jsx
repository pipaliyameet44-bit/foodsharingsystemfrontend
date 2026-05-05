import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

import Chatbot from './components/Chatbot';

// Pages (to be created)
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import FoodDetails from './pages/FoodDetails';
import Cart from './pages/Cart';
import UserOrders from './pages/UserOrders';
import CookDashboard from './pages/CookDashboard';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import SavedMeals from './pages/SavedMeals';
import Legal from './pages/Legal';

const ProtectedRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();

  // If we are still loading AND there is no cached user, show loading screen
  if (loading && !user) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-primary-100 border-t-primary-500 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-bold">Verifying Session...</p>
      </div>
    );
  }

  // If loading is done or we have a cached user, perform role checks
  if (!user && !loading) return <Navigate to="/login" />;

  if (user && roles && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/food/:id" element={<FoodDetails />} />

            {/* User Routes */}
            <Route path="/cart" element={
              <ProtectedRoute roles={['user']}><Cart /></ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute roles={['user']}><UserOrders /></ProtectedRoute>
            } />

            {/* Cook Routes */}
            <Route path="/cook/dashboard" element={
              <ProtectedRoute roles={['cook']}><CookDashboard /></ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={
              <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
            } />

            {/* Information Routes */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/saved" element={<SavedMeals />} />
            <Route path="/legal" element={<Legal />} />
          </Routes>
        </main>
        <footer className="bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent" />
          <div className="max-w-7xl mx-auto px-4 py-14">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
              <div className="space-y-3">
                <h4 className="text-lg font-extrabold bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">HomeFood</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Connecting home cooks with food lovers since 2026.</p>
              </div>
              <div>
                <h5 className="font-bold text-sm mb-4 text-slate-300">Platform</h5>
                <ul className="space-y-2.5 text-sm text-slate-500">
                  <li><Link to="/" className="hover:text-primary-400 transition-colors">Explore Foods</Link></li>
                  <li><Link to="/saved" className="hover:text-primary-400 transition-colors">Saved Meals</Link></li>
                  <li><Link to="/cart" className="hover:text-primary-400 transition-colors">Shopping Cart</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-sm mb-4 text-slate-300">Company</h5>
                <ul className="space-y-2.5 text-sm text-slate-500">
                  <li><Link to="/about" className="hover:text-primary-400 transition-colors">About Us</Link></li>
                  <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact Us</Link></li>
                  <li><Link to="/faq" className="hover:text-primary-400 transition-colors">FAQ</Link></li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-sm mb-4 text-slate-300">Legal</h5>
                <ul className="space-y-2.5 text-sm text-slate-500">
                  <li><Link to="/legal" className="hover:text-primary-400 transition-colors">Privacy Policy</Link></li>
                  <li><Link to="/legal" className="hover:text-primary-400 transition-colors">Terms of Service</Link></li>
                </ul>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-800/80 text-center">
              <p className="text-slate-600 text-xs">© 2026 Home Food Sharing Network. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
      <Chatbot />
    </Router>
  );
}

export default App;
