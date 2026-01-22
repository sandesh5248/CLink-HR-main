// import React, { useEffect } from 'react';
// import { useLocation } from 'react-router-dom';

// const RECRUITMENT_CONTENT = [
//     {
//         id: 'recruitment-overview',
//         title: 'Recruitment Overview',
//         description: 'We provide customized hiring solutions aligned to role complexity, industry, and business stage.'
//     },
//     {
//         id: 'it-recruitment',
//         title: 'IT Recruitment',
//         description: 'Hiring for software development, product, cloud, data, and emerging tech roles with skill-based screening.'
//     },
//     {
//         id: 'non-it-recruitment',
//         title: 'Non-IT Recruitment',
//         description: 'Sales, marketing, finance, operations, HR, and support roles across industries.'
//     },
//     {
//         id: 'bulk-hiring',
//         title: 'Bulk Hiring',
//         description: 'High-volume hiring for retail, BPO, manufacturing, logistics, and seasonal workforce needs.'
//     },
//     {
//         id: 'contract-staffing',
//         title: 'Contract Staffing',
//         description: 'Flexible staffing solutions with payroll, compliance, and workforce management handled by CLink HR.'
//     },
//     {
//         id: 'executive-search',
//         title: 'Executive Search',
//         description: 'Confidential leadership hiring for CXO, VP, Director, and senior management positions.'
//     },
//     {
//         id: 'startup-hiring',
//         title: 'Startup Hiring Solutions',
//         description: 'Agile hiring support for early-stage and growth startups with budget-conscious execution.'
//     },
//     {
//         id: 'enterprise-hiring',
//         title: 'Enterprise Hiring Solutions',
//         description: 'Structured recruitment programs aligned with enterprise SLAs, compliance, and scale requirements.'
//     },
//     {
//         id: 'hiring-process',
//         title: 'Hiring Process',
//         description: 'Requirement intake, Partner allocation, Screening & shortlisting, Client interviews, Offer & onboarding'
//     },
//     {
//         id: 'replacement-policy',
//         title: 'Replacement Policy',
//         description: 'We offer defined replacement guarantees based on role category and engagement terms.'
//     }
// ];

// const Recruitment = () => {
//     const { hash } = useLocation();

//     useEffect(() => {
//         if (hash) {
//             const element = document.getElementById(hash.replace('#', ''));
//             if (element) {
//                 element.scrollIntoView({ behavior: 'smooth' });
//             }
//         } else {
//             window.scrollTo(0, 0);
//         }
//     }, [hash]);

//     return (
//         <div className="bg-white">
//             {/* Hero Header */}
//             <div className="bg-brand-600 py-20">
//                 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//                     <h1 className="text-4xl font-bold text-white mb-4">Recruitment Services</h1>
//                     <p className="text-brand-100 text-lg max-w-2xl mx-auto">
//                         Comprehensive hiring solutions designed to meet the diverse needs of modern businesses.
//                     </p>
//                 </div>
//             </div>

//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//                 <div className="grid gap-12">
//                     {RECRUITMENT_CONTENT.map((item) => (
//                         <div key={item.id} id={item.id} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 scroll-mt-24 hover:shadow-md transition-shadow">
//                             <h2 className="text-2xl font-bold text-slate-900 mb-4 border-b border-brand-200 pb-2 inline-block">
//                                 {item.title}
//                             </h2>
//                             <p className="text-slate-600 text-lg leading-relaxed">
//                                 {item.description}
//                             </p>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Recruitment;
