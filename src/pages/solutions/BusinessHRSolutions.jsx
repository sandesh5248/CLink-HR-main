import React from 'react';
import { motion } from 'framer-motion';

const BusinessHRSolutions = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Business HR Solutions
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Strategic HR solutions designed to optimize costs and ensure compliance.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Scalable HR Model</h3>
                        <p className="text-slate-600">Pay-as-you-grow HR services tailored for flexibility.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Cost-Optimized</h3>
                        <p className="text-slate-600">Reduce your operational overheads with our efficient processes.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BusinessHRSolutions;
