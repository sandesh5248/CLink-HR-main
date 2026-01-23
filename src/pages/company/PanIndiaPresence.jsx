import React from 'react';
import { motion } from 'framer-motion';
import {
    MapPin,
    Globe,
    Share2,
    Building,
    Users,
    Briefcase,
    CheckCircle
} from 'lucide-react';

const FeatureCard = ({ title, description, benefits, icon: Icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
    >
        <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
            <Icon className="w-7 h-7" strokeWidth={1.5} />
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
            {description}
        </p>

        {benefits && (
            <div className="space-y-3 border-t border-slate-100 pt-6">
                {benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                        <CheckCircle className="w-4 h-4 text-brand-500 mt-0.5 shrink-0" />
                        {benefit}
                    </div>
                ))}
            </div>
        )}
    </motion.div>
);

const PanIndiaPresence = () => {
    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-500 via-brand-900 to-black"></div>
                {/* Decorative Map Pattern Background (Optional) */}
                <div className="absolute inset-0 opacity-5 bg-[url('https://upload.wikimedia.org/wikipedia/commons/b/bb/India_High_Court_Regions_Map.svg')] bg-center bg-no-repeat bg-contain"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-brand-800 border border-brand-700 text-brand-200 text-sm font-bold tracking-widest uppercase mb-6 shadow-lg">
                            Nationwide Reach
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                            Pan-India Presence
                        </h1>
                        <p className="text-xl text-brand-100 max-w-3xl mx-auto font-light leading-relaxed">
                            Consistent Delivery. One partner. Multiple locations.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Intro Content */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">Designed for Multi-Location Operations</h2>
                    <p className="text-lg text-slate-600 leading-relaxed mb-8">
                        CLink HR supports organizations across India with a delivery model designed for multi-location hiring, distributed workforces, and region-specific workforce requirements. Our pan-India presence enables businesses to scale hiring and payroll operations efficiently—whether they operate from a single location or across multiple cities and states.
                    </p>
                </div>
            </section>

            {/* Coverage Grid */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-brand-600 font-bold uppercase tracking-widest text-sm">Where We Operate</span>
                        <h2 className="text-3xl font-bold text-slate-900 mt-2">Coverage Across Key Regions</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Metro Cities & Tier-1", icon: Building },
                            { title: "Tier-2 & Tier-3 Markets", icon: MapPin },
                            { title: "Industrial Belts", icon: Share2 },
                            { title: "IT Corridors", icon: Globe }
                        ].map((region, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-8 rounded-2xl text-center shadow-sm border border-slate-100 hover:shadow-lg transition-all"
                            >
                                <div className="w-16 h-16 mx-auto bg-brand-50 rounded-full flex items-center justify-center text-brand-600 mb-4">
                                    <region.icon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <h3 className="font-bold text-slate-900 text-lg">{region.title}</h3>
                            </motion.div>
                        ))}
                    </div>
                    <p className="text-center text-slate-600 mt-8 max-w-2xl mx-auto">
                        This wide reach allows us to respond quickly to regional hiring demands while maintaining centralized coordination and control.
                    </p>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <FeatureCard
                            title="Multi-Location Hiring"
                            description="Managing workforce requirements across locations can be complex. We simplify this via centralized management."
                            benefits={["Centralized requirement management", "Location-specific execution support", "Consistent processes across regions", "Single point of accountability"]}
                            icon={Globe}
                            delay={0}
                        />
                        <FeatureCard
                            title="Local Understanding"
                            description="Our delivery framework combines local market understanding with centralized governance."
                            benefits={["Faster response to regional hiring needs", "Better alignment with local talent", "Consistent quality & compliance", "Transparent reporting"]}
                            icon={MapPin}
                            delay={0.1}
                        />
                        <FeatureCard
                            title="For Growing Businesses"
                            description="Ideal for startups, enterprises, and distributed teams expanding into new regions."
                            benefits={["Startups expanding new regions", "Enterprises with multi-city ops", "Remote / Distributed teams", "Contractual / Project workforce"]}
                            icon={Users}
                            delay={0.2}
                        />
                    </div>
                </div>
            </section>

            {/* Highlight Box */}
            <section className="py-20 bg-brand-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-white border text-center border-brand-200 p-12 rounded-3xl relative shadow-xl"
                    >
                        <Globe className="w-12 h-12 text-brand-600 mx-auto mb-6 opacity-20" />
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Promise</h3>
                        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
                            No matter where your workforce is located, CLink HR ensures reliable delivery, predictable timelines, and centralized ownership.
                        </p>
                        <div className="inline-block bg-brand-600 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg">
                            One partner. Multiple locations. Consistent solutions.
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default PanIndiaPresence;
