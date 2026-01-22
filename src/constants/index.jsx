export const NAVIGATION = [
  {
    label: 'Company',
    path: '/#company',
    children: [
      {
        label: 'About Us',
        path: '/#about',
        children: [
          { label: 'About CLink HR', path: '/#about-clink' },
          { label: 'Vision & Mission', path: '/#vision-mission' },
          { label: 'Founder’s Message', path: '/#founder-message' },
          { label: 'Our Approach', path: '/#our-approach' },
          { label: 'Pan-India Presence', path: '/#pan-india' }
        ]
      },
      { label: 'Careers at CLink HR', path: '/#careers-clink' },
      { label: 'Blog / Insights', path: '/#blog' },
      { label: 'FAQs – Clients', path: '/#faqs-clients' },
      { label: 'FAQs – Partners', path: '/#faqs-partners' },
      { label: 'Case Studies', path: '/#case-studies' }
    ]
  },
  {
    label: 'Services',
    path: '/#services',
    children: [
      {
        label: 'Recruitment Services',
        path: '/#recruitment-services',
        children: [
          { label: 'Permanent Hiring', path: '/#permanent-hiring' },
          { label: 'Contract Staffing', path: '/#contract-staffing' },
          { label: 'Bulk / Volume Hiring', path: '/bulk-hiring' },
          { label: 'Executive Search', path: '/#executive-search' }
        ]
      },
      {
        label: 'Payroll & HR Services',
        path: '/#payroll-hr-services',
        children: [
          { label: 'End-to-End Payroll', path: '/#end-to-end-payroll' },
          { label: 'Third-Party Payroll', path: '/#third-party-payroll' },
          { label: 'Statutory Compliance', path: '/#statutory-compliance' },
          { label: 'HR Operations Support', path: '/#hr-operations-support' }
        ]
      },
      {
        label: 'Other HR Services',
        path: '/#other-hr-services',
        children: [
          { label: 'HR Policy Setup', path: '/#hr-policy-setup' },
          { label: 'Background Verification', path: '/#background-verification' },
          { label: 'HR Audit Services', path: '/#hr-audit-services' }
        ]
      }
    ]
  },
  {
    label: 'Solutions',
    path: '/#solutions',
    children: [
      {
        label: 'Hiring Solutions',
        path: '/#hiring-solutions',
        children: [
          { label: 'IT Hiring Solutions', path: '/#it-hiring-solutions' },
          { label: 'Non-IT Hiring Solutions', path: '/#non-it-hiring-solutions' },
          { label: 'Startup Hiring Solutions', path: '/#startup-hiring-solutions' },
          { label: 'Enterprise Hiring Solutions', path: '/#enterprise-hiring-solutions' },
          { label: 'Fast Closure Hiring Model', path: '/#fast-closure-hiring' }
        ]
      },
      {
        label: 'Workforce Solutions',
        path: '/#workforce-solutions',
        children: [
          { label: 'Contract Workforce Management', path: '/#contract-workforce' },
          { label: 'Third-Party Payroll Solutions', path: '/#third-party-payroll-solutions' },
          { label: 'Multi-Location Workforce Solutions', path: '/#multi-location-workforce' }
        ]
      },
      {
        label: 'Business HR Solutions',
        path: '/#business-hr-solutions',
        children: [
          { label: 'Scalable HR Model', path: '/#scalable-hr-model' },
          { label: 'Compliance-Ready HR Solutions', path: '/#compliance-ready-hr' },
          { label: 'Cost-Optimized HR Solutions', path: '/#cost-optimized-hr' }
        ]
      }
    ]
  },
  {
    label: 'Industries',
    path: '/#industries',
    children: [
      { label: 'IT & Software', path: '/#it-software' },
      { label: 'Manufacturing', path: '/#manufacturing' },
      { label: 'Healthcare', path: '/#healthcare' },
      { label: 'Retail & E-Commerce', path: '/#retail-ecommerce' },
      { label: 'Logistics & Supply Chain', path: '/#logistics-supply-chain' },
      { label: 'BFSI', path: '/#bfsi' },
      { label: 'Education', path: '/#education' },
      { label: 'Startups', path: '/#startups' }
    ]
  },
  {
    label: 'How It Works',
    path: '/#how-it-works',
    children: [
      { label: 'Our Delivery Model', path: '/#delivery-model' },
      { label: 'IPP Partner Network', path: '/#ipp-partner-network' },
      { label: 'Quality & SLA Framework', path: '/#quality-sla-framework' },
      { label: 'Technology Platform (Zryoss)', path: '/#technology-platform' },
      { label: 'Requirement Distribution System', path: '/#requirement-distribution-system' }
    ]
  },
  {
    label: 'Partners',
    path: '/#partners',
    children: [
      { label: 'IPP Partner Program', path: '/#ipp-partner-program' },
      { label: 'Who Can Become an IPP', path: '/#who-can-become-ipp' },
      { label: 'Why Join as an IPP', path: '/#why-join-ipp' },
      { label: 'How IPP Model Works', path: '/#how-ipp-works' },
      { label: 'IPP Onboarding Process', path: '/#ipp-onboarding' },
      { label: 'IPP Earnings & Payout Model', path: '/#ipp-earnings' },
      { label: 'Become an IPP Partner', path: '/#become-ipp-partner' }
    ]
  },
  {
    label: 'Contact',
    path: '/#contact',
    children: [
      { label: 'Contact Us', path: '/#contact-us' },
      { label: 'Hire Talent', path: '/#hire-talent' },
      { label: 'Payroll Inquiry', path: '/#payroll-inquiry' },
      { label: 'Partner Inquiry', path: '/#partner-inquiry' },
      { label: 'Support', path: '/#support' }
    ]
  }
];

export const FOOTER_LINKS = {
  company: ['About CLink HR', 'Services', 'Industries', 'How It Works', 'Careers'],
  solutions: ['Recruitment Services', 'Payroll Services', 'Compliance Support', 'HR Advisory'],
  partners: ['Partner Program', 'IPP Model', 'Partner Onboarding'],
  resources: ['Blog', 'FAQs – Clients', 'FAQs – Partners'],
  legal: ['Privacy Policy', 'Terms & Conditions', 'Refund & Cancellation']
};
