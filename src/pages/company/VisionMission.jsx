import React from 'react';
import { motion } from 'framer-motion';

const VisionMission = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Vision & Mission
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Guiding principles that drive our commitment to excellence.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                        <h2 className="text-2xl font-bold text-brand-600 mb-4">Our Vision</h2>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            To be the global leader in workforce solutions, recognized for our innovation, integrity, and impact on businesses and lives. We aim to redefine the recruitment landscape by seamlessly connecting talent with opportunity.
                        </p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                        <h2 className="text-2xl font-bold text-brand-600 mb-4">Our Mission</h2>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            To empower organizations with agile, high-quality recruitment and HR solutions while helping individuals realize their career potential. We strive to deliver speed, quality, and reliability in every engagement.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VisionMission;
