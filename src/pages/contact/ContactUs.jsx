import React from 'react';
import { motion } from 'framer-motion';

const ContactUs = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        Contact Us
                    </motion.h1>
                    <p className="text-xl text-brand-100 max-w-3xl">
                        Get in touch with our team for any queries or support.
                    </p>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                <input type="text" className="w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 p-2 border" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input type="email" className="w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 p-2 border" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                                <textarea rows={4} className="w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 p-2 border"></textarea>
                            </div>
                            <button className="w-full bg-brand-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-brand-700 transition-colors">
                                Submit
                            </button>
                        </form>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
                        <div className="space-y-4 text-slate-600">
                            <p><strong>Clink HR Services</strong></p>
                            <p>Email: hello@clinkhr.com</p>
                            <p>Phone: +91 12345 67890</p>
                            <p>Address: Tech Park, Hyderabad, India.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
