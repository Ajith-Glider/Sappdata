export const STATS = [
  { id: 'users', end: 10, suffix: 'M', label: 'Users' },
  { id: 'downloads', end: 23, suffix: 'K', label: 'Download' },
  { id: 'customers', end: 9, suffix: 'M', label: 'Customer' },
  { id: 'developers', end: 12, suffix: 'K', label: 'Developer' },
];

export const FEATURES = [
  {
    id: 'functional',
    icon: 'layers',
    color: '#3b82f6',
    title: 'Fully functional',
    description:
      'Enjoy a complete suite of features designed for seamless user experiences.',
  },
  {
    id: 'chat',
    icon: 'chat',
    color: '#fb7185',
    title: 'Live Chat',
    description:
      'Connect with your audience in real-time for instant support and engagement.',
  },
  {
    id: 'security',
    icon: 'lock',
    color: '#7c4fe0',
    title: 'Secure Data',
    description:
      'Protect your information with industry-leading security measures and encryption.',
  },
];

export const DEVICE_HIGHLIGHTS = [
  {
    icon: 'layers',
    text: 'Automate routine tasks to boost your efficiency and productivity while saving valuable time for other activities.',
  },
  {
    icon: 'badge',
    text: 'Seamlessly synchronize data across all your devices, ensuring effortless access to information.',
  },
  {
    icon: 'sync',
    text: 'Control and monitor your smart home devices from a single, intuitive interface, simplifying your daily interactions.',
  },
  {
    icon: 'clock',
    text: 'Receive personalized notifications and reminders tailored to your schedule, keeping you organized and on track.',
  },
];

export const COMMUNICATION_POINTS = [
  'Collaborate efficiently with clients through intuitive messaging and file-sharing features.',
  'Maintain strong relationships with clients by providing timely updates and support.',
  'Schedule meetings effortlessly and keep everyone informed with integrated calendar tools.',
  'Gather valuable insights through feedback tools to enhance client satisfaction and service.',
];

export const WORK_STEPS = [
  {
    icon: 'download',
    title: 'Install the App',
    description:
      'Easily download and install the app from your preferred app store to begin your journey and access all its exciting features.',
  },
  {
    icon: 'sliders',
    title: 'Setup your profile',
    description:
      'Create and customize your profile to tailor your experience and connect with others quickly and effortlessly, ensuring a seamless journey.',
  },
  {
    icon: 'device',
    title: 'Enjoy the features!',
    description:
      "Utilize the app's powerful features designed to enhance your experience and productivity, helping you achieve more with ease.",
  },
];

export const REVIEWS = [
  {
    id: 'michael',
    title: 'Excellent Service & Support!!',
    quote:
      '"The team went above and beyond to assist with every issue. Prompt responses and incredible support made the whole process smooth."',
    name: 'Michael Turner',
    role: 'CEO, WebCraft Solutions',
    avatarBg: '#dce4f5',
    shirtColor: '#334155',
    skinTone: '#f1c7a6',
    hairColor: '#3f2c22',
    glasses: true,
  },
  {
    id: 'sarah',
    title: 'Highly Recommended for Any Project',
    quote:
      '"sApp exceeded our expectations with its ease of use and powerful features. Perfect for anyone looking to create high-quality landing pages."',
    name: 'Sarah Jenkins',
    role: 'Product Designer, Innovate Labs',
    avatarBg: '#e4dcf8',
    shirtColor: '#4f46e5',
    skinTone: '#f5d0b5',
    hairColor: '#2a1d17',
    longHair: true,
  },
  {
    id: 'amanda',
    title: 'Great Design and Flexibility!',
    quote:
      '"The design is modern and sleek, and the flexibility of the theme allowed us to tailor it perfectly to our needs. Absolutely worth it!"',
    name: 'Amanda Clark',
    role: 'UX/UI Specialist, Pixel Hive',
    avatarBg: '#e8eef5',
    shirtColor: '#64748b',
    skinTone: '#e8b998',
    hairColor: '#4a3525',
    longHair: true,
  },
];

export const PRICING_PLANS = [
  {
    id: 'basic',
    name: 'BASIC',
    price: 49,
    icon: 'bicycle',
    features: [
      '5GB Linux Web Space',
      '5 MySQL Databases',
      '24/7 Tech Support',
      'Daily Backups',
    ],
  },
  {
    id: 'pro',
    name: 'PRO',
    price: 129,
    icon: 'scooter',
    features: [
      '10GB Linux Web Space',
      '50 MySQL Databases',
      'Unlimited Email',
      'Daily Backups',
    ],
  },
];

export const FAQS = [
  {
    id: 'install',
    question: 'How to install sApp?',
    answer:
      'To install sApp, follow the step-by-step instructions in the provided documentation. It covers everything you need to set up and customize the theme effortlessly.',
    hasLink: true,
  },
  {
    id: 'edit-info',
    question: 'How can I edit my personal information?',
    answer:
      'Open your Account Settings panel from the top-right profile menu, update your display name, email, or billing preferences, and click Save Changes to sync instantly across all devices.',
  },
  {
    id: 'free-trial',
    question: 'Do you have a free trial?',
    answer:
      'Yes! Every new workspace includes a 14-day free trial with full access to all Pro templates, live chat widgets, and analytics dashboards—no credit card required.',
  },
  {
    id: 'author-support',
    question: 'Can I get support from the Author?',
    answer:
      'Absolutely. Our dedicated support engineers respond within 24 hours via the Contact Us page and support portal to help with setup, customization, and troubleshooting.',
  },
  {
    id: 'contact-issue',
    question: "Contact form isn't working?",
    answer:
      'Make sure all required fields (Name, valid Email address, Subject, and Message) are filled in. You can also reach our support desk directly at hello@yourmail.com or +1.890.473.5102.',
  },
];

export const TEAM_MEMBERS = [
  {
    id: 'jonas',
    name: 'Junaid Hasan',
    role: 'Founder & Lead Architect',
    bg: 'linear-gradient(145deg, #e7edf8 0%, #d3def3 100%)',
    shirt: '#ffffff',
    skin: '#e8b691',
    hair: '#221c18',
    glasses: false,
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    role: 'Head of Product Design',
    bg: 'linear-gradient(145deg, #ede8fb 0%, #dcd2f8 100%)',
    shirt: '#7c93c3',
    skin: '#f4ceb3',
    hair: '#3b2419',
    longHair: true,
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Senior Frontend Engineer',
    bg: 'linear-gradient(145deg, #eaecef 0%, #d5dae2 100%)',
    shirt: '#cbd5e1',
    skin: '#e0ab87',
    hair: '#1f1b18',
    glasses: true,
  },
  {
    id: 'sophia',
    name: 'Sophia Patel',
    role: 'Growth & Marketing Lead',
    bg: 'linear-gradient(145deg, #e5eff6 0%, #cfe0ee 100%)',
    shirt: '#94a3b8',
    skin: '#d99f77',
    hair: '#1e1714',
    longHair: true,
  },
];

export const CONTACT_DETAILS = {
  phone: '+1.890.473.5102',
  email: 'hello@yourmail.com',
  address: '912 Park Ave, Ketchikan, Alaska 99901, USA',
};
