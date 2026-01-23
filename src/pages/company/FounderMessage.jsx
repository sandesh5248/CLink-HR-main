import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Briefcase, Target, Users, TrendingUp, CheckCircle } from 'lucide-react';

const FounderMessage = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Header / Intro */}
            <section className="bg-slate-900 py-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-80"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/90 to-slate-950/70 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-black/30"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-slate-800 border border-slate-700 text-brand-300 text-sm font-bold tracking-widest uppercase mb-6 shadow-2xl">
                            From the Desk of the Founder
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 font-display tracking-tight">
                            Building a <span className="text-brand-500">Culture of Trust</span>
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* Main Editorial Layout */}
            <section className="py-20 -mt-20 relative z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
                        <div className="grid lg:grid-cols-12 gap-0">

                            {/* Left Column: Image Area */}
                            <div className="lg:col-span-5 relative min-h-[500px] lg:min-h-full bg-slate-100">
                                <img
                                    src="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                                    alt="Founder Portrait (Placeholder)"
                                    className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                                />
                                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 via-black/50 to-transparent p-10 text-white">
                                    <div className="h-1 w-12 bg-brand-500 mb-4"></div>
                                    <h3 className="text-3xl font-bold mb-1">Founder Name</h3>
                                    <p className="text-slate-300 font-medium tracking-wide uppercase text-sm">Founder & CEO, CLink HR</p>
                                </div>
                            </div>

                            {/* Right Column: Text Content */}
                            <div className="lg:col-span-7 p-10 md:p-16 bg-white">
                                <div className="prose prose-lg text-slate-600 max-w-none">
                                    <div className="flex items-start gap-4 mb-8">
                                        <Quote className="w-12 h-12 text-brand-200 shrink-0 transform rotate-180" />
                                        <h2 className="text-3xl font-bold text-slate-900 m-0">
                                            Simplifying complexity is at the heart of what we do.
                                        </h2>
                                    </div>

                                    <p className="lead text-xl text-slate-800 font-medium mb-8">
                                        At CLink HR, our journey began with a simple observation—businesses need speed, reliability, and accountability in hiring, but traditional models often struggle to deliver all three simultaneously.
                                    </p>

                                    <p className="mb-8">
                                        As organizations grow, their workforce needs become more complex. CLink HR was created to remove these barriers by offering a simpler, scalable, and outcome-focused HR delivery model.
                                    </p>

                                    <div className="bg-slate-50 p-8 rounded-2xl border-l-4 border-brand-500 my-10">
                                        <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                            <Target className="w-5 h-5 text-brand-600" /> Why We Exist
                                        </h4>
                                        <ul className="space-y-3 m-0 pl-0 list-none">
                                            {[
                                                "One fixed internal team cannot serve every requirement efficiently.",
                                                "Speed and scale require flexibility, not rigidity.",
                                                "Businesses deserve a single accountable partner."
                                            ].map((item, i) => (
                                                <li key={i} className="flex items-start gap-3 text-slate-700">
                                                    <CheckCircle className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                        <Briefcase className="w-6 h-6 text-brand-600" />
                                        Our Philosophy
                                    </h3>
                                    <p className="mb-6">
                                        Execution should be fast, but accountability central. Growth should be scalable, not chaotic. Every solution we deliver is designed around these principles, ensuring clarity, transparency, and measurable outcomes.
                                    </p>

                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                                        <Users className="w-6 h-6 text-brand-600" />
                                        Long-Term Partnerships
                                    </h3>
                                    <p className="mb-6">
                                        We do not believe in transactional hiring. Whether it is hiring a single critical role or managing a large workforce across multiple locations, CLink HR is committed to delivering solutions that clients can rely on for the long haul.
                                    </p>

                                    <hr className="my-10 border-slate-100" />

                                    <p className="font-serif italic text-slate-800 text-lg">
                                        "Our goal is simple—to ensure that organizations can focus on growth, while we take care of their recruitment and workforce operations with confidence."
                                    </p>

                                    <div className="mt-8 flex items-center gap-4">
                                        <img src="/clink-logo.png" alt="Company Logo" className="h-8 w-auto opacity-50 grayscale" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FounderMessage;
