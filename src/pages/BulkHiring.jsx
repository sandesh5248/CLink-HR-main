import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BulkHiring = () => {
    const { hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const element = document.getElementById(hash.replace('#', ''));
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            window.scrollTo(0, 0);
        }
    }, [hash]);

    return (
        <div className="bg-slate-50 min-h-screen pt-20">
            {/* Hero Section */}
            <div className="bg-brand-600 py-16 text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl -mr-24 -mt-24"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl -ml-12 -mb-12"></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Bulk Hiring Solutions</h1>
                    <p className="text-xl text-brand-100 max-w-3xl mx-auto">
                        Transforming high-volume recruitment from a pressure point into a structured growth engine.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

                {/* Introduction */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 md:p-12 mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6">What is Bulk Hiring?</h2>
                    <p className="text-slate-600 text-lg leading-relaxed mb-6">
                        Bulk hiring refers to recruiting a large number of candidates within a short timeframe, often for similar roles or rapid business expansion.
                        This includes new project launches, seasonal workforce requirements, plant/branch/office expansions, ramp-ups for sales or support teams, and campus/mass recruitment drives.
                    </p>
                    <div className="bg-brand-50 border-l-4 border-brand-500 p-6 rounded-r-xl">
                        <p className="text-brand-800 font-medium italic">
                            "Clink HR transforms bulk hiring from a pressure point into a structured growth engine."
                        </p>
                    </div>
                </div>

                {/* Our Approach */}
                <div className="mb-16">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Bulk Hiring Approach</h2>
                        <p className="text-slate-600 text-lg">Built for Speed. Designed for Quality.</p>
                        <p className="text-slate-500 mt-2">We follow a process-driven, scalable hiring framework that ensures consistency across volumes:</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                step: "01",
                                title: "Requirement Mapping & Workforce Planning",
                                desc: "We understand role definitions, skill benchmarks, headcount goals, timelines, and cost frameworks."
                            },
                            {
                                step: "02",
                                title: "Talent Sourcing at Scale",
                                desc: "Access to large, diversified talent pools across PAN-India through database mining, job portals, campus hiring, and referral ecosystems."
                            },
                            {
                                step: "03",
                                title: "Screening & Shortlisting",
                                desc: "Structured screening based on skill alignment, experience benchmarks, and cultural & role fit."
                            },
                            {
                                step: "04",
                                title: "Interview Coordination & Support",
                                desc: "We manage interview scheduling, panel coordination, candidate communication, and drop-off control."
                            },
                            {
                                step: "05",
                                title: "Offer Management & Onboarding",
                                desc: "From offer rollouts to joining management — we ensure maximum joining ratios."
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1 relative overflow-hidden group">
                                <span className="absolute top-4 right-4 text-5xl font-bold text-brand-50 opacity-50 group-hover:text-brand-100 transition-colors">{item.step}</span>
                                <h3 className="text-xl font-bold text-slate-900 mb-4 relative z-10">{item.title}</h3>
                                <p className="text-slate-600 leading-relaxed relative z-10 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Roles We Handle */}
                <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-16 mb-16 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-full h-full opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-500 via-slate-900 to-slate-900"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-10 text-center">Roles We Handle in Bulk Hiring</h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                "Sales & Business Development",
                                "Customer Support & BPO Operations",
                                "Operations & Backend Teams",
                                "IT & Technical Support Roles",
                                "Blue-Collar & Grey-Collar Workforce",
                                "Entry-level to Mid-level Corporate Roles"
                            ].map((role, idx) => (
                                <div key={idx} className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors">
                                    <div className="w-10 h-10 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="font-medium">{role}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Why Choose Us & Industries */}
                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Why Businesses Choose Clink HR?</h2>
                        <p className="text-lg font-medium text-brand-600 mb-6">More Than Recruitment. We Deliver Hiring Confidence.</p>
                        <ul className="space-y-4">
                            {[
                                "High-Volume Hiring Expertise",
                                "Faster Turnaround Time (TAT)",
                                "Consistent Candidate Quality",
                                "Reduced Hiring Pressure on Internal HR Teams",
                                "PAN-India Talent Reach",
                                "Scalable & Cost-Effective Models"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <span className="mt-1 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</span>
                                    <span className="text-slate-700">{item}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 p-6 bg-brand-50 rounded-xl border-l-4 border-brand-500">
                            <p className="font-bold text-brand-800">We don’t just fill positions — we build ready-to-perform teams.</p>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-6">Industries We Support</h2>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                "IT & Software Services",
                                "BFSI & Fintech",
                                "Manufacturing & Engineering",
                                "Retail & E-commerce",
                                "Logistics & Operations",
                                "Healthcare & Education",
                                "Startups & High-Growth Enterprises"
                            ].map((industry, i) => (
                                <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow">
                                    <span className="text-slate-700 font-medium">{industry}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* When to Opt */}
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">When Should You Opt for Bulk Hiring?</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            "When your business is scaling rapidly",
                            "When timelines are tight",
                            "When internal HR bandwidth is limited"
                        ].map((reason, i) => (
                            <div key={i} className="bg-brand-50/50 p-6 rounded-2xl text-center border border-brand-100">
                                <p className="font-semibold text-slate-800">{reason}</p>
                            </div>
                        ))}
                        <div className="md:col-span-3 grid md:grid-cols-2 gap-6">
                            {[
                                "When hiring quality must remain consistent at scale",
                                "When you need predictable hiring outcomes"
                            ].map((reason, i) => (
                                <div key={i} className="bg-brand-50/50 p-6 rounded-2xl text-center border border-brand-100">
                                    <p className="font-semibold text-slate-800">{reason}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="bg-brand-700 text-white py-20 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Your Growth Deserves the Right Workforce</h2>
                    <p className="text-xl text-brand-100 mb-8">
                        Bulk hiring is not about speed alone — it’s about balance. Let’s build your workforce — smarter, faster, and stronger.
                    </p>
                    <button className="bg-white text-brand-700 px-10 py-4 rounded-xl font-bold hover:bg-brand-50 transition-all shadow-lg text-lg">
                        Partner with Clink HR
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BulkHiring;
