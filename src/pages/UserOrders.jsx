import React, { useState, useEffect } from 'react';
import { getMyOrders, rateOrder, updateOrderStatus } from '../services/api';
import { toast } from 'react-hot-toast';
import { Package, Clock, CheckCircle2, XCircle, Search, Star, X, Loader2, ChevronRight, Truck, MapPin, ChefHat } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UserOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ratingModalOpen, setRatingModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [ratingValue, setRatingValue] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [submittingRating, setSubmittingRating] = useState(false);
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [cancellingOrderId, setCancellingOrderId] = useState(null);
  const [cancelReason, setCancelReason] = useState('');

  const loadOrders = async () => {
    try { const { data } = await getMyOrders(); setOrders(data); }
    catch (e) { toast.error('Failed to load orders'); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadOrders(); }, []);

  const statusConfig = {
    delivered: { color: 'text-emerald-700 bg-emerald-50 border-emerald-200', icon: CheckCircle2, label: 'Delivered' },
    pending: { color: 'text-amber-700 bg-amber-50 border-amber-200', icon: Clock, label: 'Pending' },
    accepted: { color: 'text-blue-700 bg-blue-50 border-blue-200', icon: Truck, label: 'Accepted' },
    rejected: { color: 'text-red-700 bg-red-50 border-red-200', icon: XCircle, label: 'Rejected' },
    cancelled: { color: 'text-red-700 bg-red-50 border-red-200', icon: XCircle, label: 'Cancelled' },
  };

  const submitCancelOrder = async (orderId) => {
    if (!cancelReason.trim()) {
      toast.error('Please enter a reason for cancellation');
      return;
    }
    try {
      await updateOrderStatus(orderId, { status: 'cancelled', rejectReason: cancelReason });
      toast.success('Order cancelled successfully');
      setCancellingOrderId(null);
      setCancelReason('');
      loadOrders();
    } catch (error) {
      toast.error('Failed to cancel order');
    }
  };

  const openRatingModal = (order) => {
    setSelectedOrder(order); setRatingValue(5); setReviewText(''); setRatingModalOpen(true);
  };

  const openTrackingModal = (order) => {
    setTrackingOrder(order);
    setTrackingModalOpen(true);
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    setSubmittingRating(true);
    try {
      await rateOrder(selectedOrder._id, { rating: ratingValue, review: reviewText });
      toast.success('Thank you for your rating!');
      setRatingModalOpen(false); loadOrders();
    } catch (e) { toast.error(e.response?.data?.message || 'Failed to submit rating'); }
    finally { setSubmittingRating(false); }
  };

  const ratingLabels = ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent!'];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">My Orders</h1>
        <p className="text-slate-400 text-sm mt-1">Track your current and past meal deliveries</p>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 p-6">
              <div className="flex justify-between mb-4"><div className="h-5 shimmer rounded-lg w-32" /><div className="h-6 shimmer rounded-full w-20" /></div>
              <div className="h-16 shimmer rounded-xl mb-4" />
              <div className="flex justify-between"><div className="h-4 shimmer rounded-lg w-40" /><div className="h-6 shimmer rounded-lg w-20" /></div>
            </div>
          ))}
        </div>
      ) : orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order, i) => {
            const status = statusConfig[order.status] || statusConfig.pending;
            const StatusIcon = status.icon;
            return (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                key={order._id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="p-5">
                  {/* Header */}
                  <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 bg-slate-50 rounded-xl">
                        <Package className="w-5 h-5 text-primary-500" />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Order</p>
                        <p className="text-sm font-bold text-slate-800">#{order._id.slice(-8)}</p>
                      </div>
                    </div>
                    <div className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border ${status.color}`}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      <span>{status.label || order.status}</span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-2 mb-5">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-slate-50/80 px-4 py-3 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <span className="w-8 h-8 bg-white rounded-lg flex items-center justify-center font-bold text-xs text-primary-600 shadow-sm border border-slate-100">
                            {item.quantity}x
                          </span>
                          <span className="font-semibold text-sm text-slate-700">{item.title}</span>
                        </div>
                        <span className="font-bold text-sm text-slate-900">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {order.rejectReason && (
                    <div className="mb-5 p-3 bg-red-50 border border-red-100 rounded-xl">
                      <p className="text-xs font-bold text-red-800 mb-1">Reason for Cancellation:</p>
                      <p className="text-sm text-red-600">{order.rejectReason}</p>
                    </div>
                  )}

                  {cancellingOrderId === order._id && (
                    <div className="mb-4 p-4 bg-red-50/50 border border-red-100 rounded-xl">
                      <p className="text-sm font-bold text-slate-800 mb-2">Why are you cancelling?</p>
                      <textarea 
                        value={cancelReason}
                        onChange={(e) => setCancelReason(e.target.value)}
                        placeholder="Please enter your reason..."
                        className="w-full p-3 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-red-500 mb-3"
                        rows="2"
                      />
                      <div className="flex justify-end space-x-3">
                        <button 
                          onClick={() => setCancellingOrderId(null)}
                          className="py-2 px-4 bg-white text-slate-600 rounded-lg text-sm font-bold border border-slate-200 transition-colors hover:bg-slate-50"
                        >
                          Keep Order
                        </button>
                        <button 
                          onClick={() => submitCancelOrder(order._id)}
                          className="py-2 px-4 bg-red-500 text-white rounded-lg text-sm font-bold transition-colors hover:bg-red-600 shadow-md shadow-red-500/20"
                        >
                          Confirm Cancellation
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-100 gap-3">
                    <div className="flex items-center text-slate-400 text-xs">
                      <Clock className="w-3.5 h-3.5 mr-1.5" />
                      <span>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400 font-medium">Total</p>
                        <p className="text-lg font-extrabold text-slate-900">₹{order.totalAmount}</p>
                      </div>
                      {order.status === 'delivered' ? (
                        order.rating ? (
                          <div className="flex items-center space-x-0.5 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-3.5 h-3.5 ${i < order.rating ? 'fill-amber-400 text-amber-400' : 'text-amber-200'}`} />
                            ))}
                          </div>
                        ) : (
                          <button onClick={() => openRatingModal(order)} className="btn-primary text-xs !py-2 !px-4">Rate Order</button>
                        )
                      ) : order.status === 'pending' ? (
                        <div className="flex items-center space-x-3">
                          {cancellingOrderId !== order._id && (
                            <button 
                              onClick={() => {
                                setCancellingOrderId(order._id);
                                setCancelReason('');
                              }} 
                              className="text-red-500 font-bold text-xs hover:underline flex items-center"
                            >
                              Cancel Order
                            </button>
                          )}
                          <button onClick={() => openTrackingModal(order)} className="text-primary-600 font-bold text-xs hover:underline flex items-center">Track <ChevronRight className="w-3.5 h-3.5 ml-0.5" /></button>
                        </div>
                      ) : order.status !== 'rejected' && order.status !== 'cancelled' ? (
                        <button onClick={() => openTrackingModal(order)} className="text-primary-600 font-bold text-xs hover:underline flex items-center">Track <ChevronRight className="w-3.5 h-3.5 ml-0.5" /></button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">No orders yet</h3>
          <p className="text-slate-400 text-sm mb-6">Explore delicious home-cooked meals!</p>
          <button onClick={() => window.location.href = '/'} className="btn-primary">Explore Menu</button>
        </div>
      )}

      {/* Rating Modal */}
      <AnimatePresence>
        {ratingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setRatingModalOpen(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex justify-between items-center shrink-0">
                <h3 className="text-lg font-extrabold text-slate-800">Rate your meal</h3>
                <button onClick={() => setRatingModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitRating} className="p-6 space-y-5 overflow-y-auto flex-1">
                <div className="text-center">
                  <p className="text-slate-500 text-sm mb-4">How was the food from <span className="font-bold text-slate-800">{selectedOrder?.cookId?.name || 'the cook'}</span>?</p>
                  <div className="flex justify-center space-x-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button key={star} type="button" onClick={() => setRatingValue(star)}
                        className={`p-1.5 rounded-xl transition-all ${ratingValue >= star ? 'text-amber-400 scale-110' : 'text-slate-200 hover:text-amber-200'}`}>
                        <Star className="w-9 h-9 fill-current" />
                      </button>
                    ))}
                  </div>
                  <p className="text-sm font-bold mt-2 text-amber-500">{ratingLabels[ratingValue - 1]}</p>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Review (optional)</label>
                  <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)}
                    className="input-field resize-none" placeholder="Tell others what you loved..." rows="3" />
                </div>
                <button type="submit" disabled={submittingRating}
                  className="w-full btn-primary h-12 text-base flex items-center justify-center space-x-2">
                  {submittingRating ? (<><Loader2 className="w-5 h-5 animate-spin" /><span>Submitting...</span></>) : <span>Submit Rating</span>}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Tracking Modal */}
      <AnimatePresence>
        {trackingModalOpen && trackingOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setTrackingModalOpen(false)}>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex justify-between items-center shrink-0">
                <h3 className="text-lg font-extrabold text-slate-800">Track Order</h3>
                <button onClick={() => setTrackingModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-8 overflow-y-auto flex-1">
                <div className="text-center">
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Order ID</p>
                  <p className="text-xl font-extrabold text-slate-900">#{trackingOrder._id.slice(-8)}</p>
                </div>

                <div className="relative pl-4">
                  {/* Timeline Line */}
                  <div className="absolute left-[1.375rem] top-3 bottom-3 w-0.5 bg-slate-100" />
                  
                  {(() => {
                    const steps = [
                      { id: 'pending', label: 'Order Placed', desc: 'Waiting for cook to accept', icon: Clock },
                      { id: 'accepted', label: 'Order Accepted', desc: 'The cook has accepted your order', icon: CheckCircle2 },
                      { id: 'in-progress', label: 'Preparing Food', desc: 'Your meal is being prepared', icon: ChefHat },
                      { id: 'delivered', label: 'Delivered', desc: 'Enjoy your meal!', icon: MapPin },
                    ];
                    
                    const statuses = ['pending', 'accepted', 'in-progress', 'delivered'];
                    const currentIdx = statuses.indexOf(trackingOrder.status);
                    
                    return steps.map((step, idx) => {
                      const isCompleted = currentIdx >= idx;
                      const StepIcon = step.icon;
                      
                      return (
                        <div key={step.id} className="relative flex items-start mb-8 last:mb-0">
                          <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 bg-white ${
                            isCompleted ? 'border-primary-500 text-primary-500' : 'border-slate-200 text-slate-300'
                          }`}>
                            <StepIcon className="w-4 h-4" />
                          </div>
                          <div className="ml-4 flex-1">
                            <h4 className={`text-base font-bold ${isCompleted ? 'text-slate-900' : 'text-slate-400'}`}>
                              {step.label}
                            </h4>
                            <p className="text-sm text-slate-500 mt-1">{step.desc}</p>
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserOrders;
