import React from 'react';
import { motion } from 'framer-motion';

const WorkforceSolutions = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Workforce Solutions
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Managing your workforce efficiently across locations and payrolls.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Capabilities</h2>
                    <p className="text-slate-600">
                        We handle contract workforce management, third-party payroll, and multi-location deployment with ease.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WorkforceSolutions;
