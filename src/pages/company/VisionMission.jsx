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
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-brand-950 py-32 relative overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                        alt="Skyscrapers"
                        className="w-full h-full object-cover opacity-80 mix-blend-multiply"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-950/90 via-brand-900/80 to-brand-950/90 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-5 rounded-full bg-brand-800/50 border border-brand-700/50 text-brand-200 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-md shadow-lg">
                            Core Purpose
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight drop-shadow-lg">
                            Our Vision & Mission
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto font-light leading-relaxed">
                            Redefining how organizations experience <span className="text-brand-300 font-medium">recruitment and workforce management</span> in India.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Vision & Mission Split Section */}
            <section className="py-24 relative bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-stretch">

                        {/* Vision */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="bg-white rounded-[2rem] p-12 shadow-xl border border-slate-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-110 origin-top-right">
                                <Flag className="w-48 h-48 text-brand-900" />
                            </div>

                            <div className="w-20 h-20 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-8 relative z-10 shadow-sm group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                                <Flag className="w-10 h-10" strokeWidth={1.5} />
                            </div>

                            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Vision</h2>
                            <p className="text-slate-600 text-xl leading-relaxed mb-6 font-medium">
                                To become one of India’s most trusted and scalable HR solutions brands by enabling businesses to hire, manage, and grow their workforce efficiently.
                            </p>
                            <div className="h-1 w-20 bg-brand-500 rounded-full mb-6"></div>
                            <p className="text-slate-500 leading-relaxed relative z-10">
                                We envision a future where organizations no longer struggle with hiring delays, workforce complexity, or operational bottlenecks—and where HR delivery is seamless, transparent, and outcome-focused.
                            </p>
                        </motion.div>

                        {/* Mission */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-brand-900 rounded-[2rem] p-12 shadow-xl border border-brand-800 relative overflow-hidden group hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-500 transform group-hover:scale-110 origin-top-right">
                                <Target className="w-48 h-48 text-white" />
                            </div>

                            <div className="w-20 h-20 bg-brand-800 rounded-2xl flex items-center justify-center text-brand-400 mb-8 relative z-10 shadow-lg group-hover:bg-white group-hover:text-brand-900 transition-colors duration-300">
                                <Target className="w-10 h-10" strokeWidth={1.5} />
                            </div>

                            <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
                            <p className="text-brand-100 text-xl leading-relaxed mb-8 font-medium">
                                To simplify recruitment and workforce management for businesses by delivering reliable, flexible, and scalable HR solutions under a single accountable framework.
                            </p>

                            <ul className="space-y-4 relative z-10 w-full mt-auto">
                                {[
                                    "Combining strong processes with smart technology",
                                    "Enabling faster execution via nationwide network",
                                    "High standards of quality & compliance",
                                    "Acting as a long-term HR partner"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-4 text-brand-200 group-hover:translate-x-2 transition-transform duration-300">
                                        <div className="w-2 h-2 rounded-full bg-brand-400 shrink-0"></div>
                                        <span className="text-lg">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* What Drives Us */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <span className="text-brand-600 font-bold uppercase tracking-widest text-sm bg-brand-50 px-4 py-1.5 rounded-full">Our Values</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-6">What Drives Us</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Speed & Accountability", desc: "Faster delivery without compromising ownership.", icon: Zap, color: "bg-amber-500" },
                            { title: "Scale without Complexity", desc: "Growth-ready solutions for businesses of all sizes.", icon: Layers, color: "bg-blue-500" },
                            { title: "Consistent Quality", desc: "Defined frameworks, SLAs, and performance monitoring.", icon: Award, color: "bg-emerald-500" },
                            { title: "Client-First Mindset", desc: "Every solution aligned to real business needs.", icon: HeartHandshake, color: "bg-rose-500" },
                        ].map((val, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -8 }}
                                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
                            >
                                <div className={`absolute top-0 left-0 w-full h-1 ${val.color} group-hover:h-2 transition-all duration-300`}></div>
                                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-brand-600 transition-colors shadow-sm mb-6">
                                    <val.icon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-700 transition-colors">{val.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{val.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Long Term Focus */}
            <section className="py-24 bg-slate-900 relative overflow-hidden text-white">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                                Focused on the <br /><span className="text-brand-400">Future of Work</span>
                            </h2>
                            <p className="text-xl text-slate-400 mb-10 leading-relaxed font-light">
                                We are actively investing in building an HR platform that adapts to evolving workforce models, ensuring sustainable growth for our partners.
                            </p>

                            <ul className="space-y-6">
                                {[
                                    { text: "Adapting to evolving hiring models", icon: TrendingUp },
                                    { text: "Supporting multi-location growth", icon: Globe },
                                    { text: "Enabling compliant workforce expansion", icon: Layers },
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-5 items-center bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-brand-500 transition-colors">
                                        <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-brand-400 shadow-sm shrink-0">
                                            <item.icon className="w-6 h-6" strokeWidth={1.5} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white text-lg">{item.text}</h4>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-brand-600 rounded-[2rem] rotate-6 opacity-20 blur-xl"></div>
                            <div className="bg-gradient-to-br from-white to-brand-50 rounded-[2rem] p-12 shadow-2xl relative text-center text-slate-900">
                                <p className="text-2xl font-serif italic leading-relaxed mb-8">
                                    "Our mission is to deliver scalable, technology-enabled HR solutions with clarity, speed, and accountability."
                                </p>
                                <div className="inline-block px-8 py-3 bg-brand-900 text-white rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
                                    Our Promise
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default VisionMission;
