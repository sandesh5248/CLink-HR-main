import React from 'react';
import { motion } from 'framer-motion';

const PanIndiaPresence = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Pan-India Presence
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Serving clients across major business hubs in India.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="bg-white rounded-2xl shadow-sm p-10 border border-slate-100">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <h3 className="font-bold text-lg text-slate-900">Delhi NCR</h3>
                            <p className="text-sm text-slate-500">Corporate HQ</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <h3 className="font-bold text-lg text-slate-900">Mumbai</h3>
                            <p className="text-sm text-slate-500">Regional Office</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <h3 className="font-bold text-lg text-slate-900">Bangalore</h3>
                            <p className="text-sm text-slate-500">Tech Hiring Hub</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <h3 className="font-bold text-lg text-slate-900">Hyderabad</h3>
                            <p className="text-sm text-slate-500">Operations Center</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <h3 className="font-bold text-lg text-slate-900">Pune</h3>
                            <p className="text-sm text-slate-500">Regional Office</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-lg">
                            <h3 className="font-bold text-lg text-slate-900">Chennai</h3>
                            <p className="text-sm text-slate-500">Regional Office</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PanIndiaPresence;
