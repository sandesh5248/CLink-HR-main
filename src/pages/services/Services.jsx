import React from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    CreditCard,
    Briefcase,
    Settings,
    Shield,
    CheckCircle,
    ArrowRight,
    Globe,
    Layers,
    Clock,
    BarChart3
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ title, description, benefits, icon: Icon, link }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group relative overflow-hidden flex flex-col h-full"
    >
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-bl-[8rem] -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>

        <div className="relative z-10 flex-grow">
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
        </div>

        <div className="relative z-10 mt-auto">
            <Link to={link || "/contact"} className="inline-flex items-center gap-2 text-brand-600 font-bold hover:text-brand-800 transition-colors">
                Explore Services <ArrowRight className="w-4 h-4" />
            </Link>
        </div>
    </motion.div>
);

const Services = () => {
    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-950 py-32 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80"
                        alt="Comprehensive HR Services"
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
                            Services Overview
                        </span>
                        <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-8 leading-[1.1] tracking-tight">
                            Comprehensive HR <br />
                            <span className="text-accent-500">Built for Scale</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-200 leading-relaxed font-light mb-10 max-w-2xl">
                            CLink HR offers a complete range of recruitment, payroll, and workforce support services designed to help organizations <span className="text-white font-medium">hire faster and operate efficiently</span>.
                        </p>
                        <p className="text-lg text-slate-300 leading-relaxed font-light mb-8">
                            Our services are built around a simple principle: one accountable partner, structured execution, and predictable outcomes. Whether you are a startup building your first team or an enterprise managing a large, distributed workforce, CLink HR delivers solutions that adapt to your business needs.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/contact/hire-talent" className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold hover:bg-brand-500 transition-all shadow-lg flex items-center justify-center gap-2">
                                Hire Talent <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/contact" className="px-8 py-4 rounded-full font-bold border border-slate-400 text-white hover:bg-white hover:text-brand-900 transition-all">
                                Talk to Our Team
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Service Philosophy */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="lg:pr-12">
                            <span className="text-accent-600 font-bold uppercase tracking-widest text-sm mb-4 block">Our DNA</span>
                            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">Our Service <br /><span className="text-brand-600">Philosophy</span></h2>
                            <p className="text-xl text-slate-600 mb-8 leading-relaxed font-light">
                                We believe HR services should be <span className="text-accent-600 font-bold">simple to engage</span>, easy to scale, transparent to manage, and reliable to execute.
                            </p>
                            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-light">
                                That’s why our services are delivered through a <span className="text-brand-600 font-medium font-bold">centralized management framework</span>, supported by technology and a structured delivery ecosystem.
                            </p>
                            <div className="grid grid-cols-2 gap-6 mt-8">
                                {[
                                    { label: "Simple to Engage", icon: CheckCircle },
                                    { label: "Easy to Scale", icon: Layers },
                                    { label: "Transparent to Manage", icon: Shield },
                                    { label: "Reliable to Execute", icon: Settings }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100/50 hover:border-accent-200 transition-colors group">
                                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-accent-500 shadow-sm shrink-0 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                                            <item.icon className="w-6 h-6" />
                                        </div>
                                        <span className="font-bold text-slate-800 text-sm leading-tight">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-brand-200 rounded-[2rem] -rotate-3 opacity-30"></div>
                            <img
                                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                                alt="Service Philosophy"
                                className="relative rounded-[2rem] shadow-2xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Categories */}
            <section className="py-24 bg-slate-50" id="services">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-brand-600 font-bold uppercase tracking-widest text-sm">Key Offerings</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Our Core Service Categories</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <ServiceCard
                            title="Recruitment Services"
                            description="We help organizations hire the right talent at the right time through a structured and scalable hiring approach."
                            benefits={["Permanent Hiring", "Contract Staffing", "Bulk / Volume Hiring", "Executive & Leadership Search"]}
                            icon={Users}
                            link="/services/recruitment"
                        />
                        <ServiceCard
                            title="Payroll & HR Services"
                            description="CLink HR simplifies payroll and workforce administration so businesses can focus on growth."
                            benefits={["Third-Party Payroll Solutions", "Workforce Compliance Support", "HR Operations Coordination"]}
                            icon={CreditCard}
                            link="/services/payroll"
                        />
                        <ServiceCard
                            title="Business-Focused HR Solutions"
                            description="Beyond services, we offer solutions designed around business use cases."
                            benefits={["Startup Hiring", "Enterprise Management", "Multi-Location Support", "Integrated Support"]}
                            icon={Briefcase}
                            link="/solutions/hiring"
                        />
                    </div>
                </div>
            </section>

            {/* How Our Services Are Delivered */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900">How Our Services Are Delivered</h2>
                        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                            All CLink HR services follow a structured delivery model. Clients benefit from consistent service standards and a single point of accountability throughout the engagement.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { title: "Requirement Understanding", desc: "Clear scope, expectations, and timelines", icon: Settings },
                            { title: "Solution Design", desc: "Right service mix aligned to business needs", icon: Layers },
                            { title: "Execution & Coordination", desc: "Managed centrally with defined processes", icon: Clock },
                            { title: "Quality Control & Reporting", desc: "SLA-driven tracking and visibility", icon: BarChart3 }
                        ].map((item, i) => (
                            <div key={i} className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-md transition-shadow">
                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-brand-600">
                                    <item.icon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us & Who It's For */}
            <section className="py-24 bg-brand-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-bold mb-8">Why Choose CLink HR Services</h2>
                            <ul className="space-y-6">
                                {[
                                    "Faster delivery without operational overload",
                                    "Centralized coordination and governance",
                                    "Transparent processes and commercials",
                                    "Scalable model for changing business needs",
                                    "Pan-India service capability"
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4 items-center">
                                        <div className="w-8 h-8 rounded-full bg-brand-800 flex items-center justify-center border border-brand-700">
                                            <CheckCircle className="w-4 h-4 text-brand-400" />
                                        </div>
                                        <span className="font-medium text-lg">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-8 text-brand-100 font-light italic">
                                "We don’t just provide services—we build long-term workforce partnerships."
                            </p>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold mb-8">Who Our Services Are For</h2>
                            <div className="grid grid-cols-2 gap-4">
                                {["Startups and growing businesses", "Mid-sized organizations", "Large enterprises", "Companies with multi-city operations"].map((ind, i) => (
                                    <div key={i} className="p-4 bg-white/10 rounded-xl border border-white/10 hover:bg-white/20 transition-colors">
                                        <h4 className="font-bold text-sm">{ind}</h4>
                                    </div>
                                ))}
                            </div>
                            <p className="mt-8 text-brand-100 font-light leading-relaxed">
                                No matter the size or complexity, our services are designed to scale with you.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-24 bg-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="w-20 h-20 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-8 text-brand-600">
                        <Globe className="w-10 h-10" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">Get Started with CLink HR</h2>
                    <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                        "CLink HR delivers recruitment and workforce services that combine speed, scale, and accountability—so businesses can grow with confidence."
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact/hire-talent" className="bg-brand-600 text-white px-10 py-4 rounded-full font-bold hover:bg-brand-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                            Hire Talent
                        </Link>
                        <Link to="/contact" className="px-10 py-4 rounded-full font-bold border-2 border-slate-200 text-slate-700 hover:border-brand-600 hover:text-brand-600 transition-all">
                            Talk to Our Team
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
