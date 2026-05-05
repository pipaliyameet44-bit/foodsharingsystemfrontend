import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "How does HomeFood ensure food safety?",
      a: "Every home cook on our platform must pass a basic hygiene verification process. We also encourage users to leave detailed reviews and ratings, which helps maintain our high standards of quality and safety."
    },
    {
      q: "Can I choose between delivery and pickup?",
      a: "Yes! Most of our cooks offer both options. You can specify your preference at checkout. If you choose delivery, a local courier will bring the food to your doorstep."
    },
    {
      q: "How do I become a cook on the platform?",
      a: "Simply register for an account and select 'Cook' as your role. You'll need to provide some basic information about your kitchen and wait for admin verification before you can list your first dish."
    },
    {
      q: "What if I have dietary restrictions?",
      a: "Our dishes are clearly categorized (Veg, Non-Veg, etc.), and cooks often list specific ingredients. You can also use our search filters to find meals that meet your needs, or message the cook directly."
    },
    {
      q: "How are payments handled?",
      a: "We use a secure payment gateway to handle all transactions. Payments are held until the order is successfully delivered or picked up, ensuring protection for both the user and the cook."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <div className="w-16 h-16 bg-primary-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <HelpCircle className="w-8 h-8 text-primary-600" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Frequently Asked Questions</h1>
        <p className="text-slate-500 text-lg">Everything you need to know about the HomeFood network.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
            >
              <span className="text-lg font-bold text-slate-800">{faq.q}</span>
              <div className={`p-2 rounded-xl transition-colors ${openIndex === i ? 'bg-primary-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </div>
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6"
                >
                  <p className="text-slate-500 leading-relaxed pt-2 border-t border-slate-50">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-slate-900 rounded-[40px] p-12 text-center text-white">
        <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
        <p className="text-slate-400 mb-8">If you cannot find an answer to your question in our FAQ, you can always contact us. We will answer you shortly!</p>
        <button className="btn-primary px-8 h-14">Contact Support</button>
      </div>
    </div>
  );
};

export default FAQ;
