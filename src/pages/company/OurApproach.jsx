import React from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Layout,
    UserCheck,
    BarChart3,
    MonitorCheck,
    Zap,
    ShieldCheck,
    Layers
} from 'lucide-react';

const ApproachStep = ({ number, title, description, benefits, icon: Icon, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay }}
        className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
    >
        {/* Step Number Background */}
        <div className="absolute top-0 right-0 p-8 opacity-5 font-black text-9xl text-slate-300 select-none group-hover:scale-110 transition-transform duration-500">
            {number}
        </div>

        <div className="relative z-10">
            <div className="w-16 h-16 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                <Icon className="w-8 h-8" strokeWidth={1.5} />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                {description}
            </p>

            {benefits && (
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                    <ul className="space-y-3">
                        {benefits.map((benefit, i) => (
                            <li key={i} className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span>
                                {benefit}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>

        {/* Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 w-0 h-1 bg-brand-500 group-hover:w-full transition-all duration-500"></div>
    </motion.div>
);

const OurApproach = () => {
    const steps = [
        {
            title: "Business-First Understanding",
            description: "Every engagement begins with understanding the client’s business objectives, workforce requirements, and operational challenges. We focus on role clarity, scalability, and specific compliance needs.",
            benefits: ["Role clarity & hiring priorities", "Workforce size & scalability needs", "Industry-specific compliance", "Timelines & delivery expectations"],
            icon: Search
        },
        {
            title: "Structured Solution Design",
            description: "Based on the requirement, we design the most suitable recruitment or workforce solution. Our solutions are flexible enough to scale, yet structured enough to maintain consistency.",
            benefits: ["Choosing the right hiring model", "Defining clear scope, SLAs & timelines", "Replacement & compliance frameworks"],
            icon: Layout
        },
        {
            title: "Centralized Coordination",
            description: "CLink HR manages every engagement through a central coordination framework. Execution happens seamlessly in the background, while governance and ownership remain centralized.",
            benefits: ["Single point of contact", "Clear communication & reporting", "Consistent delivery standards"],
            icon: UserCheck
        },
        {
            title: "Quality & Performance Control",
            description: "Quality is not left to chance. We monitor delivery through defined benchmarks and SLA-driven performance tracking to ensure predictable outcomes.",
            benefits: ["Regular delivery reviews", "Quality & compliance checks", "Continuous improvement mechanisms"],
            icon: BarChart3
        },
        {
            title: "Technology-Enabled Transparency",
            description: "We leverage technology to maintain visibility, coordination, and efficiency across all engagements. Technology acts as the backbone that keeps our approach scalable.",
            benefits: ["Real-time progress tracking", "Faster turnaround times", "Better collaboration & reporting"],
            icon: MonitorCheck
        }
    ];

    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-white via-brand-800 to-black"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-brand-800 border border-brand-700 text-brand-200 text-sm font-bold tracking-widest uppercase mb-6 shadow-lg">
                            Methodology
                        </span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                            Our Approach
                        </h1>
                        <p className="text-xl text-brand-100 max-w-3xl mx-auto font-light leading-relaxed">
                            How We Deliver Value. Helping organizations achieve faster hiring, better control, and consistent outcomes.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Steps Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {steps.map((step, index) => (
                            <ApproachStep
                                key={index}
                                number={index + 1}
                                {...step}
                                delay={index * 0.1}
                            />
                        ))}

                        {/* Summary / Conclusion Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="bg-brand-900 rounded-3xl p-8 border border-brand-800 shadow-xl relative overflow-hidden flex flex-col justify-center text-center group"
                        >
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>

                            <div className="relative z-10">
                                <div className="w-16 h-16 mx-auto bg-brand-800 rounded-2xl flex items-center justify-center text-brand-300 mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <ShieldCheck className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-6">Our Commitment</h3>
                                <ul className="space-y-4 text-brand-100 mb-8 max-w-xs mx-auto text-left">
                                    <li className="flex items-center gap-3">
                                        <Zap className="w-5 h-5 text-yellow-400" /> Speed without compromise
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <Layers className="w-5 h-5 text-blue-400" /> Scale without complexity
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <ShieldCheck className="w-5 h-5 text-green-400" /> Accountability without confusion
                                    </li>
                                </ul>
                                <p className="text-sm text-brand-300/60 font-medium tracking-wide uppercase">
                                    Strategic Growth Support
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Highlight Box */}
                    <div className="max-w-4xl mx-auto mt-20 text-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="bg-white border-2 border-brand-100 p-10 rounded-3xl relative shadow-lg"
                        >
                            <p className="text-2xl md:text-3xl font-serif italic text-slate-800 leading-relaxed">
                                "Understand the business. Design the right solution. Execute with control. Deliver with accountability."
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OurApproach;
