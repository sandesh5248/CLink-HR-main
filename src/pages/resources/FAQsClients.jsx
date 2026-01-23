import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Minus,
    HelpCircle,
    Phone,
    FileText,
    MessageCircle,
    CheckCircle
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

const FAQsClients = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "What services does CLink HR offer?",
            answer: "CLink HR provides end-to-end recruitment, payroll, and HR support services, including permanent hiring, contract staffing, bulk hiring, third-party payroll, compliance support, and workforce coordination."
        },
        {
            question: "How is CLink HR different from a traditional recruitment agency?",
            answer: (
                <>
                    CLink HR follows a structured and scalable delivery approach. Instead of relying on a limited internal team, we use defined processes, technology, and a nationwide delivery framework to ensure faster turnaround times, wider reach, and consistent accountability.
                </>
            )
        },
        {
            question: "Who will be our point of contact?",
            answer: "You will have a single point of contact from CLink HR who manages your requirements, coordination, reporting, and overall delivery. This ensures clarity, ownership, and smooth communication at all stages."
        },
        {
            question: "How fast can positions be closed?",
            answer: "Hiring timelines depend on role complexity, volume, and market conditions. However, our delivery model allows parallel execution, which helps reduce time-to-hire significantly compared to conventional models."
        },
        {
            question: "Do you handle PAN-India or multi-location requirements?",
            answer: "Yes. CLink HR supports pan-India and multi-location hiring and payroll operations, making it easier for organizations with distributed teams or expansion plans."
        },
        {
            question: "What industries do you specialize in?",
            answer: (
                <div>
                    <p className="mb-2">We work across multiple industries, including:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>IT & Software</li>
                        <li>Manufacturing</li>
                        <li>Healthcare</li>
                        <li>Retail & E-Commerce</li>
                        <li>Logistics & Supply Chain</li>
                        <li>BFSI</li>
                        <li>Education</li>
                        <li>Startups and emerging businesses</li>
                    </ul>
                </div>
            )
        },
        {
            question: "How do you ensure quality and consistency in hiring?",
            answer: (
                <div>
                    <p className="mb-2">Quality is managed through:</p>
                    <ul className="list-disc pl-5 space-y-1 mb-2">
                        <li>Defined SLAs and delivery timelines</li>
                        <li>Structured screening and validation processes</li>
                        <li>Regular performance monitoring</li>
                        <li>Replacement and escalation mechanisms</li>
                    </ul>
                    <p>Our focus is on predictable and reliable outcomes, not just closures.</p>
                </div>
            )
        },
        {
            question: "Do you provide replacement guarantees?",
            answer: "Yes. Replacement terms are clearly defined at the start of the engagement, based on the role and service model. This ensures transparency and risk mitigation for clients."
        },
        {
            question: "Can CLink HR manage payroll and compliance?",
            answer: "Yes. We offer end-to-end payroll coordination, including salary processing, statutory compliance, and workforce documentation—under a centralized management framework."
        },
        {
            question: "How does pricing work?",
            answer: (
                <div>
                    <p className="mb-2">Pricing depends on:</p>
                    <ul className="list-disc pl-5 space-y-1 mb-2">
                        <li>Type of service (recruitment, payroll, or workforce support)</li>
                        <li>Role complexity or workforce size</li>
                        <li>Engagement model (one-time, ongoing, or volume-based)</li>
                    </ul>
                    <p>All commercials are discussed and finalized transparently before starting.</p>
                </div>
            )
        },
        {
            question: "Is data security and confidentiality maintained?",
            answer: "Absolutely. CLink HR follows strict data security, confidentiality, and compliance practices to protect client and candidate information."
        },
        {
            question: "How do we get started with CLink HR?",
            answer: (
                <ol className="list-decimal pl-5 space-y-2">
                    <li><span className="font-semibold">Share your requirement</span> or workforce need</li>
                    <li><span className="font-semibold">Discuss scope</span>, timelines, and commercials</li>
                    <li><span className="font-semibold">Onboard and begin execution</span> with centralized coordination</li>
                </ol>
            )
        }
    ];

    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-brand-900 to-black"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-brand-800 border border-brand-700 text-brand-200 text-sm font-bold tracking-widest uppercase mb-6 shadow-lg">
                            Client Support
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                            Frequency Asked Questions
                        </h1>
                        <p className="text-xl text-brand-100 max-w-3xl mx-auto leading-relaxed font-light">
                            Answers to common questions about CLink HR’s recruitment, payroll, and workforce solutions.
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
                            className="bg-brand-50 border border-brand-100 p-8 rounded-2xl relative"
                        >
                            <CheckCircle className="w-10 h-10 text-brand-500 absolute -top-5 left-1/2 transform -translate-x-1/2 bg-white rounded-full p-1" />
                            <p className="text-xl text-brand-800 font-medium italic">
                                "CLink HR simplifies hiring and workforce management by combining speed, scale, and accountability under one trusted framework."
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Still Have Questions? */}
            <section className="py-20 bg-white border-t border-slate-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Still Have Questions?</h2>
                    <p className="text-slate-600 mb-10 text-lg">
                        If your query is not covered here, our team will be happy to assist you.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link to="/contact" className="group flex items-center gap-3 bg-brand-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg hover:-translate-y-1">
                            <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                            Contact Support
                        </Link>
                        <Link to="/contact/hire-talent" className="group flex items-center gap-3 bg-white text-slate-800 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:border-brand-500 hover:text-brand-600 transition-all shadow-sm hover:shadow-md">
                            <FileText className="w-5 h-5 group-hover:text-brand-500 transition-colors" />
                            Submit Hiring Inquiry
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FAQsClients;
