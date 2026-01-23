import React from 'react';
import { motion } from 'framer-motion';

const Industries = () => {
    const industries = [
        { name: 'IT & Software', path: '/industries/it-software' },
        { name: 'Manufacturing', path: '/industries/manufacturing' },
        { name: 'Healthcare', path: '/industries/healthcare' },
        { name: 'Retail & E-Commerce', path: '/industries/retail-ecommerce' },
        { name: 'Logistics', path: '/industries/logistics' },
        { name: 'BFSI', path: '/industries/bfsi' },
        { name: 'Education', path: '/industries/education' },
        { name: 'Startups', path: '/industries/startups' },
    ];

    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Industries We Serve
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Expertise across diverse sectors, understanding the unique talent needs of each industry.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {industries.map((ind) => (
                        <a key={ind.name} href={ind.path} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all hover:border-brand-200">
                            <h3 className="font-bold text-lg text-slate-900">{ind.name}</h3>
                            <p className="text-sm text-slate-500 mt-2">Explore solutions →</p>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Industries;
