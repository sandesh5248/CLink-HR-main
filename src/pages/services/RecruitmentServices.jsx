import React from 'react';
import { motion } from 'framer-motion';

const RecruitmentServices = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Recruitment Services
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        From executive search to volume hiring, we provide tailored recruitment solutions for every business need.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100" id="permanent">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Permanent Hiring</h3>
                        <p className="text-slate-600">Finding long-term talent that fits your culture and goals.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100" id="contract">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Contract Staffing</h3>
                        <p className="text-slate-600">Flexible staffing solutions for projects and peak seasons.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100" id="executive">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Executive Search</h3>
                        <p className="text-slate-600">Headhunting top-tier leadership talent for crucial roles.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecruitmentServices;
