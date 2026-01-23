import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Minus,
    Briefcase,
    DollarSign,
    Users,
    CheckCircle,
    ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AccordionItem = ({ question, answer, isOpen, onClick }) => {
    return (
        <motion.div
            initial={false}
            className={`border border-slate-200 rounded-2xl overflow-hidden mb-4 transition-all duration-300 ${isOpen ? 'bg-white shadow-md border-brand-200' : 'bg-white hover:border-brand-200'}`}
        >
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
            >
                <span className={`text-lg font-bold ${isOpen ? 'text-brand-700' : 'text-slate-800'}`}>
                    {question}
                </span>
                <span className={`ml-4 p-2 rounded-full transition-colors ${isOpen ? 'bg-brand-100 text-brand-600' : 'bg-slate-100 text-slate-500'}`}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FAQsPartners = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "What is the IPP (Individual Partner Program)?",
            answer: "The IPP is a strategic partnership model enabled and managed by the Zryoss ecosystem. It empowers HR professionals, recruitment agencies, and consultants to use CLink HR's platform and delivery capability to service clients and earn revenue."
        },
        {
            question: "Who can become an IPP Partner?",
            answer: "We welcome HR consultants, recruitment agencies, retired HR professionals, and industry veterans who have client relationships or recruitment delivery capabilities."
        },
        {
            question: "What is the earning potential?",
            answer: "IPP partners earn a significant percentage of the closure fee. Earnings depend on the volume of successful closures and the engagement model chosen."
        },
        {
            question: "Do I need prior experience?",
            answer: "While experience in recruitment or HR is beneficial, CLink HR provides training, process support, and the Zryoss technology platform to help partners succeed."
        },
        {
            question: "How does the Zryoss Ecosystem help?",
            answer: "The Zryoss ecosystem provides the technology backbone, ensuring transparent tracking of REQUIREMENTS, SUBMISSIONS, and PAYOUTS. It simplifies governance and improves efficiency."
        },
        {
            question: "Is there a joining fee?",
            answer: "Please contact our partnership team for details regarding the current onboarding schemes and commercial terms."
        }
    ];

    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-slate-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-600 via-slate-900 to-black"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                            Partner Ecosystem
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                            FAQs – Partners (IPP)
                        </h1>
                        <p className="text-xl text-brand-200 max-w-2xl mx-auto font-medium mb-4">
                            (Enabled & Managed by the Zryoss Ecosystem)
                        </p>
                        <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
                            Frequently Asked Questions for IPP Partners. This section explains how the IPP (Individual Partner Program) works at CLink HR, enabled and managed through the Zryoss ecosystem.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* FAQs List */}
            <section className="py-20 bg-slate-50 relative">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 mb-12">
                        {faqs.map((faq, index) => (
                            <AccordionItem
                                key={index}
                                question={faq.question}
                                answer={faq.answer}
                                isOpen={openIndex === index}
                                onClick={() => setOpenIndex(index === openIndex ? null : index)}
                            />
                        ))}
                    </div>

                    {/* Highlight Statement */}
                    <div className="my-16 text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-white border border-brand-100 p-8 rounded-2xl relative shadow-lg"
                        >
                            <Users className="w-10 h-10 text-brand-600 absolute -top-5 left-1/2 transform -translate-x-1/2 bg-white rounded-full p-1 ring-4 ring-brand-50" />
                            <p className="text-xl text-slate-800 font-medium italic">
                                "Growth is better when shared. Join the CLink HR Partner Ecosystem today."
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-white border-t border-slate-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Ready to Partner With Us?</h2>
                    <p className="text-slate-600 mb-10 text-lg">
                        Take the next step in your professional journey with CLink HR.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link to="/partners" className="group flex items-center gap-3 bg-brand-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg hover:-translate-y-1">
                            <Briefcase className="w-5 h-5" />
                            Join as an IPP
                        </Link>
                        <Link to="/contact" className="group flex items-center gap-3 bg-white text-slate-800 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:border-brand-500 hover:text-brand-600 transition-all shadow-sm hover:shadow-md">
                            <DollarSign className="w-5 h-5 group-hover:text-brand-500 transition-colors" />
                            Partner Inquiry
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FAQsPartners;
