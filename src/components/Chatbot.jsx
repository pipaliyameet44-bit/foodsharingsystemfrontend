import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi there! 👋 I am the HomeFood assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simulate thinking delay
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: getBotResponse(userMessage.text) }]);
    }, 600);
  };

  const getBotResponse = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes('order') || lower.includes('buy')) {
      return "To order food, go to the 'Explore' section, find a dish you love, and click 'Add to Cart'. You can checkout from your cart!";
    } else if (lower.includes('cook') || lower.includes('sell') || lower.includes('chef')) {
      return "Want to share your culinary skills? Register for an account and select 'Cook' as your role to get access to the Kitchen Dashboard.";
    } else if (lower.includes('delivery') || lower.includes('track') || lower.includes('where')) {
      return "You can track your active orders in the 'My Orders' panel. Just click 'Track' next to any pending or in-progress order.";
    } else if (lower.includes('cancel') || lower.includes('refund')) {
      return "Pending orders can be cancelled from the 'My Orders' page. Just click the 'Cancel Order' button and provide a reason.";
    } else if (lower.includes('hello') || lower.includes('hi')) {
      return "Hello! How can I assist you with HomeFood today?";
    } else if (lower.includes('thank')) {
      return "You're very welcome! Let me know if you need anything else.";
    } else {
      return "I'm a simple assistant. I can help with ordering, tracking, or becoming a cook. Could you please rephrase your question?";
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-[60] p-4 bg-primary-500 text-white rounded-full shadow-xl hover:bg-primary-600 transition-transform transform hover:scale-110 ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageCircle className="w-7 h-7" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[60] w-[350px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col"
            style={{ height: '500px', maxHeight: '80vh' }}
          >
            {/* Header */}
            <div className="bg-primary-500 p-4 flex justify-between items-center text-white shadow-md z-10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">HomeFood Assistant</h3>
                  <div className="flex items-center space-x-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 border border-emerald-300"></span>
                    <p className="text-xs text-primary-100 font-medium">Online</p>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white hover:bg-white/20 p-2 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl p-3 text-sm shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-primary-500 text-white rounded-br-sm' 
                      : 'bg-white border border-slate-100 text-slate-700 rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex items-center space-x-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              />
              <button 
                type="submit"
                disabled={!input.trim()}
                className="p-2.5 bg-primary-500 text-white rounded-xl hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
