// Versi bahasa Inggris dari isi src/lib/site.ts. Bentuknya sama persis, jadi komponen
// cukup memilih lewat content(lang). Alamat (href) tetap ditulis dalam path Indonesia
// dan diterjemahkan ke /en/... oleh href() di src/lib/i18n.ts.
import type { Plan, Slide } from './site';

export const SITE_EN = {
  tagline: 'Website and business app development',
  description:
    'Professional website development: landing pages, company profiles, online stores, and business apps such as point of sale, HRIS, attendance, and CRM. From Rp 1.5 million, with a free domain and hosting.',
};

export const NAV_EN = [
  { href: '/portofolio', label: 'Portfolio' },
  { href: '/#harga', label: 'Pricing' },
  { href: '/#proses', label: 'Process' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/artikel', label: 'Articles' },
];

export const SLIDES_EN: Slide[] = [
  {
    id: 'landing',
    words: ['LANDING', 'PAGE'],
    title: ['Sell faster,', 'starting today.'],
    text: 'One page focused on turning visitors into buyers. Clean, quick to load, and connected straight to your WhatsApp.',
    bg: '#cfe86a',
    ink: '#13230f',
    accent: '#12301f',
    badge: 'Rp 1.5M',
    device: 'duo',
    screen: 'landing',
  },
  {
    id: 'company',
    words: ['COMPANY', 'PROFILE'],
    title: ['Look credible', 'to every client.'],
    text: 'A company website that explains who you are, what you do, and why clients should choose you.',
    bg: '#f3eadb',
    ink: '#1d1a14',
    accent: '#7cb518',
    badge: 'Rp 3.5M',
    device: 'laptop',
    screen: 'company',
  },
  {
    id: 'shop',
    words: ['ONLINE', 'STORE'],
    title: ['Your shop stays', 'open 24 hours.'],
    text: 'Catalogue, cart, shipping rates, and payment by QRIS or bank transfer. Orders arrive neatly and stock updates itself.',
    bg: '#ffd84d',
    ink: '#2a1f00',
    accent: '#12301f',
    badge: 'Rp 6.5M',
    device: 'laptop',
    screen: 'shop',
  },
  {
    id: 'kasir',
    words: ['POS', 'SYSTEM'],
    title: ['Clean receipts,', 'stock always right.'],
    text: 'A point of sale app with barcode scanning, receipt printing, daily reports, and role-based access. A real example: KASIRA.',
    bg: '#f26b3a',
    ink: '#fff7f0',
    accent: '#ffd000',
    badge: 'System',
    device: 'duo',
    screen: 'kasira',
  },
  {
    id: 'hris',
    words: ['HRIS &', 'PAYROLL'],
    title: ['A tidier team,', 'payroll without drama.'],
    text: 'Attendance with location and photo, leave, overtime, and payslips. Every employee record kept in one place.',
    bg: '#1f5a43',
    ink: '#f2f7ec',
    accent: '#c4e538',
    badge: 'System',
    device: 'phone',
    screen: 'hris',
  },
  {
    id: 'dashboard',
    words: ['DASH', 'BOARD'],
    title: ['Clear numbers,', 'faster decisions.'],
    text: 'Dashboards, CRM, and company management systems that bring sales, customers, and operations onto one screen.',
    bg: '#14231b',
    ink: '#eef5e6',
    accent: '#ffd000',
    badge: 'System',
    device: 'laptop',
    screen: 'dashboard',
  },
];

export const PLANS_EN: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    for: 'Landing Page',
    price: '1,500,000',
    unit: 'one-time payment',
    time: '5 to 7 working days',
    items: [
      '1 page, up to 7 sections',
      'Custom design to match your brand',
      'Responsive on phones, tablets, and laptops',
      'WhatsApp button and contact form',
      'Basic SEO and Google Analytics',
      'Free .com domain and 1 year of hosting',
      'SSL certificate (https)',
      '2 rounds of revisions',
    ],
  },
  {
    id: 'bisnis',
    name: 'Business',
    for: 'Company Profile',
    price: '3,500,000',
    unit: 'one-time payment',
    featured: true,
    time: '10 to 14 working days',
    items: [
      'Everything in Starter',
      'Up to 6 pages',
      'Admin panel to edit content and articles',
      'Business email on your own domain',
      'Google Maps and social media integration',
      'On-page SEO on every page',
      'Optimised for speed and security',
      '3 rounds of revisions',
    ],
  },
  {
    id: 'commerce',
    name: 'Commerce',
    for: 'Online Store',
    price: '6,500,000',
    unit: 'one-time payment',
    time: '21 to 30 working days',
    items: [
      'Everything in Business',
      'Product catalogue, variants, and stock',
      'Cart and checkout',
      'QRIS, virtual account, and e-wallet payments',
      'Automatic shipping rates',
      'Admin dashboard and sales reports',
      'Order notifications',
      '3 rounds of revisions',
    ],
  },
  {
    id: 'sistem',
    name: 'System',
    for: 'Business App',
    prefix: 'from',
    price: '12,000,000',
    unit: 'depends on modules',
    time: '30 to 60 working days',
    items: [
      'Point of sale, HRIS, attendance, CRM, or ERP',
      'Modules built around your workflow',
      'Multiple users and role-based access',
      'Reports with Excel and PDF export',
      'Analytics dashboard',
      'Comfortable on phones and tablets',
      'Training for your team',
      '3-month bug-fix warranty',
    ],
  },
];

export const ADDONS_EN = [
  { name: 'Monthly maintenance', price: 'Rp 350K / month', text: 'Content updates, backups, monitoring, and small fixes.' },
  { name: 'Extra page', price: 'Rp 300K / page', text: 'For the Starter and Business plans.' },
  { name: 'Content writing', price: 'Rp 150K / page', text: 'Clear, SEO-friendly copywriting.' },
  { name: 'Multilingual', price: 'from Rp 750K', text: 'Indonesian and English versions in one website.' },
];

export const COMPONENTS_EN = {
  website: [
    'Hero and promo banner',
    'Brand profile and story',
    'Services or product catalogue',
    'Portfolio and gallery',
    'Client testimonials',
    'Blog and articles',
    'FAQ',
    'Contact form and location map',
    'WhatsApp chat button',
    'Social media integration',
  ],
  apps: [
    'Login and role-based access',
    'Master data',
    'Transactions and approvals',
    'Reports and charts',
    'Excel and PDF export',
    'Barcode and QR scanning',
    'WhatsApp and email notifications',
    'Receipt and invoice printing',
    'User activity log',
    'Third-party API integration',
  ],
  always: [
    { title: 'Responsive design', text: 'Looks right on phones, tablets, laptops, and desktops.' },
    { title: 'Speed', text: 'Optimised so pages open quickly.' },
    { title: 'Security', text: 'SSL, form protection, and standard security practices.' },
    { title: 'SEO-ready', text: 'Page structure and meta tags that Google understands.' },
    { title: 'Complete handover', text: 'Admin access, source code, and a user guide.' },
    { title: 'Bug warranty', text: 'Free fixes after handover.' },
  ],
};

export const STEPS_EN = [
  { title: 'Consultation', text: 'Tell us what you need and what your business is aiming for, on WhatsApp or an online meeting. Free, with no commitment.' },
  { title: 'Quote & deposit', text: 'We send the scope, timeline, and final price. Work starts once the 50% deposit is paid.' },
  { title: 'Design', text: 'The look is designed first, and you can give feedback before any code is written.' },
  { title: 'Development', text: 'The website or app is built, then tested on phones, tablets, laptops, and desktops.' },
  { title: 'Launch & support', text: 'It goes live on your domain, access is handed over, and we stay with you through the warranty period.' },
];

export const TERMS_EN = [
  'A 50% deposit is paid up front. The remaining 50% is paid before the website or app goes live.',
  'The timeline starts once the deposit is received and materials such as the logo, copy, and photos are complete.',
  'The number of revisions follows the plan. Changes outside the original brief or new features are quoted separately.',
  'Content is prepared by the client. Content writing is available at an extra cost.',
  'The free domain and hosting cover the first year. Renewals after that follow current prices.',
  'Prices exclude third-party costs such as payment gateways, the WhatsApp API, SMS, or dedicated servers.',
  'Free bug fixes for 30 days on websites and 3 months on apps, counted from handover.',
  'Source code, admin access, and documentation are handed over after full payment.',
  'If a project is cancelled after work has started, the deposit is non-refundable.',
  'A project with no response from the client for more than 30 days is considered complete at its latest progress.',
];

export const FAQ_EN = [
  { q: 'How much does a website from Queensdev cost?', a: 'From Rp 1.5 million for a landing page, Rp 3.5 million for a company profile, and Rp 6.5 million for an online store. Every website plan includes a .com domain, hosting, and SSL for the first year. Business apps such as point of sale, HRIS, and CRM start at Rp 12 million.' },
  { q: 'Do you work with clients outside Indonesia or in other cities?', a: 'Yes. The whole process, from consultation and design presentations to handover, can happen online over WhatsApp and video calls, so we work with clients anywhere.' },
  { q: 'How long until my website is ready?', a: 'A landing page usually takes 5 to 7 working days, a company profile 10 to 14 working days, and an online store 21 to 30 working days. Business apps depend on the number of modules.' },
  { q: 'Does the price include a domain and hosting?', a: 'Yes, website plans include a .com domain and hosting for the first year. After that you only pay the renewal.' },
  { q: 'Can I edit the content myself?', a: 'Yes. From the Business plan up, you get an admin panel to change text, images, products, and articles without coding.' },
  { q: 'I have a design reference of my own. Can you build it?', a: 'Of course. Send us the references you like and we will adapt them to your brand and business needs.' },
  { q: 'Can the app be used on a phone?', a: 'All our apps are web-based and responsive, so they open on phones, tablets, and laptops without installing anything. An Android version can be discussed.' },
  { q: 'What if something breaks after launch?', a: 'Bug fixes are free during the warranty period. After that you can choose a monthly maintenance plan.' },
];
