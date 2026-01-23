import React from 'react';
import { motion } from 'framer-motion';
import {
    Flag,
    Target,
    Zap,
    Layers,
    Award,
    HeartHandshake,
    TrendingUp,
    Globe
} from 'lucide-react';

const VisionMission = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-400 via-brand-900 to-black"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-brand-800 border border-brand-700 text-brand-200 text-sm font-bold tracking-widest uppercase mb-6 shadow-lg">
                            Core Purpose
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                            Vision & Mission
                        </h1>
                        <p className="text-xl text-brand-100 max-w-3xl mx-auto font-light leading-relaxed">
                            To redefine how organizations experience recruitment and workforce management in India.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Vision & Mission Cards */}
            <section className="py-20 relative">
                <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-50 border-b border-slate-200 -z-10"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-stretch">

                        {/* Vision */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-white rounded-3xl p-10 shadow-xl border-t-4 border-brand-500 relative overflow-hidden flex flex-col"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Flag className="w-32 h-32 text-brand-900" />
                            </div>

                            <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-8 relative z-10">
                                <Flag className="w-8 h-8" strokeWidth={1.5} />
                            </div>

                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h2>
                            <p className="text-slate-600 text-lg leading-relaxed mb-6 font-medium">
                                To become one of India’s most trusted and scalable HR solutions brands by enabling businesses to hire, manage, and grow their workforce efficiently.
                            </p>
                            <p className="text-slate-500 leading-relaxed relative z-10">
                                We envision a future where organizations no longer struggle with hiring delays, workforce complexity, or operational bottlenecks—and where HR delivery is seamless, transparent, and outcome-focused.
                            </p>
                        </motion.div>

                        {/* Mission */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-slate-900 rounded-3xl p-10 shadow-xl border-t-4 border-brand-400 relative overflow-hidden flex flex-col items-start"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Target className="w-32 h-32 text-white" />
                            </div>

                            <div className="w-16 h-16 bg-brand-800 rounded-2xl flex items-center justify-center text-brand-400 mb-8 relative z-10">
                                <Target className="w-8 h-8" strokeWidth={1.5} />
                            </div>

                            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
                            <p className="text-brand-100 text-lg leading-relaxed mb-6 font-medium">
                                To simplify recruitment and workforce management for businesses by delivering reliable, flexible, and scalable HR solutions under a single accountable framework.
                            </p>

                            <ul className="space-y-3 relative z-10 w-full mt-auto">
                                {[
                                    "Combining strong processes with smart technology",
                                    "Enabling faster execution via nationwide network",
                                    "High standards of quality & compliance",
                                    "Acting as a long-term HR partner"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-brand-200">
                                        <div className="w-1.5 h-1.5 rounded-full bg-brand-400"></div>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* What Drives Us */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-brand-600 font-bold uppercase tracking-widest text-sm">Our Values</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">What Drives Us</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Speed with Accountability", desc: "Faster delivery without compromising ownership.", icon: Zap },
                            { title: "Scale without Complexity", desc: "Growth-ready solutions for businesses of all sizes.", icon: Layers },
                            { title: "Consistency in Quality", desc: "Defined frameworks, SLAs, and performance monitoring.", icon: Award },
                            { title: "Client-First Mindset", desc: "Every solution aligned to real business needs.", icon: HeartHandshake },
                        ].map((val, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-slate-400 group-hover:text-brand-600 group-hover:bg-brand-50 transition-colors shadow-sm mb-6">
                                    <val.icon className="w-7 h-7" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-3">{val.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Long Term Focus */}
            <section className="py-20 bg-brand-50 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                                Our Long-Term Focus
                            </h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                We are focused on building an HR platform that adapts to evolving workforce models and creates lasting value.
                            </p>

                            <ul className="space-y-6">
                                {[
                                    { text: "Adapts to evolving workforce models", icon: TrendingUp },
                                    { text: "Supports multi-location and multi-industry hiring", icon: Globe },
                                    { text: "Enables sustainable and compliant workforce growth", icon: Layers },
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4">
                                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-600 shadow-sm shrink-0">
                                            <item.icon className="w-6 h-6" strokeWidth={1.5} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800 text-lg mb-1">{item.text}</h4>
                                            <p className="text-slate-500 text-sm">Building for the future of work.</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-brand-600 rounded-[3rem] rotate-3 opacity-10"></div>
                            <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl relative border border-slate-100 text-center">
                                <p className="text-2xl font-serif italic text-slate-800 leading-relaxed mb-6">
                                    "Vision: To redefine how organizations experience recruitment and workforce management in India. <br /><br />
                                    Mission: To deliver scalable, technology-enabled HR solutions with clarity, speed, and accountability."
                                </p>
                                <div className="inline-block px-6 py-2 bg-brand-100 text-brand-800 rounded-full text-sm font-bold uppercase tracking-wider">
                                    Our Promise
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default VisionMission;
