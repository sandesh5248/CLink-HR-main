import React from 'react';
import { motion } from 'framer-motion';

const HiringSolutions = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Hiring Solutions
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Specialized hiring models tailored for startups, enterprises, and specific domains.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-bold text-lg mb-2">IT Hiring</h3>
                        <p className="text-slate-600 text-sm">Specialized tech recruiters for niche stacks.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-bold text-lg mb-2">Startup Hiring</h3>
                        <p className="text-slate-600 text-sm">Agile hiring for fast-growing teams.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-bold text-lg mb-2">Enterprise Solutions</h3>
                        <p className="text-slate-600 text-sm">Scalable processes for large volume requirements.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HiringSolutions;
