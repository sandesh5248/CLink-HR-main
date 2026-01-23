import React from 'react';
import { motion } from 'framer-motion';

const PayrollServices = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Payroll & HR Services
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Accurate, compliant, and efficient payroll management so you can focus on your core business.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100" id="end-to-end">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">End-to-End Payroll</h3>
                        <p className="text-slate-600">Complete payroll processing including taxation and slips.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100" id="compliance">
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Statutory Compliance</h3>
                        <p className="text-slate-600">Ensuring adherence to PF, ESIC, PT, and other labor laws.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PayrollServices;
