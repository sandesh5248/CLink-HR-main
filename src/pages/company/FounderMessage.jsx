import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Briefcase, Target, Users, TrendingUp } from 'lucide-react';

const FounderMessage = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-400 via-brand-900 to-black"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-brand-800 border border-brand-700 text-brand-200 text-sm font-bold tracking-widest uppercase mb-6 shadow-lg">
                            Leadership
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                            Founder's Message
                        </h1>
                        <p className="text-xl text-brand-100 max-w-3xl mx-auto font-light leading-relaxed">
                            A message from the founder on the vision, philosophy, and future of CLink HR.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Main Message Content */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="grid lg:grid-cols-12 gap-0">

                            {/* Left Column: Image / Profile Visual */}
                            <div className="lg:col-span-4 bg-slate-100 relative min-h-[400px] lg:min-h-full">
                                <img
                                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Founder CLink HR"
                                    className="absolute inset-0 w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                                />
                                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                                    <h3 className="text-2xl font-bold">Founder Name</h3>
                                    <p className="text-brand-300 font-medium">Founder & CEO, CLink HR</p>
                                </div>
                            </div>

                            {/* Right Column: Text Content */}
                            <div className="lg:col-span-8 p-8 md:p-12 lg:p-16">
                                <div className="prose prose-lg text-slate-600 max-w-none">
                                    <h2 className="text-3xl font-bold text-slate-900 mb-6">A Message from the Founder</h2>

                                    <p className="mb-6">
                                        At CLink HR, our journey began with a simple observation—businesses need <span className="font-semibold text-slate-800">speed, reliability, and accountability</span> in hiring and workforce management, but traditional HR models often struggle to deliver all three at the same time.
                                    </p>
                                    <p className="mb-8">
                                        As organizations grow, their workforce needs become more complex. Hiring delays, limited reach, compliance challenges, and fragmented accountability create barriers to growth. CLink HR was created to remove these barriers by offering a simpler, scalable, and outcome-focused HR delivery model.
                                    </p>

                                    <hr className="border-slate-100 my-10" />

                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                        <Target className="w-6 h-6 text-brand-600" />
                                        Why CLink HR Was Built
                                    </h3>
                                    <p className="mb-4">
                                        The idea behind CLink HR was not just to build another recruitment firm, but to create a structured HR solutions company that could adapt to modern business needs. We believed that:
                                    </p>
                                    <ul className="list-none space-y-3 mb-6 pl-0">
                                        {[
                                            "One fixed internal team cannot serve every hiring requirement efficiently",
                                            "Speed and scale require flexibility, not rigidity",
                                            "Businesses deserve a single accountable partner, not multiple disconnected vendors"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <div className="mt-1 w-2 h-2 rounded-full bg-brand-500 shrink-0"></div>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="mb-8 bg-slate-50 p-6 rounded-xl border-l-4 border-brand-500 italic text-slate-700">
                                        "CLink HR brings together process discipline, technology, and a strong delivery ecosystem to ensure clients receive consistent results—without operational complexity."
                                    </p>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                        <Briefcase className="w-6 h-6 text-brand-600" />
                                        Our Philosophy
                                    </h3>
                                    <p className="mb-4">At the heart of CLink HR is a clear philosophy:</p>
                                    <ul className="grid sm:grid-cols-2 gap-4 list-none pl-0 mb-8">
                                        {[
                                            "Execution should be fast, trusting accountability central",
                                            "Growth should be scalable, not chaotic",
                                            "HR solutions should support business goals"
                                        ].map((val, idx) => (
                                            <li key={idx} className="flex items-center gap-3 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                                                <CheckCircleIcon className="w-5 h-5 text-brand-500" />
                                                <span className="font-medium text-sm">{val}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                        <Users className="w-6 h-6 text-brand-600" />
                                        Building Long-Term Partnerships
                                    </h3>
                                    <p className="mb-6">
                                        We do not believe in transactional hiring. Our focus is on building long-term partnerships with our clients by understanding their business objectives, workforce challenges, and growth plans. Whether it is hiring a single critical role or managing a large workforce across multiple locations, CLink HR is committed to delivering solutions that clients can rely on.
                                    </p>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                        <TrendingUp className="w-6 h-6 text-brand-600" />
                                        Looking Ahead
                                    </h3>
                                    <p className="mb-6">
                                        As the world of work continues to evolve, CLink HR will continue to invest in stronger delivery frameworks, smarter technology enablement, and higher standards of quality and compliance.
                                    </p>
                                    <p className="font-semibold text-slate-900">
                                        Our goal is simple—to ensure that organizations can focus on growth, while we take care of their recruitment and workforce operations with confidence.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Founder Quote Highlight */}
                    <div className="max-w-4xl mx-auto mt-16 text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-brand-900 text-white rounded-3xl p-10 relative overflow-hidden shadow-2xl"
                        >
                            <Quote className="absolute top-6 left-6 w-16 h-16 text-brand-700 opacity-50" />
                            <p className="text-2xl md:text-3xl font-serif italic relative z-10 leading-relaxed">
                                "CLink HR was built to simplify hiring and workforce management—by combining accountability, scale, and execution under one trusted framework."
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

// Simple Icon Component for checks
const CheckCircleIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
);

export default FounderMessage;
