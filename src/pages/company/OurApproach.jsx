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
    Layers,
    ArrowRight
} from 'lucide-react';

const StepCard = ({ number, title, description, icon: Icon, benefits, isLast }) => (
    <div className="relative">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-8 items-start relative z-10"
        >
            {/* Icon Column */}
            <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-brand-600 text-white flex items-center justify-center text-2xl font-bold shadow-lg shadow-brand-200 sticky top-24">
                    <Icon className="w-8 h-8" strokeWidth={1.5} />
                </div>
                {!isLast && (
                    <div className="hidden md:block w-px h-full bg-slate-200 my-4 min-h-[250px] border-l border-dashed border-slate-300"></div>
                )}
            </div>

            {/* Content Column */}
            <div className="flex-1 pb-16">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="text-5xl font-black text-slate-100">{number}</span>
                        <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
                    </div>

                    <p className="text-slate-600 text-lg leading-relaxed mb-6">
                        {description}
                    </p>

                    <div className="bg-slate-50 rounded-xl p-5">
                        <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-3">Key Benefits</h4>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {benefits.map((b, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-500"></div>
                                    {b}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    </div>
);

const OurApproach = () => {
    const steps = [
        {
            title: "Business-First Understanding",
            description: "We don't just recruit; we analyze. Every engagement starts with a deep dive into your business objectives, culture, hiring priorities, and operational bottlenecks.",
            benefits: ["Strategic Role Clarity", "Workforce Scalability Planning", "Compliance Roadmap", "Timeline Alignment"],
            icon: Search
        },
        {
            title: "Structured Solution Design",
            description: "We architect a bespoke solution. Whether it's a fast-track recruitment drive or a complex multi-location payroll takeover, we design the framework first.",
            benefits: ["Model Selection (Hiring/Payroll)", "SLA Definition", "Process Mapping", "Contingency Planning"],
            icon: Layout
        },
        {
            title: "Centralized Coordination",
            description: "Execution is distributed, but control is centralized. You get a single point of accountability regardless of how many locations we operate in.",
            benefits: ["Single POC", "Unified Reporting", "Standardized Quality", "Seamless Communication"],
            icon: UserCheck
        },
        {
            title: "Quality & Performance Control",
            description: "We govern the outcome. Through rigorous multi-level screening and regular audits, we ensure that speed never compromises quality.",
            benefits: ["Audited Delivery", "Compliance Checks", "Continuous Improvement", "Feedback Loops"],
            icon: BarChart3
        },
        {
            title: "Technology-Enabled Transparency",
            description: "You see what we do. Our tech-driven approach ensures you have real-time visibility into the progress of every mandate.",
            benefits: ["Real-time Dashboards", "Data-Driven Insights", "Collaborative Platforms", "Faster TAT"],
            icon: MonitorCheck
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-950 py-28 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                        alt="Team Planning"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/80 to-black/90 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <span className="text-brand-400 font-bold uppercase tracking-widest text-sm mb-4 block">Our Methodology</span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                            The <span className="text-brand-500">Science</span> Behind <br /> Our Execution
                        </h1>
                        <p className="text-xl text-slate-300 leading-relaxed font-light">
                            A structured, 5-step approach designed to deliver speed, control, and consistent quality for high-growth businesses.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Timeline Steps Section */}
            <section className="py-24 relative">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="md:pl-10">
                        {steps.map((step, index) => (
                            <StepCard
                                key={index}
                                number={`0${index + 1}`}
                                {...step}
                                isLast={index === steps.length - 1}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom Highlight */}
            <section className="pb-24 px-4">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="bg-brand-900 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden shadow-2xl"
                    >
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-6">Experience the CLink Advantage</h2>
                            <p className="text-brand-100 text-xl font-serif italic mb-8">
                                "Understand the business. Design the right solution. Execute with control. Deliver with accountability."
                            </p>
                            <button className="bg-white text-brand-900 px-8 py-4 rounded-full font-bold hover:bg-brand-50 transition-all shadow-lg flex items-center gap-2 mx-auto">
                                Start Your Project <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default OurApproach;
