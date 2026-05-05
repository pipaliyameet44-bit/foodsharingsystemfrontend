import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { Trash2, ShoppingBag, ArrowRight, Home, CreditCard, Banknote, Smartphone, X, Loader2, CheckCircle2, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const paymentOptions = [
  { id: 'card', icon: CreditCard, label: 'Credit / Debit Card', sub: 'Pay securely with your card' },
  { id: 'upi', icon: Smartphone, label: 'UPI (GPay, PhonePe)', sub: 'Instant transfer via UPI' },
  { id: 'cod', icon: Banknote, label: 'Cash on Delivery', sub: 'Pay when food arrives' },
];

const Cart = () => {
  const { cartItems, removeFromCart, clearCart, totalAmount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [processing, setProcessing] = useState(false);

  const handleCheckoutClick = () => {
    if (!user) { toast.error('Please login to checkout'); navigate('/login'); return; }
    setShowPaymentModal(true);
  };

  const processPayment = async () => {
    setProcessing(true);
    if (paymentMethod !== 'cod') await new Promise(r => setTimeout(r, 2000));
    try {
      await createOrder({
        items: cartItems.map(item => ({ foodId: item._id, title: item.title, quantity: item.quantity, price: item.price })),
        totalAmount,
        cookId: cartItems[0].cookId?._id || cartItems[0].cookId,
        deliveryAddress: user.location || 'Default Address',
        paymentStatus: paymentMethod === 'cod' ? 'unpaid' : 'paid'
      });
      toast.success(paymentMethod === 'cod' ? 'Order placed (COD)!' : 'Payment successful!');
      clearCart();
      setShowPaymentModal(false);
      navigate('/orders');
    } catch (e) { toast.error('Checkout failed'); }
    finally { setProcessing(false); }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 inline-block max-w-md">
          <div className="w-20 h-20 bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-slate-300" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-3">Your cart is empty</h2>
          <p className="text-slate-400 mb-8 text-sm">Looks like you haven't added anything yet. Let's find something delicious!</p>
          <button onClick={() => navigate('/')} className="btn-primary flex items-center space-x-2 mx-auto">
            <Home className="w-5 h-5" /><span>Browse Food</span>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Shopping Cart</h1>
        <p className="text-slate-400 text-sm mt-1">{cartItems.length} item{cartItems.length > 1 ? 's' : ''} in your cart</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item, i) => (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
              key={item._id}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4 hover:shadow-md transition-shadow">
              <img src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'} alt={item.title}
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'; }}
                className="w-20 h-20 rounded-xl object-cover shrink-0" />
              <div className="flex-grow min-w-0">
                <h3 className="text-base font-bold text-slate-800 truncate">{item.title}</h3>
                <p className="text-slate-400 text-xs mt-0.5">{item.category}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center bg-slate-50 rounded-lg px-3 py-1.5 font-bold text-sm text-slate-700">
                    {item.quantity} × ₹{item.price}
                  </div>
                  <span className="text-lg font-extrabold text-slate-900">₹{item.price * item.quantity}</span>
                </div>
              </div>
              <button onClick={() => removeFromCart(item._id)}
                className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all shrink-0">
                <Trash2 className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-6 text-white sticky top-24">
            <h3 className="text-lg font-bold mb-6">Order Summary</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-slate-400 text-sm">
                <span>Subtotal ({cartItems.length} items)</span>
                <span className="text-white font-bold">₹{totalAmount}</span>
              </div>
              <div className="flex justify-between text-slate-400 text-sm">
                <span>Delivery Fee</span>
                <span className="text-primary-400 font-bold">FREE</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between text-lg">
                <span className="font-bold">Total</span>
                <span className="font-extrabold">₹{totalAmount}</span>
              </div>
            </div>
            <button onClick={handleCheckoutClick}
              className="w-full btn-primary h-13 py-3.5 flex items-center justify-center space-x-2 text-base !shadow-xl !shadow-primary-500/30">
              <span>Checkout</span><ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-[11px] text-slate-500 mt-4 text-center">By clicking Checkout, you agree to our terms.</p>
          </div>
        </div>
      </div>

      {/* Payment Modal - FIXED */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => !processing && setShowPaymentModal(false)}>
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
                <button onClick={() => !processing && setShowPaymentModal(false)} disabled={processing}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors disabled:opacity-50">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-5 overflow-y-auto flex-1">
                <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-2xl p-4 mb-5 border border-slate-100">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-500">Item Total ({cartItems.length} items)</span>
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

                <h4 className="font-bold text-slate-800 mb-3 text-sm">Select Payment Method</h4>
                <div className="space-y-2.5">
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

              {/* Fixed Footer */}
              <div className="p-5 border-t border-slate-100 shrink-0">
                <button onClick={processPayment} disabled={processing}
                  className="w-full btn-primary h-13 py-3.5 text-base flex items-center justify-center space-x-2">
                  {processing ? (<><Loader2 className="w-5 h-5 animate-spin" /><span>Processing...</span></>) :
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

export default Cart;
