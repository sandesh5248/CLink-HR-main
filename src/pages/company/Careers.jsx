import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Briefcase,
    Users,
    TrendingUp,
    ShieldCheck,
    Globe,
    Clock,
    UserCheck,
    CheckCircle,
    ArrowRight,
    MapPin,
    Building2,
    Mail
} from 'lucide-react';

const Careers = () => {
    // Animation variants
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-400 via-brand-900 to-black"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-brand-800 border border-brand-700 text-brand-200 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-md shadow-lg">
                            Join Our Team
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-100">Future of HR Solutions</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="text-xl text-brand-100 max-w-3xl mx-auto leading-relaxed font-light"
                    >
                        At CLink HR, we don’t just manage hiring—we manage how hiring works at scale. Join us in building a modern HR ecosystem focused on coordination, governance, and client success.
                    </motion.p>
                </div>
            </section>

            {/* What It’s Like to Work at CLink HR */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What It’s Like to Work at CLink HR</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                            We don’t operate like a traditional recruitment firm. We focus on outcomes, transparency, and continuous improvement.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Clarity of Ownership", desc: "Clear roles and accountability for every team member.", icon: <UserCheck className="w-8 h-8" /> },
                            { title: "Process-Driven Execution", desc: "Structured workflows over ad-hoc tasks.", icon: <Clock className="w-8 h-8" /> },
                            { title: "Collaboration-First Mindset", desc: "Working closely with clients and partners to drive success.", icon: <Users className="w-8 h-8" /> },
                            { title: "Growth-Oriented Learning", desc: "Exposure to multiple industries and HR models.", icon: <TrendingUp className="w-8 h-8" /> }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-xl hover:bg-white transition-all duration-300 group"
                            >
                                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-600 mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Who We Hire & Roles */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">Our Team</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6">Who We Hire</h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                CLink HR primarily hires professionals for operations, coordination, client management, and support roles. We value professionals who take ownership, think systematically, and enjoy working in dynamic environments.
                            </p>

                            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                    <Briefcase className="w-6 h-6 text-brand-600" />
                                    Typical Roles at CLink HR
                                </h3>
                                <ul className="space-y-4">
                                    {[
                                        "Client Relationship & Account Management",
                                        "Recruitment Coordination & Delivery Management",
                                        "Partner Management & Onboarding",
                                        "Payroll & Compliance Coordination",
                                        "Operations & Process Support",
                                        "Technology & CRM Support",
                                        "Sales Support & Business Coordination"
                                    ].map((role, i) => (
                                        <li key={i} className="flex items-center gap-3 text-slate-700">
                                            <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                                            {role}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="bg-brand-900 rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl">
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold mb-6">Important Note</h3>
                                    <p className="text-brand-100 text-lg leading-relaxed mb-8">
                                        CLink HR does not hire in-house recruiters for direct hiring execution. Our internal teams focus on management, coordination, and delivery governance.
                                    </p>
                                    <div className="p-6 bg-white/10 rounded-xl border border-white/10 backdrop-blur-sm">
                                        <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                                            <ShieldCheck className="w-5 h-5 text-brand-300" />
                                            Governance Focused
                                        </h4>
                                        <p className="text-sm text-brand-200">
                                            We ensure quality and compliance across our entire partner network.
                                        </p>
                                    </div>
                                </div>
                                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-800/50 rounded-full blur-3xl -ml-16 -mb-16"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Join CLink HR & Growth */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Why Join */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            className="bg-slate-50 rounded-3xl p-10 border border-slate-100"
                        >
                            <h3 className="text-2xl font-bold text-slate-900 mb-8">Why Join CLink HR</h3>
                            <div className="space-y-6">
                                {[
                                    "Exposure to large-scale hiring and workforce operations",
                                    "Experience working with diverse industries and clients",
                                    "A role in building a scalable HR ecosystem",
                                    "Opportunities to grow with a rapidly evolving organization"
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="mt-1 w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center shrink-0">
                                            <CheckCircle className="w-4 h-4" />
                                        </div>
                                        <p className="text-slate-700 font-medium">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Growth & Learning */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            transition={{ delay: 0.2 }}
                            className="bg-brand-50 rounded-3xl p-10 border border-brand-100"
                        >
                            <h3 className="text-2xl font-bold text-slate-900 mb-8">Growth & Learning</h3>
                            <div className="space-y-6">
                                {[
                                    "Learn how enterprise hiring and payroll operations work",
                                    "Develop skills in stakeholder management and SLA governance",
                                    "Gain exposure to HR technology and structured delivery models"
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="mt-1 w-6 h-6 rounded-full bg-white text-brand-600 shadow-sm flex items-center justify-center shrink-0">
                                            <TrendingUp className="w-4 h-4" />
                                        </div>
                                        <p className="text-slate-700 font-medium">{item}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-8 text-brand-700 italic text-sm">
                                "As the organization scales, team members grow with it—professionally and personally."
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Work Environment */}
            <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h2 className="text-3xl font-bold mb-12">Our Work Environment</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { text: "Professional Communication", icon: <Mail className="w-8 h-8" /> },
                            { text: "Respect for Time & Commitments", icon: <Clock className="w-8 h-8" /> },
                            { text: "Data Security & Compliance", icon: <ShieldCheck className="w-8 h-8" /> },
                            { text: "Ethical & Transparent Practices", icon: <UserCheck className="w-8 h-8" /> }
                        ].map((val, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl flex flex-col items-center gap-4 hover:bg-white/10 transition-colors"
                            >
                                <div className="text-brand-400">{val.icon}</div>
                                <p className="font-medium text-slate-200">{val.text}</p>
                            </motion.div>
                        ))}
                    </div>
                    <p className="mt-12 text-slate-400 text-lg">Our environment is supportive, structured, and growth-focused.</p>
                </div>
            </section>

            {/* Apply Section */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div className="bg-gradient-to-br from-brand-600 to-brand-800 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-6">Apply to Work With Us</h2>
                            <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto">
                                If you are interested in building a career with CLink HR, we’d love to hear from you.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                                <a href="mailto:careers@clinkhr.com" className="flex items-center gap-3 bg-white text-brand-900 px-8 py-4 rounded-xl font-bold hover:bg-brand-50 transition-all shadow-lg text-lg">
                                    <Mail className="w-5 h-5" />
                                    Email Your Resume
                                </a>
                                <button className="flex items-center gap-3 bg-brand-700/50 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-brand-700 transition-all text-lg">
                                    <Briefcase className="w-5 h-5" />
                                    Careers Application Form
                                </button>
                            </div>

                            <div className="mt-10 pt-8 border-t border-white/10">
                                <p className="text-brand-200 font-medium italic">
                                    "careers@clinkhr.com"
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Careers;
