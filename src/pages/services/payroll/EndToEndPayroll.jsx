import React from 'react';
import { motion } from 'framer-motion';
import {
    Activity,
    ShieldCheck,
    FileSpreadsheet,
    Calendar,
    CheckCircle,
    ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const EndToEndPayroll = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-950 py-32 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                        alt="End-to-End Payroll"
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
                        <span className="inline-block py-1 px-3 rounded-full bg-brand-800/50 border border-brand-700 text-brand-200 text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                            Total Management
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                            End-to-End <span className="text-brand-400">Payroll</span>
                        </h1>
                        <p className="text-xl text-slate-300 leading-relaxed font-light mb-8">
                            Complete Payroll Management from Onboarding to Exit. Eliminate complexity and ensure timely salary processing.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/contact/payroll-inquiry" className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold hover:bg-brand-500 transition-all shadow-lg flex items-center justify-center gap-2">
                                Discuss Solutions <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Approach Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Complete Payroll Lifecycle</h2>
                            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                End-to-end payroll covers everything: employee onboarding, monthly processing, statutory compliance, reporting, and final settlements. We take complete ownership.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mt-8">
                                {[
                                    { label: "Onboarding Setup", icon: Calendar },
                                    { label: "Monthly Processing", icon: Activity },
                                    { label: "Statutory Compliance", icon: ShieldCheck },
                                    { label: "Reports & Analytics", icon: FileSpreadsheet }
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
                            <div className="absolute inset-0 bg-brand-200 rounded-[2rem] -rotate-3 opacity-30"></div>
                            <img
                                src="https://images.unsplash.com/photo-1554224154-260312cb7a25?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                                alt="Payroll Analytics"
                                className="relative rounded-[2rem] shadow-2xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Scope Steps */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-brand-600 font-bold uppercase tracking-widest text-sm">Full Cycle</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Scope of Services</h2>
                    </div>

                    <div className="space-y-6 max-w-4xl mx-auto">
                        {[
                            { title: "Employee Onboarding", desc: "Data collection, verification, structure setup" },
                            { title: "Monthly Processing", desc: "Attendance input, calculation, payslip generation" },
                            { title: "Compliance Coordination", desc: "PF/ESIC deductions, audit readiness, documentation" },
                            { title: "Reporting & Records", desc: "Cost summaries, management reports, history maintenance" },
                            { title: "Exit Management", desc: "Full & final settlement, clearance support" }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-6 items-start">
                                <span className="text-3xl font-bold text-brand-200">0{i + 1}</span>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                                    <p className="text-slate-600">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-24 bg-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">Take Complete Control</h2>
                    <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                        "CLink HR delivers accuracy, compliance, and guaranteed peace of mind for your entire payroll function."
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact/payroll-inquiry" className="bg-brand-600 text-white px-10 py-4 rounded-full font-bold hover:bg-brand-700 transition-all shadow-xl">
                            Request End-to-End Proposal
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default EndToEndPayroll;
