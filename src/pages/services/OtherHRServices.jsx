import React from 'react';
import { motion } from 'framer-motion';
import {
    FileCheck,
    BookOpen,
    ShieldCheck,
    Search,
    ClipboardList,
    AlertCircle,
    CheckCircle,
    ArrowRight,
    Lock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ title, description, benefits, icon: Icon, id }) => (
    <motion.div
        id={id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-bl-[8rem] -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>

        <div className="relative z-10">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-600 shadow-sm mb-6 border border-slate-50">
                <Icon className="w-7 h-7" strokeWidth={1.5} />
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">
                {description}
            </p>

            <ul className="space-y-3 mb-8">
                {benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700 text-sm font-medium">
                        <CheckCircle className="w-5 h-5 text-brand-500 shrink-0" />
                        {benefit}
                    </li>
                ))}
            </ul>

            <Link to="/contact/hr-advisory" className="inline-flex items-center gap-2 text-brand-600 font-bold hover:text-brand-800 transition-colors">
                Enquire Now <ArrowRight className="w-4 h-4" />
            </Link>
        </div>
    </motion.div>
);

const OtherHRServices = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-950 py-32 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                        alt="HR Audit and Policy"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/90 to-black/60 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-purple-900/50 border border-purple-500/30 text-purple-200 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                            Governance & Advisory
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Strengthen HR <br /><span className="text-brand-400">Compliance & Governance</span>
                        </h1>
                        <p className="text-xl text-slate-300 leading-relaxed font-light mb-8">
                            Identify risks, improve efficiency, and ensure regulatory alignment with our structured HR Audit and Advisory services.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/contact/hr-advisory" className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold hover:bg-brand-500 transition-all shadow-lg flex items-center justify-center gap-2">
                                Request HR Audit <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Why HR Audit Matters */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Why HR Audit is Important</h2>
                            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                An HR audit is not just a checklist; it's a strategic tool to strengthen internal controls, reduce legal risks, and build trust. CLink HR helps you evaluate and improve your people practices objectively.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mt-8">
                                {[
                                    { label: "Identify Compliance Gaps", icon: AlertCircle },
                                    { label: "Improve Process Efficiency", icon: ClipboardList },
                                    { label: "Reduce Legal Risks", icon: ShieldCheck },
                                    { label: "Strengthen Governance", icon: Lock }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center text-brand-600 shrink-0">
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <span className="font-bold text-slate-800 text-sm">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-brand-200 rounded-[2rem] rotate-3 opacity-30"></div>
                            <img
                                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80"
                                alt="Auditing Process"
                                className="relative rounded-[2rem] shadow-2xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Offerings */}
            <section className="py-24 bg-slate-50" id="services">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-brand-600 font-bold uppercase tracking-widest text-sm">Our Expertise</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">HR Advisory & Support Services</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <ServiceCard
                            id="audit"
                            title="HR Audit Services"
                            description="Comprehensive review of HR policies, processes, and compliance readiness."
                            benefits={["Policy & documentation review", "Statutory compliance check", "Process gap analysis", "Risk mitigation report"]}
                            icon={Search}
                        />
                        <ServiceCard
                            id="policy"
                            title="Policy Design"
                            description="Creating robust HR policies and handbooks tailored to your organization."
                            benefits={["Employee handbook creation", "Policy process alignment", "Legal compliance", "Fair practice guidelines"]}
                            icon={BookOpen}
                        />
                        <ServiceCard
                            id="background-verification"
                            title="Background Verification"
                            description="Thorough background checks to ensure workforce integrity and safety."
                            benefits={["Education & employment check", "Criminal record verification", "Address verification", "Detailed reporting"]}
                            icon={FileCheck}
                        />
                    </div>
                </div>
            </section>

            {/* Audit Process */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">Our HR Audit Approach</h2>
                        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                            A structured, confidential, and outcome-oriented process to ensure maximum value.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-5 gap-4 relative">
                        {[
                            { step: "01", title: "Scope Definition", desc: "Understanding business & workforce model" },
                            { step: "02", title: "Doc Review", desc: "Assessing policies & records" },
                            { step: "03", title: "Process Check", desc: "Evaluating workflows & efficiency" },
                            { step: "04", title: "Compliance", desc: "Statutory & regulatory alignment" },
                            { step: "05", title: "Reporting", desc: "Findings & recommendations" },
                        ].map((item, i) => (
                            <div key={i} className="relative z-10">
                                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 h-full hover:shadow-lg transition-all group">
                                    <span className="text-4xl font-bold text-brand-100 group-hover:text-brand-200 transition-colors mb-4 block">{item.step}</span>
                                    <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                                    <p className="text-sm text-slate-500">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-brand-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-bold mb-8">Why Choose CLink HR?</h2>
                            <ul className="space-y-6">
                                {[
                                    "Practical, business-aligned approach",
                                    "Confidential & structured execution",
                                    "Actionable insights & reporting",
                                    "Reduced compliance & operational risk",
                                    "Pan-India service availability"
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4 items-center">
                                        <div className="w-8 h-8 rounded-full bg-brand-800 flex items-center justify-center border border-brand-700">
                                            <CheckCircle className="w-4 h-4 text-brand-400" />
                                        </div>
                                        <span className="font-medium text-lg">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold mb-8">Industries We Support</h2>
                            <div className="flex flex-wrap gap-3">
                                {["IT & Software", "Manufacturing", "Healthcare", "Retail", "Logistics", "BFSI", "Education", "Startups"].map((ind, i) => (
                                    <span key={i} className="px-5 py-3 bg-white/10 rounded-xl text-sm font-bold border border-white/10 hover:bg-white/20 transition-colors cursor-default">
                                        {ind}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-24 bg-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-8 text-brand-600">
                        <ShieldCheck className="w-10 h-10" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">Strengthen Your HR Governance</h2>
                    <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                        "CLink HR delivers HR audit services that provide clarity, compliance readiness, and actionable insights for stronger people management."
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact/hr-advisory" className="bg-brand-600 text-white px-10 py-4 rounded-full font-bold hover:bg-brand-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                            Request an Audit
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default OtherHRServices;
