import React from 'react';
import { motion } from 'framer-motion';
import {
    MapPin,
    Globe,
    Share2,
    Building,
    Users,
    CheckCircle
} from 'lucide-react';

const RegionCard = ({ title, desc, img, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.6 }}
        className="group relative overflow-hidden rounded-3xl h-80 shadow-lg cursor-pointer"
    >
        <img
            src={img}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-8 text-white">
            <h3 className="text-2xl font-bold mb-2">{title}</h3>
            <p className="text-slate-300 text-sm font-medium">{desc}</p>
        </div>
    </motion.div>
);

const PanIndiaPresence = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-950 py-32 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1532375810709-75b1da00537c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2076&q=80"
                        alt="India Gate - Pan India"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-950/90 via-slate-900/80 to-brand-950/90 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-black/20"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                            Nationwide Network
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
                            Pan-India <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-green-400">Reach</span>
                        </h1>
                        <p className="text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
                            One partner. Multiple locations. Consistent workforce solutions across every major business hub in India.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Regions Grid */}
            <section className="py-24 bg-white relative -mt-10 rounded-t-[3rem] z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">Covering Every Hub</h2>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <RegionCard
                            title="Metro Cities"
                            desc="Delhi NCR, Mumbai, Bangalore, Hyderabad, Chennai, Kolkata"
                            img="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1527&q=80"
                            delay={0}
                        />
                        <RegionCard
                            title="Tier-2 Growth Hubs"
                            desc="Pune, Ahmedabad, Jaipur, Indore, Chandigarh"
                            img="https://images.unsplash.com/photo-1599661046289-e31897846e41?ixlib=rb-4.0.3&auto=format&fit=crop&w=1527&q=80"
                            delay={0.1}
                        />
                        <RegionCard
                            title="Industrial Belts"
                            desc="Manufacturing clusters in Gujarat, Maharashtra, TN"
                            img="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                            delay={0.2}
                        />
                        <RegionCard
                            title="Emerging Tech Parks"
                            desc="Noida, Kochi, Trivandrum, Bhubaneswar"
                            img="https://images.unsplash.com/photo-1532009877282-3340270e0529?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                            delay={0.3}
                        />
                    </div>
                </div>
            </section>

            {/* Features / Why Us */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                                Designed for <br /><span className="text-brand-600">Distributed Operations</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Managing workforce requirements across locations can be complex. CLink HR simplifies this by offering a unified delivery framework that combines local execution with central governance.
                            </p>

                            <ul className="space-y-6">
                                {[
                                    { t: "Centralized Requirement Management", d: "One dashboard for all your hiring needs." },
                                    { t: "Hyper-Local Execution", d: "Recruiters who understand the regional talent pulse." },
                                    { t: "Uniform Compliance", d: "Consistent policies and statutory adherence nationwide." }
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4">
                                        <div className="mt-1 bg-white p-2 rounded-lg shadow-sm border border-slate-100 h-fit">
                                            <CheckCircle className="w-5 h-5 text-brand-500" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{item.t}</h4>
                                            <p className="text-slate-500 text-sm">{item.d}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-brand-600 rounded-[2rem] rotate-3 opacity-10 blur-2xl"></div>
                            <img
                                src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1742&q=80"
                                alt="Pan India Connectivity"
                                className="relative rounded-[2rem] shadow-2xl border-4 border-white"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PanIndiaPresence;
