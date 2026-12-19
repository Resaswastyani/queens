// Teks bahasa Inggris untuk halaman layanan. Data lain (ikon, paket, mockup, terkait)
// diambil dari SERVICE_PAGES di services.ts lewat servicesFor('en').
import type { ServicePage } from './services';

type Text = Pick<ServicePage, 'name' | 'short' | 'title' | 'description' | 'h1' | 'lead' | 'intro' | 'audience' | 'features' | 'faq'>;

export const SERVICE_GROUPS_EN = {
  website: { label: 'Websites', text: 'To show up and sell online' },
  aplikasi: { label: 'Business apps', text: 'For tidier operations' },
} as const;

export const SERVICE_TEXT_EN: Record<string, Text> = {
  'jasa-pembuatan-landing-page': {
    name: 'Landing Page',
    short: 'A promo page for a product or service, built for conversions and the WhatsApp button.',
    title: 'Landing Page Development from Rp 1.5 Million',
    description:
      'Landing page development for promoting products and services. Custom design, fast on phones, connected to WhatsApp, with a free domain and 1 year of hosting.',
    h1: 'Landing Page Development',
    lead: 'One page focused on turning visitors into WhatsApp chats, orders, or sign-ups.',
    intro: [
      'A landing page is a single page built for one goal: getting visitors to act. That might be a WhatsApp chat, a purchase, an event sign-up, or a form. With no menu to distract them, a landing page pairs well with Meta ads, Google Ads, TikTok, or the link in your Instagram bio.',
      'We order the page from the customer’s problem to the offer, the proof, and the call to action. The design follows your brand rather than an off-the-shelf template, and it is tested to load quickly on phones even with a weak signal.',
    ],
    audience: ['Launching a new product or service', 'Meta, Google, and TikTok ad campaigns', 'Sign-ups for events, classes, or webinars', 'Small businesses that need a first website fast'],
    features: [
      { title: 'Custom design for your brand', text: 'Colours, fonts, and photos follow your business identity.' },
      { title: 'Up to 7 sections', text: 'Hero, benefits, products, testimonials, FAQ, and a call to action.' },
      { title: 'WhatsApp button, ready to chat', text: 'Visitors start a chat with an opening message already filled in.' },
      { title: 'Fast on phones', text: 'Compressed images and lightweight code so the page appears quickly.' },
      { title: 'Basic SEO and analytics', text: 'Titles, descriptions, and button click tracking to measure ad results.' },
      { title: 'Domain, hosting, and SSL', text: 'Free .com domain, hosting, and https for the first year.' },
    ],
    faq: [
      { q: 'What is the difference between a landing page and a company profile website?', a: 'A landing page is a single page with one goal, such as a WhatsApp chat or a purchase. A company profile has several pages that describe the company in full. For promotion through ads, a landing page is usually more effective.' },
      { q: 'Can you add the Meta Pixel or a Google Ads tag?', a: 'Yes. We install the Meta Pixel, Google Ads tags, the TikTok Pixel, or Google Analytics as needed so your ad results can be measured.' },
      { q: 'How long does a landing page take?', a: 'Usually 5 to 7 working days from the deposit, once materials such as the logo, copy, and photos are complete.' },
      { q: 'Can I add more pages later?', a: 'Yes. Extra pages cost Rp 300,000 each, or you can move up to the Business plan.' },
    ],
  },
  'jasa-pembuatan-website-company-profile': {
    name: 'Company Profile',
    short: 'A complete company website with services, portfolio, articles, and contact pages.',
    title: 'Professional Company Profile Website Development',
    description:
      'Company profile website development with an admin panel, business email, on-page SEO, and custom design. From Rp 3.5 million, with a free domain and 1 year of hosting.',
    h1: 'Company Profile Website Development',
    lead: 'A company website that explains who you are, what you do, and why clients should choose you.',
    intro: [
      'Before getting in touch, prospective clients almost always search for your company on Google. A well-built company profile website makes the business look serious and lets them find your services, portfolio, and contact details without having to ask first.',
      'We build websites of up to 6 pages with an admin panel, so your team can update articles, portfolio items, and job openings without coding. Every page is set up with on-page SEO structure so it is easy to find on Google.',
    ],
    audience: ['Service companies, contractors, and consultants', 'Factories, distributors, and B2B suppliers', 'Clinics, schools, and institutions', 'Startups that need credibility with investors'],
    features: [
      { title: 'Up to 6 pages', text: 'Home, about us, services, portfolio, articles, and contact.' },
      { title: 'Admin panel', text: 'Change text, images, articles, and portfolio items yourself without coding.' },
      { title: 'Business email', text: 'Email addresses on your company domain, such as name@company.com.' },
      { title: 'On-page SEO', text: 'Titles, descriptions, headings, and structured data on every page.' },
      { title: 'Google Maps and social media', text: 'Your office location and social accounts linked directly.' },
      { title: 'Fast and secure', text: 'SSL, form protection, and image optimisation from the start.' },
    ],
    faq: [
      { q: 'Can I write articles on the website myself?', a: 'Yes. The admin panel includes an article editor, so you can publish news or tips that bring visitors in from Google.' },
      { q: 'Is a company email included?', a: 'Yes. The Business plan includes business email on your own domain.' },
      { q: 'Can it be built in two languages?', a: 'Yes, with the multilingual add-on from Rp 750,000 for Indonesian and English versions.' },
      { q: 'How long does it take?', a: 'About 10 to 14 working days after the deposit is paid and materials are complete.' },
    ],
  },
  'jasa-pembuatan-toko-online': {
    name: 'Online Store',
    short: 'An online store with a catalogue, cart, automatic shipping rates, and a payment gateway.',
    title: 'Online Store and E-commerce Website Development',
    description:
      'Online store development with a product catalogue, cart, automatic shipping rates, and QRIS, virtual account, and e-wallet payments. From Rp 6.5 million.',
    h1: 'Online Store Development',
    lead: 'A store of your own, open 24 hours, with no marketplace commission.',
    intro: [
      'Marketplaces are busy, but you compete on price with thousands of sellers and pay a cut on every sale. Your own online store gives you full control over the look, the prices, and your customer data, so buyers can come back and shop with you directly.',
      'We build complete online stores, from a product catalogue with variants, cart, and checkout to automatic shipping rates and QRIS, virtual account, and e-wallet payments. Every order is recorded in the admin dashboard and stock goes down automatically.',
    ],
    audience: ['Fashion, cosmetics, and food brands', 'Shops that want to stop paying marketplace fees', 'Resellers and distributors with many products', 'Businesses that want to own their customer data'],
    features: [
      { title: 'Catalogue and variants', text: 'Size, colour, price, and stock set per product variant.' },
      { title: 'Cart and checkout', text: 'A short buying flow so customers don’t drop off halfway.' },
      { title: 'Payment gateway', text: 'QRIS, virtual accounts, and e-wallets with automatic confirmation.' },
      { title: 'Automatic shipping rates', text: 'Shipping is calculated from the destination and parcel weight.' },
      { title: 'Admin dashboard', text: 'Orders, stock, customers, and sales reports in one place.' },
      { title: 'Order notifications', text: 'New orders reach the admin straight away.' },
    ],
    faq: [
      { q: 'Are payment gateway fees included?', a: 'No. Payment gateways charge per transaction at the provider’s rates. We help with registration and integration.' },
      { q: 'How many products can I add?', a: 'The app sets no limit on the number of products. You can add products yourself from the admin dashboard.' },
      { q: 'Can customers still ask questions on WhatsApp?', a: 'Yes. Besides automatic checkout, every product page can have a WhatsApp button for questions.' },
      { q: 'How long does it take?', a: 'About 21 to 30 working days, depending on the features and how ready your product data is.' },
    ],
  },
  'jasa-pembuatan-dashboard': {
    name: 'Dashboard',
    short: 'An admin panel and visual reports to monitor business data as it happens.',
    title: 'Business Dashboard and Admin Panel Development',
    description:
      'Dashboard and admin panel development to monitor sales, stock, customers, and team performance in real time. Clear charts, with Excel and PDF export.',
    h1: 'Business Dashboard Development',
    lead: 'Sales, stock, and team performance on one easy-to-read screen.',
    intro: [
      'Many businesses still compile reports from several Excel files at the end of every month. It is slow, prone to typos, and decisions often come too late. A dashboard pulls data straight from your systems and shows it in charts and tables that are always up to date.',
      'We design the dashboard around the questions you ask most often, such as which products sell best, which branch is slipping, or which salesperson is most active. Access is set per role, so everyone only sees the data that is relevant to them.',
    ],
    audience: ['Business owners with several branches', 'Sales and operations managers', 'Companies still compiling reports by hand in Excel', 'Teams that need an admin panel for an existing app'],
    features: [
      { title: 'Charts and summaries', text: 'Sales, profit, stock, and targets in one view.' },
      { title: 'Filter by period and branch', text: 'Compare days, weeks, months, or locations.' },
      { title: 'Role-based access', text: 'Owners, managers, and staff see data that matches their role.' },
      { title: 'Excel and PDF export', text: 'Reports ready to send or print at any time.' },
      { title: 'Data integration', text: 'Connects to your database, point of sale app, or other systems’ APIs.' },
      { title: 'Comfortable on phones', text: 'Check the key numbers from anywhere without installing anything.' },
    ],
    faq: [
      { q: 'Where does the dashboard data come from?', a: 'From your app’s database, imported Excel files, or the APIs of other systems such as a point of sale app. We map the data sources together during the consultation.' },
      { q: 'Can I open it on my phone?', a: 'Yes. The dashboard is web-based and responsive, so it opens on phones, tablets, and laptops without installing anything.' },
      { q: 'How much does a dashboard cost?', a: 'Dashboards fall under business apps, starting at Rp 12 million. The final price depends on the number of modules and data sources.' },
    ],
  },
  'jasa-pembuatan-aplikasi-kasir': {
    name: 'Point of Sale App',
    short: 'Point of sale with barcode scanning, thermal receipts, stock, and sales reports.',
    title: 'Point of Sale (POS) App Development for Shops and Restaurants',
    description:
      'Online point of sale app development with barcode scanning, thermal receipt printing, automatic stock, and sales reports. A real example: KASIRA, built by Queensdev.',
    h1: 'Point of Sale App Development',
    lead: 'A point of sale app that speeds up checkout and keeps stock accurate.',
    intro: [
      'The right point of sale app means shorter queues, cash that is easier to reconcile, and no more stock gaps at the end of the month. Unlike off-the-shelf apps, a custom one can follow how your shop works, including discount rules, units of measure, and receipt format.',
      'We designed and built KASIRA, a point of sale app for modern shops with barcode scanning, thermal receipts, product management, transaction history, and sales reports. We bring that experience to building a point of sale app around your business.',
    ],
    audience: ['Retail shops and minimarkets', 'Cafés, restaurants, and food stalls', 'Pharmacies and hardware stores', 'Businesses with several branches and warehouses'],
    features: [
      { title: 'Barcode scanning', text: 'Use a USB scanner or a phone camera to add items.' },
      { title: 'Thermal receipt printing', text: 'Clean receipts with your logo and shop details.' },
      { title: 'Automatic stock', text: 'Stock goes down with every sale, with low-stock warnings.' },
      { title: 'Sales reports', text: 'Daily, weekly, per product, and per cashier.' },
      { title: 'Admin and cashier access', text: 'Cashiers only handle sales; owners see every report.' },
      { title: 'Runs on phones and tablets', text: 'Web-based, so it works without installing anything.' },
    ],
    faq: [
      { q: 'Does it work without internet?', a: 'A web-based app needs an internet connection. If your shop often has signal problems, an offline mode can be discussed during the consultation.' },
      { q: 'Which printers and scanners are supported?', a: 'Usually 58 mm or 80 mm thermal printers and USB or Bluetooth barcode scanners. We check your devices for compatibility before we start.' },
      { q: 'Can it handle several branches?', a: 'Yes. Each branch has its own stock and cashiers, and the owner can see combined reports.' },
      { q: 'Can I see an example?', a: 'Yes. See the KASIRA case study in our portfolio.' },
    ],
  },
  'jasa-pembuatan-aplikasi-hris-payroll': {
    name: 'HRIS & Payroll',
    short: 'Employee data, leave, overtime, payroll, and automatic payslips.',
    title: 'HRIS and Payroll App Development for Your Team',
    description:
      'HRIS and payroll app development for employee data, leave, overtime, payroll, and automatic payslips. Built around your company’s rules.',
    h1: 'HRIS and Payroll App Development',
    lead: 'Employee data, leave, overtime, and pay kept neatly in one system.',
    intro: [
      'Managing staff with spreadsheets and chats keeps HR busy with admin. Leave requests get lost, overtime takes ages to tally, and month-end payroll is error-prone. An HRIS app puts all of that into one clear flow.',
      'We build an HRIS that follows your company’s rules, from leave types and overtime formulas to allowances, deductions, and the payslip format. Employees request leave from their phones, managers approve with one click, and payroll is calculated automatically from attendance data.',
    ],
    audience: ['Companies with dozens to hundreds of employees', 'Businesses with shift work and overtime', 'Multi-branch companies', 'HR teams still calculating pay by hand'],
    features: [
      { title: 'Employee database', text: 'Profiles, contracts, positions, and documents in one place.' },
      { title: 'Leave and permits', text: 'Requests from a phone with multi-level manager approval.' },
      { title: 'Overtime', text: 'Overtime requests and totals flow straight into payroll.' },
      { title: 'Automatic payroll', text: 'Base pay, allowances, and deductions calculated by your company’s rules.' },
      { title: 'Digital payslips', text: 'Employees download their own payslips from their account.' },
      { title: 'HR reports', text: 'Attendance, payroll cost per division, and employee data ready to export.' },
    ],
    faq: [
      { q: 'Can it be combined with an attendance app?', a: 'Yes, and we recommend it. Attendance data is used directly to calculate overtime and pay deductions.' },
      { q: 'Can BPJS and income tax (PPh 21) be included?', a: 'They can follow the scheme your company uses. We confirm the formulas with your HR team or tax consultant.' },
      { q: 'Is employee data secure?', a: 'Access is limited by role, passwords are encrypted, and every change to important data is recorded in an activity log.' },
    ],
  },
  'jasa-pembuatan-aplikasi-absensi': {
    name: 'Online Attendance',
    short: 'Clock in from a phone with office location checks and a face photo.',
    title: 'Online Attendance App Development for Phones',
    description:
      'Online attendance app development for phones, with office location checks and photos. Attendance totals are automatic and ready to connect to payroll.',
    h1: 'Online Attendance App Development',
    lead: 'Clock in from a phone with location and photo checks, and attendance reports are ready instantly.',
    intro: [
      'A fingerprint machine only works in one spot, is awkward for field staff, and its records still have to be moved across by hand. An online attendance app lets employees clock in from their own phones, with location and a photo as proof.',
      'The system records clock-in and clock-out times, lateness, and the location of each check-in. HR no longer compiles attendance from paper or machines, because reports can be downloaded at any time and used directly for payroll.',
    ],
    audience: ['Companies with field or sales staff', 'Multi-branch or project-based businesses', 'Offices replacing fingerprint machines', 'Teams working in shifts'],
    features: [
      { title: 'Location checks', text: 'Clocking in only works within a set radius of the office or project site.' },
      { title: 'Photo at check-in', text: 'A selfie is saved as proof of attendance.' },
      { title: 'Shift schedules', text: 'Set morning, afternoon, and night shifts for each employee.' },
      { title: 'Automatic totals', text: 'Lateness, absences, and working hours are counted for you.' },
      { title: 'Leave from a phone', text: 'Sick days and leave are recorded in the system straight away.' },
      { title: 'Connected to payroll', text: 'Attendance data is used to calculate pay.' },
    ],
    faq: [
      { q: 'Can employees fake their location?', a: 'We use radius checks and a photo at check-in. Detection of fake-location apps can also be added to narrow the gap for cheating.' },
      { q: 'Do employees need to install an app?', a: 'Not necessarily. The web-based app opens in a phone browser. An Android version can be discussed if needed.' },
      { q: 'Can it cover several office locations?', a: 'Yes. Each employee can be linked to one or more check-in locations.' },
    ],
  },
  'jasa-pembuatan-crm': {
    name: 'CRM',
    short: 'Manage leads, customers, follow-ups, and your team’s sales pipeline.',
    title: 'CRM App Development for Sales Teams',
    description:
      'CRM app development to manage leads, customers, follow-ups, and the sales pipeline. Built around your business’s sales process.',
    h1: 'CRM App Development',
    lead: 'Every lead recorded, every follow-up scheduled, and a sales pipeline you can see clearly.',
    intro: [
      'When lead data is scattered across WhatsApp chats and salespeople’s personal notes, opportunities slip through. When a salesperson leaves, their customer contacts leave too. A CRM keeps every lead and conversation history in one system the company owns.',
      'We build the CRM around your sales stages, for example new lead, proposal, negotiation, and closing. Managers can see pipeline value, targets per salesperson, and the leads nobody has followed up today.',
    ],
    audience: ['B2B sales teams', 'Property, automotive, and insurance', 'Agencies and service companies', 'Businesses with many leads from ads'],
    features: [
      { title: 'Lead database', text: 'Contacts, companies, and interaction history stored neatly.' },
      { title: 'Sales pipeline', text: 'Deal stages on a kanban board that is easy to drag.' },
      { title: 'Follow-up reminders', text: 'Calls, meetings, and visits never get missed.' },
      { title: 'Quotes and invoices', text: 'Create quote documents straight from the system.' },
      { title: 'Targets and performance', text: 'Results per salesperson and per period.' },
      { title: 'WhatsApp and email', text: 'Notifications and messages sent from inside the CRM.' },
    ],
    faq: [
      { q: 'How is a custom CRM different from a subscription CRM?', a: 'A subscription CRM is paid per user every month and its features are generic. A custom CRM is paid once, follows your sales process, and the data belongs entirely to your company.' },
      { q: 'Can I import customer data from Excel?', a: 'Yes. We help import your existing data from Excel or Google Sheets at handover.' },
      { q: 'Can leads from the website come in automatically?', a: 'Yes. Leads from website or landing page forms can flow into the CRM automatically.' },
    ],
  },
  'jasa-pembuatan-sistem-erp': {
    name: 'Management System (ERP)',
    short: 'A lightweight ERP for purchasing, warehousing, production, and finance.',
    title: 'ERP and Company Management System Development',
    description:
      'Company management and lightweight ERP development for purchasing, warehousing, production, and finance. Modules are built in stages as you need them.',
    h1: 'Company Management System (ERP) Development',
    lead: 'Purchasing, warehousing, production, and finance connected in one system.',
    intro: [
      'As a business grows, data spreads across files and apps that don’t talk to each other. Purchasing doesn’t know warehouse stock, the warehouse doesn’t know the production schedule, and finance waits for reports from every division. An ERP brings that flow together so every division works from the same data.',
      'We build a lightweight ERP in stages, starting with the most urgent module. Your team feels the benefit right away, the investment stays under control, and each new module is built on a foundation that is already proven.',
    ],
    audience: ['Distributors and wholesalers', 'Factories and production businesses', 'Companies with several warehouses', 'Businesses replacing manual reports between divisions'],
    features: [
      { title: 'Purchasing', text: 'Item requests, purchase orders, and receiving from suppliers.' },
      { title: 'Warehouse and inventory', text: 'Stock in and out, transfers between warehouses, and stock takes with barcodes.' },
      { title: 'Sales', text: 'Sales orders, delivery notes, and invoices.' },
      { title: 'Production', text: 'Raw materials, work orders, and production output.' },
      { title: 'Finance', text: 'Payables, receivables, cash, and a simple profit and loss report.' },
      { title: 'Multi-level approval', text: 'Important documents are approved according to each person’s authority.' },
    ],
    faq: [
      { q: 'Do all modules have to be built at once?', a: 'No. We suggest starting with one or two of the most important modules, then adding others in stages.' },
      { q: 'Can it connect to the accounting software I already use?', a: 'Yes, if that software offers an API or a data import feature. We check the integration options during the consultation.' },
      { q: 'How long does it take?', a: 'One module usually takes 30 to 60 working days, depending on the complexity of the workflow and the number of users.' },
    ],
  },
  'jasa-pembuatan-aplikasi-custom': {
    name: 'Custom App',
    short: 'Have a unique workflow? We build a system that follows the way you work.',
    title: 'Custom Web App Development Built Around Your Workflow',
    description:
      'Custom web app development for unique workflows: bookings, member portals, approvals, and API integrations. Free consultation before any work starts.',
    h1: 'Custom Web App Development',
    lead: 'A system that follows the way your business works, not the other way round.',
    intro: [
      'Off-the-shelf apps often force a business to change a way of working that already works well. If your process is unique, such as a booking system with special rules, a member portal, or layered approvals, a custom app is the more sensible long-term choice.',
      'We start by mapping the workflow with your team, then the screens are designed and approved before any coding begins. Apps are built with modern technology such as Next.js, Laravel, and PostgreSQL, so they are easy to extend later.',
    ],
    audience: ['Clinics, salons, and workshops with bookings', 'Communities and institutions with member portals', 'Companies with special approval processes', 'Businesses connecting several legacy systems'],
    features: [
      { title: 'Bookings and schedules', text: 'Online booking with time slots and automatic reminders.' },
      { title: 'Customer portal', text: 'Login, transaction history, and documents for every member.' },
      { title: 'Approval flows', text: 'Requests and approvals that follow your organisation chart.' },
      { title: 'API integration', text: 'Payment gateways, the WhatsApp API, couriers, or legacy systems.' },
      { title: 'Notifications', text: 'WhatsApp, email, and in-app notifications.' },
      { title: 'Android version', text: 'Can be discussed if the app needs to be installed on phones.' },
    ],
    faq: [
      { q: 'How is the price of a custom app set?', a: 'After the consultation we draw up the feature scope, timeline, and price. You approve the quote before work begins.' },
      { q: 'Do I own the source code?', a: 'Yes. Source code, admin access, and documentation are handed over after full payment.' },
      { q: 'Can you extend an app I already have?', a: 'Yes, after we review the code and documentation. The review decides whether the app is better extended or rebuilt.' },
    ],
  },
};
