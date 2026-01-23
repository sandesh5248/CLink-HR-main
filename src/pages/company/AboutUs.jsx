import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, Award, TrendingUp, CheckCircle, Globe, Building2 } from 'lucide-react';

const AboutUs = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* --- Hero Section --- */}
            <section className="relative bg-brand-950 py-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2850&q=80"
                        alt="Indian Corporate Team"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/80 to-brand-950/60 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-brand-800/50 border border-brand-700 text-brand-300 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                            Who We Are
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-8 tracking-tight">
                            Pioneering <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-white">Workforce Excellence</span> <br className="hidden md:block" /> in India
                        </h1>
                        <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
                            We are CLink HR—a subsidiary of the CLink Group and a trusted partner for multinationals and leading Indian businesses nationwide.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* --- Story / Introduction Section --- */}
            <section className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="absolute -inset-4 bg-brand-100 rounded-[2rem] transform -rotate-3"></div>
                            <img
                                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                                alt="Strategy Meeting"
                                className="relative rounded-[1.8rem] shadow-2xl w-full object-cover h-[500px]"
                            />
                            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center border border-slate-100">
                                <span className="text-4xl font-extrabold text-brand-600">10+</span>
                                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Years of Excellence</span>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-display">
                                Simplifying Recruitment for <br /><span className="text-brand-600">Modern Businesses</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                At CLink HR, we align the diversified and intricate HR needs of our clients by providing reliable and strategic staffing solutions.
                            </p>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Headquartered in Gurgaon, India, we have emerged as the preferred recruitment partner by combining scale, structure, and accountability under one trusted framework.
                            </p>

                            <ul className="space-y-4 mb-10">
                                {[
                                    "End-to-End Recruitment Solutions",
                                    "Pan-India Delivery Network",
                                    "Technology-Driven Processes"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <div className="bg-brand-50 p-1 rounded-full text-brand-600">
                                            <CheckCircle className="w-5 h-5" />
                                        </div>
                                        <span className="font-semibold text-slate-700">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- Numbers / Stats Section --- */}
            <section className="py-20 bg-brand-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: "Clients Served", value: "500+", icon: Building2 },
                            { label: "Candidates Placed", value: "10k+", icon: Users },
                            { label: "Cities Covered", value: "25+", icon: Globe },
                            { label: "Success Rate", value: "98%", icon: Award },
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-sm"
                            >
                                <stat.icon className="w-8 h-8 mx-auto mb-4 text-brand-300" />
                                <div className="text-4xl font-extrabold mb-2">{stat.value}</div>
                                <div className="text-brand-100 text-sm uppercase tracking-wider font-semibold">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* --- Core Values --- */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-brand-600 font-bold uppercase tracking-widest text-sm">Our DNA</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3">What Sets Us Apart</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Reliability", desc: "We deliver on our promises with consistent quality and timelines.", icon: CheckCircle },
                            { title: "Scalability", desc: "From startups to enterprises, we scale our solutions to fit your needs.", icon: TrendingUp },
                            { title: "Integrity", desc: "Transparency and honest communication form the bedrock of our partnerships.", icon: Award },
                        ].map((val, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white p-10 rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl transition-all"
                            >
                                <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-8">
                                    <val.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{val.title}</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {val.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
