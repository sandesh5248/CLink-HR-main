import React from 'react';
import { motion } from 'framer-motion';

const ITSoftware = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-blue-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        IT & Software
                    </motion.h1>
                    <p className="text-xl text-blue-100 max-w-3xl">
                        From Full-Stack Developers to AI Specialists, we find the tech talent that drives innovation.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Tech Hiring Experts</h2>
                    <p className="text-slate-600">
                        We specialize in hiring for Java, React, Node.js, Python, DevOps, Data Science, and more.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ITSoftware;
