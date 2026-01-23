import React from 'react';
import { motion } from 'framer-motion';

const FAQsClients = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-bold text-white mb-6"
                    >
                        FAQs for Clients
                    </motion.h1>
                    <p className="text-xl text-brand-100">Frequently asked questions about hiring with CLink HR.</p>
                </div>
            </div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-bold text-lg text-slate-900 mb-2">How fast can you close a position?</h3>
                        <p className="text-slate-600">Our average turnaround time is 48-72 hours for initial shortlisting, depending on the role complexity.</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-bold text-lg text-slate-900 mb-2">Do you offer replacement guarantees?</h3>
                        <p className="text-slate-600">Yes, we provide a replacement guarantee period for all successfully placed candidates.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQsClients;
