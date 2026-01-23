import React from 'react';
import { motion } from 'framer-motion';

const FounderMessage = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Founder's Message
                    </motion.h1>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl shadow-sm p-10 border border-slate-100 flex flex-col md:flex-row gap-12 items-start">
                    <div className="w-full md:w-1/3">
                        <div className="aspect-[3/4] bg-slate-200 rounded-xl overflow-hidden">
                            {/* Placeholder for Founder Image */}
                            <div className="w-full h-full flex items-center justify-center text-slate-400">Founder Image</div>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Building the Future of Work</h2>
                        <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
                            <p>
                                "At CLink HR, we believe that people are the true engine of any successful business. When we started, our goal was simple: to remove the friction between great talent and great companies."
                            </p>
                            <p>
                                "Over the years, we have evolved from a recruitment agency to a comprehensive workforce solutions partner. Our technology-driven approach, combined with a human-centric philosophy, allows us to serve our clients with unmatched speed and precision."
                            </p>
                            <p>
                                "We are committed to building lasting relationships based on trust, transparency, and mutual growth. Thank you for choosing CLink HR as your partner in success."
                            </p>
                        </div>
                        <div className="mt-8">
                            <p className="font-bold text-slate-900">John Doe</p>
                            <p className="text-brand-600">Founder & CEO, CLink HR</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FounderMessage;
