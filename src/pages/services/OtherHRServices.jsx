import React from 'react';
import { motion } from 'framer-motion';

const OtherHRServices = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Other HR Services
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Comprehensive HR support including policy setup, audits, and background verification.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Our Offerings</h3>
                    <ul className="list-disc pl-5 space-y-2 text-slate-600">
                        <li>HR Policy Setup & Design</li>
                        <li>Employee Background Verification (BGV)</li>
                        <li>HR Audit & Process Optimization</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default OtherHRServices;
