import React, { useState, useEffect } from 'react';
import { Users, Utensils, ShoppingBag, AlertCircle, Check, Trash2, Shield, UserX, TrendingUp, Search, Filter, Edit, X } from 'lucide-react';
import { updateOrderStatus, updateFood, deleteFood, fetchUsers, fetchFoods, updateUser, deleteUser, fetchAllOrders } from '../services/api';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('users'); // 'users', 'cooks', 'foods', 'orders'
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingFood, setEditingFood] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [uRes, fRes, oRes] = await Promise.all([
        fetchUsers(), 
        fetchFoods({ showAll: true }),
        fetchAllOrders()
      ]);
      setUsers(uRes.data);
      setFoods(fRes.data);
      setOrders(oRes.data);
    } catch (error) {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCook = async (id, verify) => {
    try {
      await updateUser(id, { isVerified: verify });
      toast.success(verify ? 'Cook Verified' : 'Verification Revoked');
      loadData();
    } catch (error) {
      console.error('Verification Error:', error);
      const errorMsg = error.response?.data?.message || 'Operation failed';
      toast.error(errorMsg);
    }
  };

  const handleDelete = async (id, type) => {
    if (!window.confirm('Are you sure?')) return;
    try {
      if (type === 'user') await deleteUser(id);
      if (type === 'food') await deleteFood(id);
      toast.success('Deleted successfully');
      loadData();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const handleUpdateFood = async (e) => {
    e.preventDefault();
    try {
      // Sanitize data to send only required fields
      const { _id, title, description, price, category, image, isAvailable } = editingFood;
      await updateFood(_id, { title, description, price, category, image, isAvailable });
      
      toast.success('Food updated successfully');
      setIsEditModalOpen(false);
      loadData();
    } catch (error) {
      console.error('Update Error:', error);
      const errorMsg = error.response?.data?.message || 'Update failed';
      toast.error(errorMsg);
    }
  };

  const handleUpdateOrderStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      toast.success('Order status updated');
      loadData();
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  const openEditModal = (food) => {
    setEditingFood({ ...food });
    setIsEditModalOpen(true);
  };

  const stats = [
    { 
      id: 'users',
      label: 'Total Users', 
      count: users.length, 
      icon: Users, 
      color: 'text-blue-500', 
      bg: 'bg-blue-50',
      description: 'Total registered accounts across all roles'
    },
    { 
      id: 'foods',
      label: 'Total Dishes', 
      count: foods.length, 
      icon: Utensils, 
      color: 'text-green-500', 
      bg: 'bg-green-50',
      description: 'Active menu items from all home cooks'
    },
    { 
      id: 'cooks',
      label: 'Cooks Pending', 
      count: users.filter(u => u.role === 'cook' && !u.kitchenInfo?.isVerified).length, 
      icon: AlertCircle, 
      color: 'text-orange-500', 
      bg: 'bg-orange-50',
      description: 'Partners waiting for kitchen verification'
    },
    { 
      id: 'orders',
      label: 'Active Orders', 
      count: orders.length, 
      icon: ShoppingBag, 
      color: 'text-purple-500', 
      bg: 'bg-purple-50',
      description: 'Live and historically placed orders'
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-slate-900">Admin Control Center</h1>
        <p className="text-slate-500 mt-2">Oversee operations, verify kitchens, and manage the HomeFood ecosystem.</p>
      </div>

      {/* Interactive Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <motion.button 
            key={stat.id}
            whileHover={{ y: -5, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(stat.id)}
            className={`text-left p-6 rounded-[32px] border-2 transition-all group ${
              activeTab === stat.id 
                ? 'border-primary-500 bg-white shadow-xl shadow-primary-100 ring-4 ring-primary-50' 
                : 'border-slate-100 bg-white hover:border-primary-200'
            }`}
          >
            <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
              <stat.icon className={`w-7 h-7 ${stat.color}`} />
            </div>
            <div>
              <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{stat.label}</p>
              <div className="flex items-baseline space-x-2">
                <h3 className="text-4xl font-black text-slate-900">{stat.count}</h3>
                <TrendingUp className={`w-4 h-4 ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
              </div>
              <p className="text-[10px] text-slate-400 mt-2 leading-tight">{stat.description}</p>
            </div>
          </motion.button>
        ))}
      </div>


      {/* Main Content Area */}
      <div className="bg-white rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden min-h-[500px]">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-[500px] text-slate-400">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border-4 border-primary-100 border-t-primary-500 rounded-full mb-4"
            />
            <p className="font-bold">Aggregating real-time data...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  {activeTab === 'users' || activeTab === 'cooks' ? (
                    <>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Profile / Identity</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Contact Details</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Platform Role</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Administrative Actions</th>
                    </>
                  ) : activeTab === 'foods' ? (
                    <>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Dish Information</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Category</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Price</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
                    </>
                  ) : (
                    <>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Order ID / Date</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Customer / Cook</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Amount</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <AnimatePresence mode="wait">
                  {(activeTab === 'users' ? users : 
                    activeTab === 'cooks' ? users.filter(u => u.role === 'cook') :
                    activeTab === 'foods' ? foods : orders
                  ).map((item, idx) => (
                    <motion.tr 
                      key={item._id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: Math.min(idx * 0.05, 0.5) }}
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      {activeTab === 'users' || activeTab === 'cooks' ? (
                        <>
                          <td className="px-8 py-5">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center font-black text-slate-500 shadow-inner">
                                {item.name[0]}
                              </div>
                              <div>
                                <p className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors">{item.name}</p>
                                {item.role === 'cook' && (
                                  <p className="text-xs text-slate-400 font-medium">{item.kitchenInfo?.kitchenName || 'Kitchen Unnamed'}</p>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-5 text-sm font-medium text-slate-600">{item.email}</td>
                          <td className="px-8 py-5">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                              item.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                              item.role === 'cook' ? 'bg-orange-100 text-orange-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {item.role}
                            </span>
                          </td>
                          <td className="px-8 py-5">
                            <div className="flex justify-end space-x-2">
                              {item.role === 'cook' && (
                                <button 
                                  onClick={() => handleVerifyCook(item._id, !item.kitchenInfo?.isVerified)}
                                  className={`p-2.5 rounded-xl transition-all ${
                                    item.kitchenInfo?.isVerified 
                                      ? 'bg-green-100 text-green-600 hover:bg-green-200' 
                                      : 'bg-slate-100 text-slate-400 hover:bg-orange-50 hover:text-orange-500'
                                  }`}
                                  title={item.kitchenInfo?.isVerified ? "Revoke Verification" : "Verify Kitchen"}
                                >
                                  <Shield className="w-5 h-5" />
                                </button>
                              )}
                              <button 
                                onClick={() => handleDelete(item._id, 'user')}
                                className="p-2.5 bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all"
                                title="Delete Entity"
                              >
                                <UserX className="w-5 h-5" />
                              </button>
                            </div>
                          </td>
                        </>
                      ) : activeTab === 'foods' ? (
                        <>
                          <td className="px-8 py-5">
                            <div className="flex items-center space-x-4">
                              <img 
                                src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'} 
                                onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c'; }}
                                className="w-14 h-14 rounded-2xl object-cover shadow-sm" 
                                alt={item.title} 
                              />
                              <div>
                                <p className="font-bold text-slate-900">{item.title}</p>
                                <p className="text-xs text-slate-400 truncate max-w-xs">{item.description}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-5">
                            <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest">
                              {item.category}
                            </span>
                          </td>
                          <td className="px-8 py-5 font-black text-slate-900">₹{item.price}</td>
                          <td className="px-8 py-5 text-right">
                            <div className="flex justify-end space-x-2">
                              <button 
                                onClick={() => openEditModal(item)}
                                className="p-2.5 bg-slate-100 text-slate-400 hover:bg-primary-50 hover:text-primary-500 rounded-xl transition-all"
                                title="Edit Dish"
                              >
                                <Edit className="w-5 h-5" />
                              </button>
                              <button 
                                onClick={() => handleDelete(item._id, 'food')}
                                className="p-2.5 bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all"
                                title="Delete Dish"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="px-8 py-5">
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">#{item._id.slice(-6)}</p>
                            <p className="text-sm font-bold text-slate-700">{new Date(item.createdAt).toLocaleDateString()}</p>
                          </td>
                          <td className="px-8 py-5">
                            <div className="text-sm">
                              <p className="font-bold text-slate-900">From: {item.userId?.name || 'User'}</p>
                              <p className="text-slate-400">To: {item.cookId?.name || 'Cook'}</p>
                            </div>
                          </td>
                          <td className="px-8 py-5 font-black text-primary-600">₹{item.totalAmount}</td>
                          <td className="px-8 py-5">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                              item.status === 'delivered' ? 'bg-green-100 text-green-700' :
                              item.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                              'bg-orange-100 text-orange-700'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <select 
                              className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[10px] font-bold text-slate-600 focus:outline-none focus:ring-2 focus:ring-primary-500/20 cursor-pointer hover:border-primary-300 transition-all"
                              value={item.status}
                              onChange={(e) => handleUpdateOrderStatus(item._id, e.target.value)}
                            >
                              <option value="pending">Pending</option>
                              <option value="accepted">Accepted</option>
                              <option value="in-progress">In-Progress</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                        </>
                      )}
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
            {!loading && (activeTab === 'users' ? users : 
              activeTab === 'cooks' ? users.filter(u => u.role === 'cook') :
              activeTab === 'foods' ? foods : orders
            ).length === 0 && (
              <div className="py-24 text-center">
                <Search className="w-16 h-16 text-slate-100 mx-auto mb-6" />
                <p className="text-slate-400 font-bold">No records found for this category</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Food Modal */}
      <AnimatePresence>
        {isEditModalOpen && editingFood && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[40px] p-10 max-w-lg w-full shadow-2xl relative overflow-y-auto max-h-[90vh]"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-500 to-secondary-500" />
              
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Edit Dish Details</h3>
                  <p className="text-slate-400 text-sm font-medium">Update menu item information</p>
                </div>
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleUpdateFood} className="space-y-6 pb-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Dish Title</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl px-5 py-3 font-bold text-slate-700 transition-all outline-none" 
                    value={editingFood.title}
                    onChange={e => setEditingFood({...editingFood, title: e.target.value})}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Image URL</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl px-5 py-3 font-bold text-slate-700 transition-all outline-none" 
                    value={editingFood.image}
                    onChange={e => setEditingFood({...editingFood, image: e.target.value})}
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                  <textarea 
                    required 
                    className="w-full bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl px-5 py-3 font-bold text-slate-700 transition-all outline-none min-h-[100px]" 
                    value={editingFood.description}
                    onChange={e => setEditingFood({...editingFood, description: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Price (₹)</label>
                    <input 
                      type="number" 
                      required 
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl px-5 py-3 font-bold text-slate-700 transition-all outline-none" 
                      value={editingFood.price}
                      onChange={e => setEditingFood({...editingFood, price: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                    <select 
                      className="w-full bg-slate-50 border-2 border-transparent focus:border-primary-500 focus:bg-white rounded-2xl px-5 py-3 font-bold text-slate-700 transition-all outline-none appearance-none"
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

                <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl">
                  <input 
                    type="checkbox"
                    id="isAvailable"
                    className="w-5 h-5 rounded-lg text-primary-500 focus:ring-primary-500 border-slate-300"
                    checked={editingFood.isAvailable}
                    onChange={e => setEditingFood({...editingFood, isAvailable: e.target.checked})}
                  />
                  <label htmlFor="isAvailable" className="text-sm font-bold text-slate-700 cursor-pointer">Currently Available for Order</label>
                </div>

                <div className="flex space-x-4 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 py-4 bg-slate-100 text-slate-500 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-slate-200 transition-all"
                  >
                    Discard
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-black uppercase tracking-widest text-xs rounded-2xl shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-300 transition-all transform hover:-y-1"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
