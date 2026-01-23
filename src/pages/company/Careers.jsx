import React from 'react';
import { motion } from 'framer-motion';
import {
    Briefcase,
    MapPin,
    Clock,
    Search,
    Send,
    Star,
    Heart,
    Coffee,
    Monitor,
    Zap,
    Users,
    ArrowRight
} from 'lucide-react';

const JobCard = ({ title, location, type, department, onApply, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        whileHover={{ y: -5 }}
        className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50 rounded-bl-[4rem] -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>

        <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <span className="inline-block px-3 py-1 bg-brand-50 text-brand-600 text-xs font-bold rounded-full mb-3 border border-brand-100">
                        {department}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                        {title}
                    </h3>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-slate-500 text-sm mb-6">
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg">
                    <MapPin className="w-3.5 h-3.5" /> {location}
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg">
                    <Clock className="w-3.5 h-3.5" /> {type}
                </div>
            </div>

            <button
                onClick={onApply}
                className="w-full py-3 rounded-xl border-2 border-slate-100 text-slate-600 font-bold hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all flex items-center justify-center gap-2 group/btn"
            >
                View Details <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </button>
        </div>
    </motion.div>
);

const Careers = () => {
    const jobs = [
        { id: 1, title: 'Senior IT Recruiter', location: 'Gurgaon / Remote', type: 'Full-time', department: 'Recruitment' },
        { id: 2, title: 'Business Development Manager', location: 'Mumbai', type: 'Full-time', department: 'Sales' },
        { id: 3, title: 'HR Operations Executive', location: 'Bangalore', type: 'Full-time', department: 'Operations' },
        { id: 4, title: 'Talent Acquisition Specialist', location: 'Hyderabad', type: 'Full-time', department: 'Recruitment' },
        { id: 5, title: 'Key Account Manager', location: 'Pune', type: 'Full-time', department: 'Client Servicing' },
        { id: 6, title: 'Digital Marketing Lead', location: 'Gurgaon', type: 'Full-time', department: 'Marketing' },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="bg-brand-950 py-32 relative overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80"
                        alt="Indian Office Culture"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-900/80 to-brand-950/60 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1.5 px-4 rounded-full bg-brand-800/50 border border-brand-700 text-brand-200 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-md">
                            Join Our Journey
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
                            Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-white">Future of Work</span>
                        </h1>
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
                            At CLink HR, we don't just hire people; we empower them to shape the careers of thousands of others.
                        </p>

                        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                            <button onClick={() => document.getElementById('openings').scrollIntoView({ behavior: 'smooth' })} className="bg-brand-600 text-white px-8 py-4 rounded-full font-bold hover:bg-brand-500 transition-all shadow-lg hover:shadow-brand-500/30 flex items-center justify-center gap-2">
                                View Openings <Briefcase className="w-5 h-5" />
                            </button>
                            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white hover:text-brand-900 transition-all flex items-center justify-center gap-2">
                                Life at CLink <Users className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Why Join Us Grid */}
            <section className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-brand-600 font-bold uppercase tracking-widest text-sm">Employee Value Proposition</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Why Join CLink HR?</h2>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { title: "Growth & Learning", text: "Continuous training and mentorship programs.", icon: Star, color: "bg-yellow-50 text-yellow-600" },
                            { title: "Inclusive Culture", text: "A diverse workplace that values every voice.", icon: Heart, color: "bg-rose-50 text-rose-600" },
                            { title: "Smart Workspaces", text: "Modern tools and flexible working options.", icon: Monitor, color: "bg-blue-50 text-blue-600" },
                            { title: "Rewards & Fun", text: "Competitive pay, incentives, and team outings.", icon: Coffee, color: "bg-purple-50 text-purple-600" },
                        ].map((perk, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -8 }}
                                className="text-left p-8 bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-xl transition-all group"
                            >
                                <div className={`w-14 h-14 ${perk.color} rounded-2xl flex items-center justify-center mb-6 text-xl transition-transform group-hover:scale-110`}>
                                    <perk.icon className="w-7 h-7" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-3">{perk.title}</h3>
                                <p className="text-slate-600 leading-relaxed text-sm">{perk.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Life at CLink Image Grid */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
                        <div>
                            <span className="text-brand-600 font-bold uppercase tracking-widest text-sm">Our Culture</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-6">Life at CLink</h2>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                We work hard, celebrate wins, and support each other. From intense brainstorming sessions to fun Fridays, life at CLink is never dull.
                            </p>
                        </div>
                        <div className="flex gap-4 justify-end">
                            <div className="text-center px-6 py-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                                <span className="block text-3xl font-bold text-brand-600">4.8</span>
                                <span className="text-sm text-slate-500 font-medium">Glassdoor Rating</span>
                            </div>
                            <div className="text-center px-6 py-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                                <span className="block text-3xl font-bold text-brand-600">92%</span>
                                <span className="text-sm text-slate-500 font-medium">Retention Rate</span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[500px]">
                        <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden group">
                            <img src="https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Team" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-6 flex items-end">
                                <span className="text-white font-bold text-lg">Team Collaborations</span>
                            </div>
                        </div>
                        <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden group">
                            <img src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80" alt="Meeting" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="col-span-1 row-span-1 relative rounded-3xl overflow-hidden group">
                            <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Office" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="col-span-2 row-span-1 relative rounded-3xl overflow-hidden group">
                            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" alt="Brainstorming" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent p-6 flex items-end">
                                <span className="text-white font-bold text-lg">Brainstorming Sessions</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Job Listings with Search */}
            <section className="py-24 bg-white" id="openings">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-brand-900 rounded-[3rem] p-10 md:p-16 mb-16 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">Find Your Next Role</h2>
                            <p className="text-brand-100 mb-10 text-lg">Search through our latest openings and find the perfect fit.</p>

                            <div className="relative max-w-2xl mx-auto">
                                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-slate-400 w-6 h-6" />
                                <input
                                    type="text"
                                    placeholder="Search by role, skill, or location..."
                                    className="w-full pl-16 pr-6 py-5 rounded-full border-none bg-white text-slate-800 focus:outline-none focus:ring-4 focus:ring-brand-500/30 text-lg shadow-lg"
                                />
                                <button className="absolute right-2 top-2 bottom-2 bg-brand-600 text-white px-6 rounded-full font-bold hover:bg-brand-700 transition-all">
                                    Search
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {jobs.map((job, idx) => (
                            <JobCard
                                key={job.id}
                                {...job}
                                delay={idx * 0.1}
                                onApply={() => alert(`Applying for ${job.title}`)}
                            />
                        ))}
                    </div>

                    <div className="mt-20 text-center">
                        <p className="text-slate-500 mb-4 font-medium">Don't see a relevant opening?</p>
                        <button className="text-brand-600 font-extrabold text-lg border-b-2 border-brand-200 hover:border-brand-600 hover:text-brand-800 transition-all pb-1 inline-flex items-center gap-2">
                            Detail Application Form <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Careers;
