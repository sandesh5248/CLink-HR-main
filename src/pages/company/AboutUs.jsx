import React from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-400 via-brand-900 to-black"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        About CLink HR
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Empowering businesses with world-class recruitment and workforce solutions since our inception.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-4" id="vision">Our Vision & Mission</h2>
                        <p className="text-slate-600 mb-4">
                            To be the most trusted workforce partner for businesses globally, delivering excellence through innovation and integrity.
                        </p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-4" id="founder">Founder's Message</h2>
                        <p className="text-slate-600">
                            "We believe in building lasting relationships. Our success is measured by the growth of our partners and the satisfaction of our candidates."
                        </p>
                    </div>
                </div>

                <div className="mt-12 bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4" id="approach">Our Approach</h2>
                    <p className="text-slate-600">
                        We combine technology with human expertise to deliver 3X faster hiring and superior quality candidates.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
