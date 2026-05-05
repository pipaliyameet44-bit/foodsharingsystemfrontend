import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-4">Get in Touch</h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">Have questions about our platform? Whether you're a hungry user or an aspiring cook, we're here to help.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="bg-primary-50 p-8 rounded-3xl border border-primary-100">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Mail className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
            <p className="text-slate-500 mb-4">Our friendly team is here to help.</p>
            <p className="font-bold text-primary-600">support@homefood.com</p>
          </div>

          <div className="bg-secondary-50 p-8 rounded-3xl border border-secondary-100">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <Phone className="w-6 h-6 text-secondary-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Call Us</h3>
            <p className="text-slate-500 mb-4">Mon-Fri from 8am to 5pm.</p>
            <p className="font-bold text-secondary-600">+1 (555) 000-0000</p>
          </div>

          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
              <MapPin className="w-6 h-6 text-slate-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Office</h3>
            <p className="text-slate-500 mb-4">Come say hello at our HQ.</p>
            <p className="font-bold text-slate-800">123 Culinary Drive, Foodie Valley, NY</p>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <motion.form 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onSubmit={handleSubmit}
            className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-slate-200 border border-slate-100 space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Full Name</label>
                <input 
                  type="text" 
                  required 
                  className="input-field" 
                  placeholder="John Doe"
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Email Address</label>
                <input 
                  type="email" 
                  required 
                  className="input-field" 
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Subject</label>
              <input 
                type="text" 
                required 
                className="input-field" 
                placeholder="How can we help?"
                value={form.subject}
                onChange={e => setForm({...form, subject: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700">Message</label>
              <textarea 
                required 
                className="input-field min-h-[150px] pt-4" 
                placeholder="Write your message here..."
                value={form.message}
                onChange={e => setForm({...form, message: e.target.value})}
              />
            </div>
            <button type="submit" className="w-full btn-primary h-16 text-lg flex items-center justify-center space-x-3">
              <Send className="w-5 h-5" />
              <span>Send Message</span>
            </button>
          </motion.form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
