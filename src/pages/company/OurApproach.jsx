import React from 'react';
import { motion } from 'framer-motion';

const OurApproach = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Our Approach
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Precision, Speed, and Quality - The CLink HR Methodology.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 font-bold text-xl mb-6">1</div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Deep Analysis</h3>
                        <p className="text-slate-600">We start by understanding not just the JD, but the company culture, team dynamics, and long-term goals.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 font-bold text-xl mb-6">2</div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">AI-Powered Sourcing</h3>
                        <p className="text-slate-600">Leveraging our proprietary platform and AI tools to scan thousands of profiles and identify the best matches instantly.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                        <div className="w-12 h-12 bg-brand-100 rounded-lg flex items-center justify-center text-brand-600 font-bold text-xl mb-6">3</div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Rigorous Screening</h3>
                        <p className="text-slate-600">Our domain experts conduct multi-level interviews to ensure only widely qualified candidates reach you.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OurApproach;
