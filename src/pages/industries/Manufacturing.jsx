import React from 'react';
import { motion } from 'framer-motion';

const Manufacturing = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-slate-800 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Manufacturing
                    </motion.h1>
                    <p className="text-xl text-slate-100 max-w-3xl">
                        Staffing solutions for plant operations, engineering, supply chain, and R&D.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                    <p className="text-slate-600">
                        We understand the specific requirements of the manufacturing sector, from skilled labor to top-tier plant managers.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Manufacturing;
