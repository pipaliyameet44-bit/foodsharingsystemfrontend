import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchFoodById, createOrder } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { ShoppingBag, Star, Clock, ChevronLeft, ShieldCheck, Heart, ShoppingCart, Plus, Minus, CreditCard, Banknote, Smartphone, X, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const FoodDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [ordering, setOrdering] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');

  useEffect(() => {
    const getFood = async () => {
      try { const { data } = await fetchFoodById(id); setFood(data); }
      catch (e) { toast.error('Failed to load food details'); }
      finally { setLoading(false); }
    };
    getFood();
  }, [id]);

  const handleAddToCart = () => {
    addToCart({ ...food, quantity: quantity || 1 });
    toast.success('Added to cart!');
  };

  const handleBuyNowClick = () => {
    if (!user) { toast.error('Please login to place an order'); navigate('/login'); return; }
    setShowPaymentModal(true);
  };

  const processPayment = async () => {
    const finalQty = quantity || 1;
    setOrdering(true);
    if (paymentMethod !== 'cod') await new Promise(r => setTimeout(r, 2000));
    try {
      await createOrder({
        items: [{ foodId: food._id, title: food.title, quantity: finalQty, price: food.price }],
        totalAmount: food.price * finalQty,
        cookId: food.cookId._id,
        deliveryAddress: user.location || 'Default Address',
        paymentStatus: paymentMethod === 'cod' ? 'unpaid' : 'paid'
      });
      toast.success(paymentMethod === 'cod' ? 'Order placed (COD)!' : 'Payment successful!');
      setShowPaymentModal(false);
      navigate('/orders');
    } catch (e) { toast.error(e.response?.data?.message || 'Failed to place order'); }
    finally { setOrdering(false); }
  };

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="h-[450px] shimmer rounded-3xl" />
        <div className="space-y-6"><div className="h-8 shimmer rounded-xl w-1/3" /><div className="h-12 shimmer rounded-xl w-3/4" /><div className="h-20 shimmer rounded-xl" /><div className="h-24 shimmer rounded-2xl" /><div className="h-16 shimmer rounded-2xl" /></div>
      </div>
    </div>
  );
  if (!food) return <div className="text-center py-20 text-slate-500">Food item not found</div>;

  const totalAmount = food.price * (quantity || 1);

  const paymentOptions = [
    { id: 'card', icon: CreditCard, label: 'Credit / Debit Card', sub: 'Pay securely with your card' },
    { id: 'upi', icon: Smartphone, label: 'UPI (GPay, PhonePe)', sub: 'Instant transfer via UPI' },
    { id: 'cod', icon: Banknote, label: 'Cash on Delivery', sub: 'Pay when food arrives' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center text-slate-400 hover:text-primary-600 mb-8 font-medium transition-colors text-sm">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="relative h-[400px] md:h-[480px] rounded-3xl overflow-hidden shadow-2xl shadow-slate-300/30">
          <img src={food.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'} alt={food.title}
            onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'; }}
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          <button className="absolute top-5 right-5 p-3 bg-white/90 backdrop-blur-sm rounded-xl text-slate-400 hover:text-red-500 transition-colors shadow-lg">
            <Heart className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-5 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg">
            <span className="text-sm font-bold text-primary-700">{food.category}</span>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
          <div className="flex items-center space-x-2 mb-3">
            <div className="flex items-center text-amber-500 bg-amber-50 px-3 py-1 rounded-lg text-sm font-bold">
              <Star className="w-4 h-4 fill-current mr-1" /> 4.5 <span className="text-amber-400 font-normal ml-1">(120)</span>
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">{food.title}</h1>
          <p className="text-slate-400 mb-6 leading-relaxed">{food.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl">
              <div className="p-2 bg-white rounded-xl shadow-sm"><Clock className="w-5 h-5 text-primary-500" /></div>
              <div><p className="text-xs text-slate-400">Prep Time</p><p className="text-sm font-bold text-slate-700">20-30 mins</p></div>
            </div>
            <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl">
              <div className="p-2 bg-white rounded-xl shadow-sm"><ShieldCheck className="w-5 h-5 text-primary-500" /></div>
              <div><p className="text-xs text-slate-400">Hygiene</p><p className="text-sm font-bold text-slate-700">Certified</p></div>
            </div>
          </div>

          {/* Price & Quantity */}
          <div className="flex items-center justify-between p-5 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl text-white mb-6">
            <div>
              <p className="text-slate-400 text-xs font-medium">Price per portion</p>
              <h2 className="text-2xl font-extrabold">₹{food.price}</h2>
            </div>
            <div className="flex items-center bg-white/10 rounded-xl p-1">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors">
                <Minus className="w-4 h-4" />
              </button>
              <input type="number" min="1" value={quantity}
                onChange={(e) => { const v = e.target.value; setQuantity(v === '' ? '' : Math.max(1, parseInt(v))); }}
                onBlur={() => { if (!quantity || quantity < 1) setQuantity(1); }}
                className="w-12 text-center font-bold text-lg bg-transparent border-none outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none text-white" />
              <button onClick={() => setQuantity((quantity || 1) + 1)} className="w-9 h-9 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button onClick={handleAddToCart} className="flex-1 btn-outline h-14 text-base flex items-center justify-center space-x-2">
              <ShoppingCart className="w-5 h-5" /><span>Add to Cart</span>
            </button>
            <button onClick={handleBuyNowClick} className="flex-[1.5] btn-primary h-14 text-base flex items-center justify-center space-x-2">
              <ShoppingBag className="w-5 h-5" /><span>Buy Now</span>
            </button>
          </div>

          {/* Cook Info */}
          <div className="mt-6 pt-6 border-t border-slate-100 flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
              {food.cookId?.name?.charAt(0) || 'C'}
            </div>
            <div>
              <p className="text-xs text-slate-400">Cooked with love by</p>
              <p className="font-bold text-slate-800 text-sm">{food.cookId?.name || 'Local Chef'}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Payment Modal - FIXED: proper scroll and centering */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => !ordering && setShowPaymentModal(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-100 flex justify-between items-center shrink-0">
                <h3 className="text-lg font-extrabold text-slate-800">Checkout & Payment</h3>
                <button onClick={() => !ordering && setShowPaymentModal(false)} disabled={ordering}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors disabled:opacity-50">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-5 overflow-y-auto flex-1">
                {/* Order Summary */}
                <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-2xl p-4 mb-5 border border-slate-100">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-500">Item Total ({quantity || 1}x)</span>
                    <span className="font-bold text-slate-800">₹{totalAmount}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-500">Delivery Fee</span>
                    <span className="font-bold text-primary-600">Free</span>
                  </div>
                  <div className="flex justify-between text-lg pt-3 border-t border-slate-200 mt-2">
                    <span className="font-extrabold text-slate-900">Total</span>
                    <span className="font-extrabold text-primary-600">₹{totalAmount}</span>
                  </div>
                </div>

                {/* Payment Methods */}
                <h4 className="font-bold text-slate-800 mb-3 text-sm">Select Payment Method</h4>
                <div className="space-y-2.5 mb-5">
                  {paymentOptions.map(opt => (
                    <button key={opt.id} onClick={() => setPaymentMethod(opt.id)}
                      className={`w-full flex items-center p-3.5 rounded-2xl border-2 transition-all ${paymentMethod === opt.id ? 'border-primary-500 bg-primary-50/60 shadow-sm' : 'border-slate-100 hover:border-slate-200'}`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-3.5 shrink-0 ${paymentMethod === opt.id ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'bg-slate-100 text-slate-500'}`}>
                        <opt.icon className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className={`font-bold text-sm ${paymentMethod === opt.id ? 'text-primary-700' : 'text-slate-700'}`}>{opt.label}</p>
                        <p className="text-xs text-slate-400">{opt.sub}</p>
                      </div>
                      {paymentMethod === opt.id && <CheckCircle2 className="w-5 h-5 text-primary-500 ml-auto shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fixed Footer Button */}
              <div className="p-5 border-t border-slate-100 shrink-0">
                <button onClick={processPayment} disabled={ordering}
                  className="w-full btn-primary h-13 py-3.5 text-base flex items-center justify-center space-x-2">
                  {ordering ? (<><Loader2 className="w-5 h-5 animate-spin" /><span>Processing...</span></>) :
                    (<span>{paymentMethod === 'cod' ? 'Place Order' : `Pay ₹${totalAmount}`}</span>)}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FoodDetails;
