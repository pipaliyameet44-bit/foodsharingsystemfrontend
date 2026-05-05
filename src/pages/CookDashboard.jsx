import React, { useState, useEffect } from 'react';
import { fetchFoods, createFood, updateFood, deleteFood, getCookOrders, updateOrderStatus } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Plus, Trash2, Edit, Check, X, IndianRupee, Package, Star, TrendingUp, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CookDashboard = () => {
  const { user } = useAuth();
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFood, setNewFood] = useState({
    title: '', description: '', price: '', category: 'Veg', image: ''
  });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rejectingOrderId, setRejectingOrderId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  const ratedOrders = orders.filter(o => o.rating);
  const avgRating = ratedOrders.length > 0 
    ? (ratedOrders.reduce((acc, o) => acc + o.rating, 0) / ratedOrders.length).toFixed(1)
    : 'N/A';

  const getProductRatings = () => {
    const productStats = {};
    orders.forEach(order => {
      if (order.rating) {
        order.items.forEach(item => {
          if (!productStats[item.title]) {
            productStats[item.title] = { sum: 0, count: 0 };
          }
          productStats[item.title].sum += order.rating;
          productStats[item.title].count += 1;
        });
      }
    });
    
    return Object.keys(productStats).map(title => ({
      title,
      avg: (productStats[title].sum / productStats[title].count).toFixed(1),
      count: productStats[title].count
    })).sort((a, b) => b.avg - a.avg);
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [foodsRes, ordersRes] = await Promise.all([
        fetchFoods({ cookId: user._id }), // Filter for this cook
        getCookOrders()
      ]);
      // Note: server-side filter for foods by cookId is handled by backend in a real app, 
      // here I'll filter manually for simplicity if needed, but the API should ideally handle it.
      setFoods(foodsRes.data.filter(f => f.cookId?._id === user._id));
      setOrders(ordersRes.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddFood = async (e) => {
    e.preventDefault();
    try {
      await createFood(newFood);
      toast.success('Food item added!');
      setShowAddModal(false);
      loadData();
    } catch (error) {
      toast.error('Failed to add food');
    }
  };

  const handleDeleteFood = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteFood(id);
        toast.success('Food removed');
        loadData();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleUpdateFood = async (e) => {
    e.preventDefault();
    try {
      await updateFood(editingFood._id, editingFood);
      toast.success('Food updated successfully');
      setIsEditModalOpen(false);
      loadData();
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const openEditModal = (food) => {
    setEditingFood({ ...food });
    setIsEditModalOpen(true);
  };

  const handleStatusUpdate = async (id, statusOrPayload) => {
    try {
      await updateOrderStatus(id, statusOrPayload);
      const statusText = typeof statusOrPayload === 'string' ? statusOrPayload : statusOrPayload.status;
      toast.success(`Order ${statusText}`);
      loadData();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const submitReject = async (orderId) => {
    if (!rejectReason.trim()) {
      toast.error('Please provide a reason');
      return;
    }
    await handleStatusUpdate(orderId, { status: 'rejected', rejectReason });
    setRejectingOrderId(null);
    setRejectReason('');
  };

  const stats = [
    { 
      label: 'Total Earnings', 
      value: `₹${(orders || []).reduce((acc, o) => acc + (o.status === 'delivered' ? (o.totalAmount || 0) : 0), 0)}`, 
      icon: IndianRupee, 
      color: 'text-green-500' 
    },
    { 
      label: 'Active Orders', 
      value: (orders || []).filter(o => ['pending', 'accepted', 'in-progress'].includes(o.status)).length, 
      icon: Package, 
      color: 'text-blue-500' 
    },
    { 
      label: 'Avg Rating', 
      value: avgRating, 
      icon: Star, 
      color: 'text-orange-500',
      onClick: () => setShowRatingModal(true)
    },
    { label: 'Growth', value: '+12%', icon: TrendingUp, color: 'text-purple-500' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900">Kitchen Dashboard</h1>
          <p className="text-slate-500 mt-2">Manage your homemade menu and incoming orders</p>
        </div>
        <div className="flex space-x-4">
          <button 
            onClick={loadData}
            className="p-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors"
            title="Refresh Dashboard"
          >
            <TrendingUp className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-primary flex items-center space-x-2 h-12"
          >
            <Plus className="w-5 h-5" />
            <span>Add New Dish</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
            whileTap={{ scale: 0.98 }}
            key={stat.label} 
            onClick={() => {
              if (stat.onClick) {
                stat.onClick();
              } else if (stat.label === 'Active Orders') {
                document.getElementById('recent-orders-section')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-left group transition-all hover:border-primary-100"
          >
            <stat.icon className={`w-8 h-8 ${stat.color} mb-4 transition-transform group-hover:scale-110`} />
            <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Menu Management */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-slate-800 flex items-center">
            My Menu Items
            <span className="ml-3 text-sm bg-slate-100 text-slate-500 px-3 py-1 rounded-full font-medium">
              {foods.length}
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence>
              {foods.map(food => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={food._id} 
                  className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex space-x-4"
                >
                  <img src={food.image} className="w-24 h-24 rounded-xl object-cover" alt={food.title} />
                  <div className="flex-grow">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-slate-800 line-clamp-1">{food.title}</h4>
                      <div className="flex space-x-1">
                        <button onClick={() => openEditModal(food)} className="text-slate-400 hover:text-primary-500 p-1">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDeleteFood(food._id)} className="text-slate-400 hover:text-red-500 p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">{food.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-primary-600 font-bold">₹{food.price}</span>
                      <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${food.category === 'Veg' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {food.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Incoming Orders */}
        <div id="recent-orders-section" className="space-y-6 scroll-mt-24">
          <h2 className="text-2xl font-bold text-slate-800">Recent Orders</h2>
          <div className="space-y-4">
            {orders.length > 0 ? orders.map(order => (
              <div key={order._id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Order #{order._id.slice(-6)}</p>
                    <h4 className="font-bold text-slate-800">{order.userId?.name}</h4>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-bold uppercase ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                    order.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
                
                <div className="space-y-3 mb-4">
                  {order.items.map(item => (
                    <div key={item.foodId} className="flex justify-between items-center text-sm bg-slate-50/50 p-2 rounded-xl border border-slate-100">
                      <div className="flex items-center space-x-3">
                        <span className="bg-slate-900 text-white px-2 py-0.5 rounded-lg text-xs font-black">
                          {(item.quantity || 1)}x
                        </span>
                        <span className="font-bold text-slate-700">{item.title}</span>
                      </div>
                      <span className="font-black text-slate-900">₹{item.price * (item.quantity || 1)}</span>
                    </div>
                  ))}
                </div>

                {order.rejectReason && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg">
                    <p className="text-xs font-bold text-red-800 mb-1">Reason for Cancellation:</p>
                    <p className="text-sm text-red-600">{order.rejectReason}</p>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-lg font-bold text-slate-900 self-start sm:self-center w-1/3">₹{order.totalAmount}</div>
                  <div className="flex space-x-2 w-full sm:w-2/3 justify-end">
                    {order.status === 'pending' && (
                      rejectingOrderId === order._id ? (
                        <div className="w-full flex flex-col space-y-2">
                          <textarea 
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Reason for cancellation..."
                            className="w-full p-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:outline-none focus:ring-2 focus:ring-red-500"
                            rows="2"
                          />
                          <div className="flex space-x-2">
                            <button 
                              onClick={() => setRejectingOrderId(null)}
                              className="flex-1 py-1.5 px-3 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold transition-colors hover:bg-slate-200"
                            >
                              Cancel
                            </button>
                            <button 
                              onClick={() => submitReject(order._id)}
                              className="flex-1 py-1.5 px-3 bg-red-500 text-white rounded-lg text-xs font-bold transition-colors hover:bg-red-600 shadow-md shadow-red-500/20"
                            >
                              Confirm
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <button 
                            onClick={() => {
                              setRejectingOrderId(order._id);
                              setRejectReason('');
                            }}
                            className="flex-1 py-2 px-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center"
                            title="Reject Order"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(order._id, 'accepted')}
                            className="flex-[2] py-2 px-4 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors font-bold text-sm flex items-center justify-center space-x-1.5"
                          >
                            <Check className="w-4 h-4" />
                            <span>Accept Order</span>
                          </button>
                        </>
                      )
                    )}
                    {order.status === 'accepted' && (
                      <button 
                        onClick={() => handleStatusUpdate(order._id, 'in-progress')}
                        className="w-full py-2 px-4 text-sm bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center space-x-1.5"
                      >
                        <Utensils className="w-4 h-4" />
                        <span>Start Cooking</span>
                      </button>
                    )}
                    {order.status === 'in-progress' && (
                      <button 
                        onClick={() => handleStatusUpdate(order._id, 'delivered')}
                        className="w-full py-2 px-4 text-sm bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 shadow-lg shadow-green-500/20 transition-all flex items-center justify-center space-x-1.5"
                      >
                        <Check className="w-4 h-4" />
                        <span>Mark Delivered</span>
                      </button>
                    )}
                    {(order.status === 'delivered' || order.status === 'rejected' || order.status === 'cancelled') && (
                      <div className="w-full py-2 text-sm text-center text-slate-400 font-bold bg-slate-50 rounded-lg">
                        Order {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )) : (
              <p className="text-slate-400 text-center py-12">No orders yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Add Food Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-8 max-w-lg w-full"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Add New Food Item</h3>
            <form onSubmit={handleAddFood} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">Dish Name</label>
                <input 
                  type="text" 
                  required 
                  className="input-field" 
                  value={newFood.title}
                  onChange={e => setNewFood({...newFood, title: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">Image URL</label>
                <input 
                  type="text" 
                  required 
                  className="input-field" 
                  value={newFood.image}
                  onChange={e => setNewFood({...newFood, image: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">Description</label>
                <textarea 
                  required 
                  className="input-field min-h-[100px]" 
                  value={newFood.description}
                  onChange={e => setNewFood({...newFood, description: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Price (₹)</label>
                  <input 
                    type="number" 
                    required 
                    className="input-field" 
                    value={newFood.price}
                    onChange={e => setNewFood({...newFood, price: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Category</label>
                  <select 
                    className="input-field"
                    value={newFood.category}
                    onChange={e => setNewFood({...newFood, category: e.target.value})}
                  >
                    <option value="Veg">Veg</option>
                    <option value="Non-Veg">Non-Veg</option>
                    <option value="Dessert">Dessert</option>
                    <option value="Snack">Snack</option>
                  </select>
                </div>
              </div>
              <div className="flex space-x-4 mt-8">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 btn-primary"
                >
                  Save Item
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
      {/* Edit Food Modal */}
      <AnimatePresence>
        {isEditModalOpen && editingFood && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-slate-900">Edit Dish Details</h3>
                <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleUpdateFood} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Dish Name</label>
                  <input 
                    type="text" 
                    required 
                    className="input-field" 
                    value={editingFood.title}
                    onChange={e => setEditingFood({...editingFood, title: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Image URL</label>
                  <input 
                    type="text" 
                    required 
                    className="input-field" 
                    value={editingFood.image}
                    onChange={e => setEditingFood({...editingFood, image: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Description</label>
                  <textarea 
                    required 
                    className="input-field min-h-[100px]" 
                    value={editingFood.description}
                    onChange={e => setEditingFood({...editingFood, description: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Price (₹)</label>
                    <input 
                      type="number" 
                      required 
                      className="input-field" 
                      value={editingFood.price}
                      onChange={e => setEditingFood({...editingFood, price: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">Category</label>
                    <select 
                      className="input-field"
                      value={editingFood.category}
                      onChange={e => setEditingFood({...editingFood, category: e.target.value})}
                    >
                      <option value="Veg">Veg</option>
                      <option value="Non-Veg">Non-Veg</option>
                      <option value="Dessert">Dessert</option>
                      <option value="Snack">Snack</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center space-x-2 py-2">
                  <input 
                    type="checkbox"
                    id="editIsAvailable"
                    checked={editingFood.isAvailable}
                    onChange={e => setEditingFood({...editingFood, isAvailable: e.target.checked})}
                    className="w-4 h-4 text-primary-500 rounded border-slate-300"
                  />
                  <label htmlFor="editIsAvailable" className="text-sm font-medium text-slate-700">Available for Order</label>
                </div>
                <div className="flex space-x-4 mt-8">
                  <button 
                    type="button" 
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 btn-primary"
                  >
                    Update Item
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Product-wise Rating Modal */}
      <AnimatePresence>
        {showRatingModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Product Ratings</h3>
                  <p className="text-slate-500 text-sm mt-1">Average ratings based on delivered orders</p>
                </div>
                <button onClick={() => setShowRatingModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                {getProductRatings().length > 0 ? (
                  getProductRatings().map((product, idx) => (
                    <div key={idx} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div>
                        <h4 className="font-bold text-slate-800">{product.title}</h4>
                        <p className="text-xs text-slate-400 mt-1">{product.count} rating{product.count !== 1 ? 's' : ''}</p>
                      </div>
                      <div className="flex items-center space-x-1 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                        <Star className="w-4 h-4 text-orange-400 fill-current" />
                        <span className="font-bold text-slate-700">{product.avg}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Star className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                    <p className="text-slate-500 font-medium">No ratings received yet</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CookDashboard;
