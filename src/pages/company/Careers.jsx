import React from 'react';
import { motion } from 'framer-motion';

const Careers = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Careers at CLink HR
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Join a team of passionate professionals shaping the future of recruitment.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100 text-center py-20">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Open Positions</h2>
                    <p className="text-slate-600 mb-8">
                        We are always looking for great talent. Check back soon for new opportunities.
                    </p>
                    <button className="bg-brand-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-700 transition-colors">
                        View All Openings
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Careers;
