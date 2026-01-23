import React from 'react';
import { motion } from 'framer-motion';

const HireTalent = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Hire Talent
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Tell us your requirements and we'll find the perfect match.
                    </p>
                </div>
            </div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Job Requirement Form</h2>
                    <p className="text-slate-600 mb-6">Please fill out the details of the position you are looking to close.</p>
                    {/* Form placeholder */}
                    <button className="bg-brand-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-700 transition-colors">
                        Start Hiring
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HireTalent;
