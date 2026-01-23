import React from 'react';
import { motion } from 'framer-motion';

const FAQsPartners = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-bold text-white mb-6"
                    >
                        FAQs for Partners (IPP)
                    </motion.h1>
                    <p className="text-xl text-brand-100">Common questions about our Independent Placement Partner program.</p>
                </div>
            </div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-bold text-lg text-slate-900 mb-2">What is the earning potential?</h3>
                        <p className="text-slate-600">IPP partners earn a significant percentage of the closure fee. Top partners earn upwards of ₹1 Lakh per month.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-bold text-lg text-slate-900 mb-2">Do I need prior experience?</h3>
                        <p className="text-slate-600">While experience helps, we provide training and support to help you succeed.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQsPartners;
