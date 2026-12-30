import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  CloudDownload,
  Heart,
  Layers,
  Lightbulb,
  Lock,
  MessageSquareText,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sliders,
  Smartphone,
  Star,
  Wand2,
} from 'lucide-react';
import {
  COMMUNICATION_POINTS,
  DEVICE_HIGHLIGHTS,
  FAQS,
  FEATURES,
  PRICING_PLANS,
  REVIEWS,
  STATS,
  TEAM_MEMBERS,
  WORK_STEPS,
} from '../data/sappData';
import { AvatarPortrait } from '../components/AvatarPortrait';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import {
  ActivityScreen,
  AnalyticsScreen,
  CampaignScreen,
  FeedScreen,
  MyPicksScreen,
  PhoneMockup,
} from '../components/PhoneMockups';
import { ScrollTopButton } from '../components/ScrollTopButton';
import { StoreBadges } from '../components/StoreBadges';
import { ActionModal } from '../components/ActionModal';

function FeatureIcon({ type, color }) {
  if (type === 'layers') return <Layers size={42} strokeWidth={1.6} color={color} />;
  if (type === 'chat') return <MessageSquareText size={42} strokeWidth={1.6} color={color} />;
  return <Lock size={42} strokeWidth={1.6} color={color} />;
}

function HighlightIcon({ type }) {
  if (type === 'layers') return <Layers size={21} />;
  if (type === 'badge') return <ShieldCheck size={21} />;
  if (type === 'sync') return <RefreshCw size={21} />;
  return <Clock size={21} />;
}

function WorkStepIcon({ type }) {
  if (type === 'download') return <CloudDownload size={52} strokeWidth={1.5} />;
  if (type === 'sliders') return <Sliders size={52} strokeWidth={1.5} />;
  return <Smartphone size={52} strokeWidth={1.5} />;
}

function PlanIllustration({ type }) {
  if (type === 'bicycle') {
    return (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#7c4fe0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="16" cy="46" r="9" />
        <circle cx="44" cy="46" r="9" />
        <path d="M16 46L26 30H38L44 46" />
        <path d="M26 30L31 46H16" />
        <path d="M24 26H29" />
        <path d="M37 25H42" />
        <path d="M52 24V48" />
        <ellipse cx="52" cy="19" rx="6" ry="8" />
        <path d="M12 19C14 16 18 16 20 19C22 17 25 18 26 21H10C10 19 11 19 12 19Z" />
      </svg>
    );
  }
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#7c4fe0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="46" r="7" />
      <circle cx="46" cy="46" r="7" />
      <path d="M18 46H38L43 26H35" />
      <path d="M14 39C14 33 22 31 28 33L33 41" />
      <path d="M36 20H44" />
      <path d="M14 26H23" />
    </svg>
  );
}

const SCREEN_SLIDES = [
  { id: 'picks', render: () => <MyPicksScreen /> },
  { id: 'analytics', render: () => <AnalyticsScreen /> },
  { id: 'trending', render: () => <FeedScreen /> },
  { id: 'activity', render: () => <ActivityScreen /> },
  { id: 'campaign', render: () => <CampaignScreen /> },
];

const COMM_MODES = [
  { icon: Bell, label: 'Instant Client Alerts: Real-time push updates when tasks or milestones change.' },
  { icon: ArrowLeftRight, label: 'Seamless Sync: Two-way file sharing and feedback threads across devices.' },
  { icon: Calendar, label: 'Smart Scheduling: Integrated booking links and automated meeting reminders.' },
];

export function HomePage() {
  const [counts, setCounts] = useState(STATS.map(() => 0));
  const [statsStarted, setStatsStarted] = useState(false);
  const statsRef = useRef(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaqId, setOpenFaqId] = useState('install');
  const [commMode, setCommMode] = useState(0);

  const [subEmail, setSubEmail] = useState('');
  const [subFeedback, setSubFeedback] = useState(null);
  const [modalData, setModalData] = useState(null);

  // Animate stats when scrolled into view
  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !statsStarted) {
          setStatsStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [statsStarted]);

  useEffect(() => {
    if (!statsStarted) return;
    const duration = 1100;
    const start = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((s) => Math.max(1, Math.round(s.end * eased))));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [statsStarted]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!subEmail.trim() || !subEmail.includes('@')) {
      setSubFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    setSubFeedback({
      type: 'success',
      text: `Subscribed ${subEmail}! Watch your inbox for sApp updates.`,
    });
    setSubEmail('');
  };

  const openStoreModal = (store) => {
    setModalData({
      badge: store,
      title: `Download sApp on ${store}`,
      description: `Enter your email to get the direct ${store} install link and early-access release notes.`,
      ctaLabel: `Send ${store} Link`,
    });
  };

  const openPlanModal = (plan) => {
    setModalData({
      badge: `${plan.name} PLAN — $${plan.price}`,
      title: `Start your ${plan.name} plan`,
      description: `Includes ${plan.features.join(', ')}. Enter your work email to begin your 14-day free trial.`,
      ctaLabel: `Continue with ${plan.name}`,
    });
  };

  const visibleScreens = Array.from({ length: 4 }, (_, offset) => {
    const idx = (activeSlide + offset) % SCREEN_SLIDES.length;
    return SCREEN_SLIDES[idx];
  });

  return (
    <div id="top">
      <Navbar />

     ```jsx
{/* 1. Hero Section */}
<section
  id="home"
  className="relative isolate overflow-hidden bg-gradient-to-r from-[#5b2bd7] via-[#6536df] to-[#7545e8] pt-28 pb-36 text-white md:pt-32 md:pb-40"
>
  {/* Background Pattern */}
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.07]"
    style={{
      backgroundImage:
        'radial-gradient(circle, white 1px, transparent 1px)',
      backgroundSize: '22px 22px',
    }}
  />

  {/* Hero Content */}
  <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-2 md:gap-8">

    {/* Left Content */}
    <div className="max-w-[440px] text-center md:text-left">

      <h1 className="mb-5 text-4xl leading-[1.12] font-bold tracking-tight sm:text-5xl lg:text-[46px]">
        Make cool Landing pages with sApp
      </h1>

      <p className="mb-6 text-sm leading-6 text-white/85 sm:text-base">
        Create stunning and highly functional landing pages effortlessly
        with sApp, designed to help you capture attention and drive
        conversions.
      </p>

      <div className="flex justify-center md:justify-start">
        <StoreBadges
          variant="outline"
          onSelectStore={openStoreModal}
        />
      </div>

      <p className="mt-4 text-xs text-white/75">
        * Available on iPhone, iPad and all Android devices
      </p>
    </div>

    {/* Right Phone Mockup */}
    <div className="flex justify-center md:justify-end">
      <div className="animate-[float_4s_ease-in-out_infinite] md:mr-8">
        <PhoneMockup floating>
          <CampaignScreen interactive />
        </PhoneMockup>
      </div>
    </div>
  </div>

  {/* Bottom White Wave */}
  <div className="absolute bottom-0 left-0 z-10 w-full leading-none">
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      className="block h-[90px] w-full sm:h-[130px] lg:h-[165px]"
    >
      <path
        fill="#ffffff"
        d="M0,65 C130,180 280,215 460,160 C650,100 800,100 990,140 C1190,180 1330,125 1440,45 L1440,220 L0,220 Z"
      />
    </svg>
  </div>
</section>
```

     ```jsx
{/* 2. Stats Counter Bar */}
<section
  ref={statsRef}
  className="relative z-20 bg-white py-10 sm:py-14"
>
  <div className="mx-auto max-w-7xl px-5">
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
      {STATS.map((stat, idx) => (
        <div
          key={stat.id}
          className="flex flex-col items-center justify-center text-center"
        >
          <div className="mb-2 text-4xl font-bold text-[#7c4fe0] sm:text-5xl">
            {counts[idx]}
            {stat.suffix}
          </div>

          <div className="text-sm font-medium text-gray-500 sm:text-base">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
```

     {/* 3. Features Section */}
<section id="features" className="bg-white py-16 sm:py-20 lg:py-24">
  <div className="mx-auto max-w-7xl px-5">

    {/* Section Header */}
    <div className="mx-auto mb-14 max-w-3xl text-center">

      {/* Pill */}
      <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-medium text-[#7c4fe0]">
        <Lightbulb size={15} />
        <span>Premium Features</span>
      </div>

      {/* Heading */}
      <h2 className="mb-5 text-3xl leading-tight font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        What Makes sApp Different?
      </h2>

      {/* Divider */}
      <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#7c4fe0]" />

      {/* Description */}
      <p className="text-base leading-8 text-gray-500 sm:text-lg">
        Discover the unique features of sApp that set it apart from the competition, designed
        to deliver unmatched performance and seamless user experiences.
      </p>

    </div>

         {/* Features Cards */}
<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
  {FEATURES.map((feat) => (
    <article
      key={feat.id}
      className="group rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <div
        className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl"
        style={{ backgroundColor: `${feat.color}15` }}
      >
        <FeatureIcon type={feat.icon} color={feat.color} />
      </div>

      <h4 className="mb-4 text-xl font-semibold text-gray-900">
        {feat.title}
      </h4>

      <p className="text-sm leading-7 text-gray-500">
        {feat.description}
      </p>
    </article>
  ))}
</div>
</div>
</section>

      {/* 4. Device Management Showcase */}
<section className="overflow-hidden bg-gray-50 py-16 sm:py-20 lg:py-24">
  <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 md:grid-cols-2">

    {/* Left Content */}
    <div className="text-center md:text-left">

      <h2 className="mb-10 text-3xl leading-tight font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Make your Device Manage Everything For you
      </h2>

      {/* Icon List */}
      <div className="mb-10 space-y-6">
        {DEVICE_HIGHLIGHTS.map((item, idx) => (
          <div key={idx} className="flex items-center gap-5 text-left">

            {/* Icon Box */}
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-[#7c4fe0]">
              <HighlightIcon type={item.icon} />
            </div>

            {/* Description */}
            <p className="text-base leading-7 text-gray-600">
              {item.text}
            </p>

          </div>
        ))}
      </div>

      {/* Learn More Button */}
      <Link
        to="/learn-more"
        className="inline-flex items-center gap-3 rounded-full border-2 border-[#7c4fe0] px-8 py-3 font-semibold text-[#7c4fe0] transition-all duration-300 hover:bg-[#7c4fe0] hover:text-white"
      >
        Learn More
        <ArrowRight size={17} />
      </Link>

    </div>

    {/* Right Phone Mockups */}
    <div className="relative flex items-center justify-center gap-4 sm:gap-8">

      {/* Back Phone */}
      <div className="relative z-0 mt-12">
        <PhoneMockup>
          <FeedScreen />
        </PhoneMockup>
      </div>

      {/* Front Phone */}
      <div className="relative z-10 -ml-8 -mt-12">
        <PhoneMockup>
          <CampaignScreen />
        </PhoneMockup>
      </div>

    </div>

  </div>
</section>

     {/* 5. Client Communication Showcase */}
<section className="bg-white py-16 sm:py-20 lg:py-24">
  <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 md:grid-cols-2">

    {/* Left Phone Mockup */}
    <div className="flex justify-center">
      <div className="rotate-[-8deg]">
        <PhoneMockup>
          <AnalyticsScreen />
        </PhoneMockup>
      </div>
    </div>

    {/* Right Content */}
    <div className="text-center md:text-left">

      <h2 className="mb-10 text-3xl leading-tight font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Easily communicate with clients using sApp.
      </h2>

      {/* Communication Points */}
      <div className="mb-10 space-y-6">
        {COMMUNICATION_POINTS.map((point, idx) => (
          <div key={idx} className="flex items-start gap-4 text-left">
            <CheckCircle2
              size={21}
              className="mt-1 shrink-0 text-[#7c4fe0]"
            />

            <p className="text-base leading-7 text-gray-600">
              {point}
            </p>
          </div>
        ))}
      </div>

      {/* Communication Mode Buttons */}
      <div
        className="flex justify-center gap-4 md:justify-start"
        role="tablist"
        aria-label="Communication tools"
      >
        {COMM_MODES.map((mode, idx) => {
          const IconComp = mode.icon;

          return (
            <button
              key={mode.label}
              type="button"
              className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${
                commMode === idx
                  ? 'bg-[#7c4fe0] text-white shadow-lg'
                  : 'bg-purple-50 text-[#7c4fe0] hover:bg-purple-100'
              }`}
              aria-label={mode.label}
              aria-selected={commMode === idx}
              onClick={() => setCommMode(idx)}
            >
              <IconComp size={20} />
            </button>
          );
        })}
      </div>

      {/* Selected Mode Label */}
      <p className="mt-4 text-sm font-medium text-[#7c4fe0]">
        {COMM_MODES[commMode].label}
      </p>

    </div>
  </div>
</section>

     {/* 6. How It Works */}
<section
  id="how-it-works"
  className="bg-gradient-to-br from-[#7c4fe0] to-[#4528dc] py-16 text-white sm:py-20 lg:py-24"
>
  <div className="mx-auto max-w-7xl px-5">

    {/* Section Header */}
    <div className="mx-auto mb-16 max-w-3xl text-center">

      <h2 className="mb-5 text-3xl font-bold sm:text-4xl lg:text-5xl">
        How sApp works?
      </h2>

      <p className="text-base leading-8 text-white/80 sm:text-lg">
        Explore the intuitive and powerful features of sApp, making it easy to build,
        customize, and launch effective landing pages in just a few steps.
      </p>

    </div>

    {/* How It Works Steps */}
    <div className="grid grid-cols-1 items-center gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">

      {WORK_STEPS.map((step, idx) => (
        <div key={step.title} className="contents">

          {/* Individual Step */}
          <div className="flex flex-col items-center text-center">

            {/* Step Icon */}
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-white/15 text-white shadow-lg backdrop-blur-sm">
              <WorkStepIcon type={step.icon} />
            </div>

            {/* Step Title */}
            <h4 className="mb-4 text-xl font-semibold">
              {step.title}
            </h4>

            {/* Step Description */}
            <p className="max-w-xs text-sm leading-7 text-white/80">
              {step.description}
            </p>

          </div>

          {/* Arrow Between Steps */}
          {idx < WORK_STEPS.length - 1 && (
            <div
              className="hidden text-white/70 lg:block"
              aria-hidden="true"
            >
              <ChevronRight size={36} strokeWidth={2.4} />
            </div>
          )}

        </div>
      ))}

    </div>
  </div>
</section>

     {/* 7. Screenshots Carousel */}
<section
  id="screenshots"
  className="bg-white py-16 sm:py-20 lg:py-24"
>
  <div className="mx-auto max-w-7xl px-5">

    {/* Section Header */}
    <div className="mx-auto mb-14 max-w-3xl text-center">

      <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-medium text-[#7c4fe0]">
        <Wand2 size={15} />
        <span>Awesome Interface</span>
      </div>

      <h2 className="mb-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Simple &amp; Beautiful Interface
      </h2>

      <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#7c4fe0]" />

      <p className="text-base leading-8 text-gray-500 sm:text-lg">
        Clean and elegant interface with sApp that combines simplicity with beauty, ensuring a
        smooth and enjoyable user journey.
      </p>

    </div>

    {/* Screenshots Grid */}
    <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {visibleScreens.map((screen) => (
        <div
          key={screen.id}
          className="flex min-h-[455px] items-center justify-center overflow-hidden rounded-2xl bg-gray-50 p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
        >
          {screen.render()}
        </div>
      ))}
    </div>

    {/* Carousel Pagination Dots */}
    <div
      className="mt-10 flex items-center justify-center gap-3"
      aria-label="Screenshot carousel pagination"
    >
      {SCREEN_SLIDES.map((slide, idx) => (
        <button
          key={slide.id}
          type="button"
          aria-label={`Show slide ${idx + 1}`}
          className={`h-3 rounded-full transition-all duration-300 ${
            activeSlide === idx
              ? 'w-8 bg-[#7c4fe0]'
              : 'w-3 bg-purple-200 hover:bg-purple-400'
          }`}
          onClick={() => setActiveSlide(idx)}
        />
      ))}
    </div>

  </div>
</section>

      {/* 8. Customer Reviews */}
<section
  id="review"
  className="bg-white py-16 pt-7 sm:py-20 lg:py-24"
>
  <div className="mx-auto max-w-7xl px-5">

    {/* Section Header */}
    <div className="mx-auto mb-14 max-w-3xl text-center">

      <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-medium text-[#7c4fe0]">
        <Heart size={15} />
        <span>Customer&apos;s Reviews</span>
      </div>

      <h2 className="mb-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        What our customers are saying
      </h2>

      <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#7c4fe0]" />

      <p className="text-base leading-8 text-gray-500 sm:text-lg">
        Hear from our satisfied customers who have transformed their landing pages with sApp,
        and discover why they love using our platform.
      </p>

    </div>

    {/* Reviews Grid */}
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

      {REVIEWS.map((review) => (
        <article
          key={review.id}
          className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
        >

          {/* Review Body */}
          <div>

            <div className="mb-5 flex items-center justify-between">

              {/* Star Ratings */}
              <div className="flex gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    fill="#f59e0b"
                    color="#f59e0b"
                  />
                ))}
              </div>

              <span
                className="text-5xl leading-none text-purple-100"
                aria-hidden="true"
              >
                &rdquo;
              </span>

            </div>

            <h5 className="mb-3 text-lg font-semibold text-gray-900">
              {review.title}
            </h5>

            <p className="text-sm leading-7 text-gray-500">
              {review.quote}
            </p>

          </div>

          {/* Review Footer */}
          <div className="mt-8 flex items-center gap-4 border-t border-gray-100 pt-6">

            <AvatarPortrait
              size={52}
              bg={review.avatarBg}
              shirtColor={review.shirtColor}
              skinTone={review.skinTone}
              hairColor={review.hairColor}
              longHair={review.longHair}
              glasses={review.glasses}
            />

            <div>
              <div className="font-semibold text-gray-900">
                {review.name}
              </div>

              <div className="mt-1 text-sm text-gray-500">
                {review.role}
              </div>
            </div>

          </div>

        </article>
      ))}

    </div>
  </div>
</section>

      {/* 9. Pricing Plans */}
<section
  id="pricing"
  className="bg-gray-50 py-16 sm:py-20 lg:py-24"
>
  <div className="mx-auto max-w-7xl px-5">

    {/* Section Header */}
    <div className="mx-auto mb-14 max-w-3xl text-center">

      <h2 className="mb-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Unlock Full Power Of sApp
      </h2>

      <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#7c4fe0]" />

      <p className="text-base leading-8 text-gray-500 sm:text-lg">
        Maximize your productivity and streamline your workflow with sApp&apos;s advanced
        features, designed to help you get the most out of your app experience.
      </p>

    </div>

    {/* Pricing Cards */}
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

      {PRICING_PLANS.map((plan) => (
        <article
          key={plan.id}
          className="flex flex-col rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
        >

          {/* Plan Icon */}
          <div className="mb-5 flex justify-center">
            <PlanIllustration type={plan.icon} />
          </div>

          {/* Plan Name */}
          <div className="mb-3 text-lg font-semibold text-gray-700">
            {plan.name}
          </div>

          {/* Plan Price */}
          <div className="mb-8 text-5xl font-bold text-[#7c4fe0]">
            <span className="mr-1 text-2xl">$</span>
            {plan.price}
          </div>

          {/* Plan Features */}
          <ul className="mb-8 flex-1 space-y-4 text-sm text-gray-500">
            {plan.features.map((item) => (
              <li
                key={item}
                className="border-b border-gray-100 pb-3"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Sign Up Button */}
          <div className="mt-auto">
            <button
              type="button"
              className="w-full rounded-full bg-gradient-to-r from-[#7c4fe0] to-[#4528dc] px-8 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              onClick={() => openPlanModal(plan)}
            >
              Sign Up
            </button>
          </div>

        </article>
      ))}

    </div>

    {/* Pricing Note */}
    <p className="mt-10 text-center text-sm text-gray-500">
      Not sure what to choose?{" "}
      <Link
        to="/learn-more"
        className="font-semibold text-[#7c4fe0] hover:underline"
      >
        Contact Us
      </Link>
    </p>

  </div>
</section>

     {/* 10. FAQ Accordion */}
<section
  id="faq"
  className="bg-white py-16 sm:py-20 lg:py-24"
>
  <div className="mx-auto max-w-4xl px-5">

    {/* Section Header */}
    <div className="mx-auto mb-14 max-w-3xl text-center">

      <h2 className="mb-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Frequently Asked Questions
      </h2>

      <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#7c4fe0]" />

      <p className="text-base leading-8 text-gray-500 sm:text-lg">
        Find answers to the most common questions, covering everything from setup to advanced
        features, to help you get the most out of the platform.
      </p>

    </div>

    {/* FAQ List */}
    <div className="space-y-4">

      {FAQS.map((faq) => {
        const isOpen = openFaqId === faq.id;

        return (
          <div
            key={faq.id}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-purple-200"
          >

            {/* FAQ Question Button */}
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-gray-800 transition-colors hover:text-[#7c4fe0]"
              aria-expanded={isOpen}
              onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
            >

              <span>{faq.question}</span>

              {isOpen ? (
                <Minus size={18} className="shrink-0 text-[#7c4fe0]" />
              ) : (
                <Plus size={18} className="shrink-0 text-[#7c4fe0]" />
              )}

            </button>

            {/* FAQ Answer */}
            {isOpen && (
              <div className="border-t border-gray-100 px-6 py-5 text-sm leading-8 text-gray-500">

                {faq.hasLink ? (
                  <>
                    To install sApp, follow the{' '}
                    <Link
                      to="/learn-more"
                      className="font-semibold text-[#7c4fe0] hover:underline"
                    >
                      step-by-step instructions
                    </Link>{' '}
                    in the provided documentation. It covers everything you need to set up and customize the
                    theme effortlessly.
                  </>
                ) : (
                  faq.answer
                )}

              </div>
            )}

          </div>
        );
      })}

    </div>
  </div>
</section>

     {/* 11. Team Experts */}
<section
  id="team"
  className="bg-white py-16 sm:py-20 lg:py-24"
>
  <div className="mx-auto max-w-7xl px-5">

    {/* Section Header */}
    <div className="mx-auto mb-14 max-w-3xl text-center">

      <h2 className="mb-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
        Our Team Experts
      </h2>

      <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#7c4fe0]" />

      <p className="text-base leading-8 text-gray-500 sm:text-lg">
        Meet our dedicated team of experts, bringing years of experience and innovation to
        deliver top-notch solutions for your business.
      </p>

    </div>

    {/* Team Members Grid */}
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

      {TEAM_MEMBERS.map((member) => (
        <div
          key={member.id}
          className="group relative overflow-hidden rounded-2xl bg-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
        >

          {/* Team Member Avatar */}
          <div className="flex justify-center">
            <AvatarPortrait
              rounded="square"
              bg={member.bg}
              shirtColor={member.shirt}
              skinTone={member.skin}
              hairColor={member.hair}
              longHair={member.longHair}
              glasses={member.glasses}
            />
          </div>

          {/* Team Member Overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-5 pb-6 pt-16 text-center text-white">

            <div className="text-lg font-semibold">
              {member.name}
            </div>

            <div className="mt-1 text-sm text-white/80">
              {member.role}
            </div>

          </div>

        </div>
      ))}

    </div>
  </div>
</section>

     {/* 12. Download CTA Banner */}
<section className="relative overflow-hidden bg-gradient-to-br from-[#7c4fe0] via-[#6840dc] to-[#4528dc] py-16 text-white sm:py-20 lg:py-24">

  {/* Background Pattern */}
  <div
    className="pointer-events-none absolute inset-0 opacity-10"
    style={{
      backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
      backgroundSize: '24px 24px',
    }}
  />

  {/* Banner Content */}
  <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">

    <h2 className="mb-6 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
      sApp is available for all devices
    </h2>

    <p className="mx-auto mb-9 max-w-3xl text-base leading-8 text-white/80 sm:text-lg">
      Enjoy the versatility of sApp, designed to seamlessly function on all devices. Whether
      you&apos;re using a smartphone, tablet, or desktop, download the app now and experience
      its powerful features anytime, anywhere!
    </p>

    {/* Download Buttons */}
    <div className="flex justify-center">
      <StoreBadges
        variant="outline"
        onSelectStore={openStoreModal}
      />
    </div>

    {/* Note */}
    <p className="mt-6 text-sm text-white/70">
      * Available on iPhone, iPad and all Android devices
    </p>

  </div>
</section>

     {/* 13. Subscribe Section */}
<section className="relative overflow-hidden bg-white px-5 py-16 sm:py-20 lg:py-24">

  {/* Subtle Dotted World-Map Watermark */}
  <div
    className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
    aria-hidden="true"
  >
    <svg width="760" height="340" viewBox="0 0 760 340" fill="#7c4fe0">
      {Array.from({ length: 18 }).map((_, row) =>
        Array.from({ length: 36 }).map((__, col) => {
          const show =
            (row > 2 && row < 14 && col > 2 && col < 12) ||
            (row > 3 && row < 12 && col > 15 && col < 32);

          if (!show || (row + col) % 2 === 1) return null;

          return (
            <circle
              key={`${row}-${col}`}
              cx={col * 20 + 12}
              cy={row * 18 + 12}
              r="2.4"
            />
          );
        })
      )}
    </svg>
  </div>

  {/* Subscribe Content */}
  <div className="relative z-10 mx-auto max-w-7xl">

    <div className="mx-auto max-w-2xl rounded-3xl bg-white px-6 py-10 text-center shadow-[0_10px_50px_rgba(124,79,224,0.10)] sm:px-10 sm:py-14">

      <h2 className="mb-5 text-3xl font-bold text-gray-900 sm:text-4xl">
        Subscribe to get updates
      </h2>

      <p className="mb-8 text-base leading-8 text-gray-500">
        Stay in the loop! Subscribe now to receive the latest news, updates, and exclusive
        offers from sApp directly to your inbox.
      </p>

      {/* Subscribe Form */}
      <form
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={handleSubscribe}
        noValidate
      >
        <input
          type="email"
          className="min-w-0 flex-1 rounded-full border border-gray-200 px-6 py-4 text-gray-800 outline-none transition focus:border-[#7c4fe0] focus:ring-2 focus:ring-[#7c4fe0]/20"
          placeholder="Email address"
          aria-label="Subscribe email address"
          value={subEmail}
          onChange={(e) => setSubEmail(e.target.value)}
        />

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7c4fe0] to-[#5b35d5] px-8 py-4 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg sm:w-auto"
        >
          Subscribe
          <ArrowRight size={17} />
        </button>
      </form>

      {/* Form Feedback */}
      {subFeedback && (
        <div
          className={`mt-5 text-sm font-medium ${
            subFeedback.type === 'success'
              ? 'text-green-600'
              : 'text-red-500'
          }`}
        >
          {subFeedback.text}
        </div>
      )}

    </div>
  </div>
</section>

      {/* 14. Contact & Footer */}
      <ContactSection showHeader bgClass="bg-soft" />
      <Footer onSelectStore={openStoreModal} />
      <ScrollTopButton />
      <ActionModal modalData={modalData} onClose={() => setModalData(null)} />
    </div>
  );
}
