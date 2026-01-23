import React from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    Clock,
    Globe,
    ShieldCheck,
    Target,
    Layers,
    Cpu,
    Briefcase,
    Building2,
    Zap,
    HeartHandshake,
    CheckCircle
} from 'lucide-react';

const AboutUs = () => {
    // Animation variants
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            {/* Hero Section - Who We Are */}
            <div className="bg-brand-900 py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-400 via-brand-900 to-black"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                    >
                        About CLink HR
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <p className="text-xl text-brand-100 mb-8 leading-relaxed">
                            CLink HR is a modern recruitment and payroll solutions company built to help organizations hire faster, scale smarter, and manage workforce operations efficiently.
                        </p>
                        <p className="text-lg text-brand-200/80 leading-relaxed font-light">
                            We work with businesses across India to deliver end-to-end recruitment, payroll, and HR support, ensuring a single point of accountability while enabling faster execution through a structured delivery framework.
                        </p>
                        <div className="mt-8 pt-8 border-t border-brand-700/50">
                            <p className="text-white text-lg">
                                Our strength lies in combining process, technology, and a nationwide partner network to meet diverse hiring and workforce requirements—without the limitations of a traditional, single-team model.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* What Makes CLink HR Different */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">Differentiation</span>
                        <h2 className="text-3xl font-bold text-slate-900 mt-4">What Makes CLink HR Different</h2>
                        <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
                            Unlike conventional HR firms that rely on limited in-house teams, CLink HR operates with a scalable delivery model that allows us to respond quickly to changing client needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Faster Hiring Timelines", icon: <Clock className="w-8 h-8" />, desc: "Accelerated recruitment processes to meet urgent business needs." },
                            { title: "Wider Talent Reach", icon: <Users className="w-8 h-8" />, desc: "Access to a vast network of potential candidates across various domains." },
                            { title: "Pan-India Execution", icon: <Globe className="w-8 h-8" />, desc: "Seamless workforce deployment and management across the country." },
                            { title: "Consistent Governance", icon: <ShieldCheck className="w-8 h-8" />, desc: "Uniform quality standards and strict compliance adherence." }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={fadeInUp}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg hover:bg-white transition-all duration-300 group"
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

            {/* Our Approach */}
            <section className="py-20 bg-slate-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                        >
                            <span className="bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">Methodology</span>
                            <h2 className="text-3xl font-bold text-slate-900 mt-4 mb-6">Our Approach</h2>
                            <p className="text-lg text-slate-600 mb-8 font-medium">
                                At CLink HR, we believe that results matter more than rigid structures.
                            </p>

                            <div className="space-y-6">
                                {[
                                    { text: "Understanding business goals first", icon: <Target className="w-5 h-5" /> },
                                    { text: "Designing the right hiring or workforce strategy", icon: <Layers className="w-5 h-5" /> },
                                    { text: "Assigning the right execution resources", icon: <Users className="w-5 h-5" /> },
                                    { text: "Monitoring delivery through defined quality and SLA frameworks", icon: <ShieldCheck className="w-5 h-5" /> }
                                ].map((point, idx) => (
                                    <div key={idx} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
                                        <div className="mt-1 w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 shrink-0">
                                            {point.icon}
                                        </div>
                                        <p className="text-slate-700 font-medium">{point.text}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-8 text-slate-600 italic border-l-4 border-brand-500 pl-4 py-2 bg-brand-50 rounded-r-lg">
                                Every engagement is managed centrally, ensuring clarity, transparency, and measurable outcomes for our clients.
                            </p>
                        </motion.div>

                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/20 to-transparent rounded-3xl transform rotate-3"></div>
                            <div className="bg-slate-900 rounded-3xl p-10 relative text-white overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <Cpu size={200} />
                                </div>
                                <h3 className="text-2xl font-bold mb-8 relative z-10">Powered by Technology & Ecosystem</h3>
                                <p className="text-slate-300 mb-8 relative z-10 leading-relaxed">
                                    CLink HR leverages a structured technology backbone and an ecosystem-driven model to manage requirements, delivery tracking, and performance monitoring.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                                    {[
                                        "Better coordination",
                                        "Real-time visibility",
                                        "Faster closures",
                                        "Consistent service quality"
                                    ].map((feat, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-brand-400"></div>
                                            <span className="font-medium text-slate-100">{feat}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-10 pt-8 border-t border-white/10 relative z-10">
                                    <p className="text-brand-300 font-medium text-center">
                                        "Clients interact with one trusted brand, while execution happens seamlessly in the background."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We Work With */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">Clientele</span>
                    <h2 className="text-3xl font-bold text-slate-900 mt-4 mb-4">Who We Work With</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto mb-12">
                        From single-role hiring to large workforce deployments, CLink HR adapts to business needs at every stage of growth.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { name: "Startups & Growing Companies", icon: <Zap className="w-8 h-8" /> },
                            { name: "Mid-sized Enterprises", icon: <Building2 className="w-8 h-8" /> },
                            { name: "Large Corporates", icon: <Briefcase className="w-8 h-8" /> },
                            { name: "Multi-location Businesses", icon: <Globe className="w-8 h-8" /> }
                        ].map((client, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col items-center"
                            >
                                <div className="text-brand-600 mb-4 bg-white p-4 rounded-full shadow-sm">{client.icon}</div>
                                <h4 className="font-bold text-slate-800">{client.name}</h4>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Commitment */}
            <section className="py-20 bg-brand-900 text-white relative">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-brand-800/30 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <HeartHandshake className="w-16 h-16 text-brand-300 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold mb-12">Our Commitment</h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            "Delivering reliable and scalable HR solutions",
                            "Maintaining transparency and trust",
                            "Ensuring compliance and quality standards",
                            "Building long-term client partnerships"
                        ].map((commitment, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors"
                            >
                                <CheckCircle className="w-8 h-8 text-brand-400 mx-auto mb-4" />
                                <p className="text-brand-50 font-medium leading-relaxed">{commitment}</p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-16 max-w-3xl mx-auto">
                        <p className="text-xl text-brand-100/90 font-light border-t border-white/10 pt-8">
                            "Our focus is not just on closing positions, but on creating sustainable workforce solutions that support business success."
                        </p>
                    </div>
                </div>
            </section>

            {/* Closing Line */}
            <section className="py-16 bg-white border-top border-slate-100">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <div className="bg-brand-50 rounded-3xl p-10 border border-brand-100 shadow-sm">
                        <h3 className="text-2xl md:text-3xl font-bold text-brand-800 leading-tight">
                            CLink HR is built to simplify hiring and workforce management—so businesses can focus on growth while we take care of execution.
                        </h3>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
