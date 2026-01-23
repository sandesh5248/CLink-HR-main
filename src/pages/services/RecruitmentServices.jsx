import React from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    Search,
    UserCheck,
    Briefcase,
    Target,
    Layers,
    CheckCircle,
    ArrowRight,
    Globe,
    Shield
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

            <Link to="/contact/hire-talent" className="inline-flex items-center gap-2 text-brand-600 font-bold hover:text-brand-800 transition-colors">
                Enquire Now <ArrowRight className="w-4 h-4" />
            </Link>
        </div>
    </motion.div>
);

const RecruitmentServices = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-950 py-32 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                        alt="Recruitment Strategy"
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
                            Talent Solutions
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Build Strong, <br /><span className="text-brand-400">Long-Term Teams</span>
                        </h1>
                        <p className="text-xl text-slate-300 leading-relaxed font-light mb-8">
                            We manage the entire hiring lifecycle through a structured, centrally governed approach, ensuring faster closures and better candidate quality.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/contact/hire-talent" className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold hover:bg-brand-500 transition-all shadow-lg flex items-center justify-center gap-2">
                                Start Hiring <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Our Approach */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Permanent Hiring Approach</h2>
                            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                Permanent hiring is not just about filling positions—it’s about building teams that perform and stay. CLink HR focuses on role clarity, quality shortlisting, and controlled execution.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mt-8">
                                {[
                                    { label: "Requirement & Role Clarity", icon: Search },
                                    { label: "Structured Sourcing", icon: Users },
                                    { label: "Quality Shortlisting", icon: CheckCircle },
                                    { label: "Closure Confirmation", icon: UserCheck }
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
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80"
                                alt="Hiring Interview"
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
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">What We Cover</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ServiceCard
                            id="permanent"
                            title="Permanent Hiring"
                            description="End-to-end recruitment for full-time roles across all levels."
                            benefits={["Role clarity & understanding", "Multi-channel sourcing", "Structured screening", "Offer negotiation support"]}
                            icon={Briefcase}
                        />
                        <ServiceCard
                            id="contract"
                            title="Contract Staffing"
                            description="Flexible staffing for short-term projects and seasonal demands."
                            benefits={["Quick deployment", "Payroll management", "Compliance adherence", "Flexible tenure"]}
                            icon={Layers}
                        />
                        <ServiceCard
                            id="executive"
                            title="Executive Search"
                            description="Leadership hiring for critical senior roles requiring deep expertise."
                            benefits={["Confidential search", "Network-based sourcing", "Leadership assessment", "Strategic alignment"]}
                            icon={Target}
                        />
                    </div>
                </div>
            </section>

            {/* Roles We Hire For */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">Roles We Hire For</h2>
                        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                            From niche technical skills to leadership positions, our process adapts to high-demand requirements.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
                        {[
                            { name: "IT & Tech", icon: Globe },
                            { name: "Sales & BD", icon: Target },
                            { name: "Finance", icon: Briefcase },
                            { name: "Engineering", icon: Layers },
                            { name: "Operations", icon: Users },
                            { name: "Leadership", icon: UserCheck }
                        ].map((role, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all"
                            >
                                <role.icon className="w-8 h-8 mx-auto mb-3 text-brand-600" strokeWidth={1.5} />
                                <h4 className="font-bold text-slate-800 text-sm">{role.name}</h4>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industries & Why Choose Us */}
            <section className="py-24 bg-brand-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-bold mb-8">Why Choose CLink HR?</h2>
                            <ul className="space-y-6">
                                {[
                                    "Faster time-to-hire through parallel execution",
                                    "Reduced dependency on internal teams",
                                    "Structured screening & quality control",
                                    "Single accountable partner",
                                    "Replacement guarantee & assurance"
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
                            <h2 className="text-3xl font-bold mb-8">Hiring Across Industries</h2>
                            <div className="flex flex-wrap gap-3">
                                {["IT & Software", "Manufacturing", "Healthcare", "Retail & E-commerce", "Logistics", "BFSI", "Education", "Startups"].map((ind, i) => (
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
                        <Shield className="w-10 h-10" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">Start Your Permanent Hiring</h2>
                    <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                        "CLink HR helps organizations build strong, long-term teams through structured, accountable, and scalable permanent hiring solutions."
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact/hire-talent" className="bg-brand-600 text-white px-10 py-4 rounded-full font-bold hover:bg-brand-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                            Submit Requirement
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default RecruitmentServices;
