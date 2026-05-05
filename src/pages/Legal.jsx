import React from 'react';
import { Shield, FileText, Lock } from 'lucide-react';

const Legal = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 text-center">Terms & Privacy</h1>
        <div className="h-2 w-24 bg-primary-500 mx-auto rounded-full"></div>
      </div>

      <div className="space-y-16">
        {/* Privacy Policy */}
        <section>
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <Lock className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Privacy Policy</h2>
          </div>
          <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
            <p className="font-bold text-slate-900">Last updated: May 1, 2026</p>
            <p>Your privacy is important to us. It is HomeFood's policy to respect your privacy regarding any information we may collect from you across our website.</p>
            <h4 className="font-bold text-slate-900">1. Information we collect</h4>
            <p>We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent.</p>
            <h4 className="font-bold text-slate-900">2. Data Retention</h4>
            <p>We only retain collected information for as long as necessary to provide you with your requested service. What data we store, we'll protect within commercially acceptable means to prevent loss and theft.</p>
          </div>
        </section>

        {/* Terms of Service */}
        <section>
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-green-50 text-green-600 rounded-2xl">
              <FileText className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Terms of Service</h2>
          </div>
          <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
            <h4 className="font-bold text-slate-900">1. User Account</h4>
            <p>To access certain features of the service, you must register for an account. You are responsible for maintaining the confidentiality of your account password.</p>
            <h4 className="font-bold text-slate-900">2. Cook Responsibilities</h4>
            <p>Home cooks are responsible for the quality and safety of the food they provide. HomeFood acts as a platform to facilitate connections but is not responsible for the food production itself.</p>
            <h4 className="font-bold text-slate-900">3. Termination</h4>
            <p>We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever.</p>
          </div>
        </section>

        {/* Security */}
        <section>
          <div className="flex items-center space-x-4 mb-8">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl">
              <Shield className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800">Security Commitment</h2>
          </div>
          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <p className="text-slate-600">
              We use industry-standard encryption and security protocols to ensure that your data and transactions are safe. Our systems are regularly audited for security compliance.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Legal;
