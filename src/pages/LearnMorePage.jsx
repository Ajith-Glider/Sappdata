import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink, MapPin } from 'lucide-react';
import { ActionModal } from '../components/ActionModal';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { ScrollTopButton } from '../components/ScrollTopButton';
import { CONTACT_DETAILS } from '../data/sappData';

export function LearnMorePage() {
  const [zoom, setZoom] = useState(1);
  const [modalData, setModalData] = useState(null);

  const openStoreModal = (store) => {
    setModalData({
      badge: store,
      title: `Download sApp on ${store}`,
      description: `Enter your email to get the direct ${store} install link and early-access release notes.`,
      ctaLabel: `Send ${store} Link`,
    });
  };

  return (
    <div>
      <Navbar />

      {/* 1. Breadcrumb Header Banner */}
      <section className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#4528dc] to-[#7c4fe0] px-5 py-16 text-white sm:min-h-[300px]">

        {/* Background Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl text-center">

          <h1 className="mb-5 text-4xl font-bold sm:text-5xl">
            Contact Us
          </h1>

          <nav
            className="flex items-center justify-center gap-2 text-sm text-white/80"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>

            <ChevronRight size={15} />

            <span>Pages</span>

            <ChevronRight size={15} />

            <span className="font-semibold text-white">
              Contact
            </span>
          </nav>

        </div>
      </section>

      {/* 2. Contact Section */}
      <ContactSection showHeader={false} bgClass="bg-white" />

      {/* 3. Interactive Map Section */}
      <section
        className="relative h-[420px] overflow-hidden bg-[#eef2f8]"
        aria-label="Office location map"
      >

        {/* Map Information Card */}
        <div className="absolute left-5 top-5 z-20 w-[calc(100%-40px)] max-w-xs rounded-xl bg-white p-5 shadow-xl sm:left-8 sm:top-8">

          <h4 className="mb-2 text-lg font-bold text-gray-900">
            sApp HQ
          </h4>

          <p className="mb-3 text-sm leading-6 text-gray-500">
            {CONTACT_DETAILS.address}
          </p>

          <a
            href="https://maps.google.com/?q=912+Park+Ave,+Ketchikan,+Alaska+99901"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#7c4fe0] hover:underline"
          >
            View larger map
            <ExternalLink size={13} />
          </a>

        </div>

        {/* Map Zoom Controls */}
        <div
          className="absolute right-5 top-5 z-20 flex flex-col overflow-hidden rounded-lg bg-white shadow-lg sm:right-8 sm:top-8"
          aria-label="Map zoom controls"
        >

          <button
            type="button"
            aria-label="Zoom in"
            className="flex h-10 w-10 items-center justify-center border-b border-gray-200 text-2xl text-gray-700 transition hover:bg-gray-100"
            onClick={() =>
              setZoom((z) => Math.min(1.4, +(z + 0.15).toFixed(2)))
            }
          >
            +
          </button>

          <button
            type="button"
            aria-label="Zoom out"
            className="flex h-10 w-10 items-center justify-center text-2xl text-gray-700 transition hover:bg-gray-100"
            onClick={() =>
              setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)))
            }
          >
            &minus;
          </button>

        </div>

        {/* Vector Street Map */}
        <div
          className="relative h-full w-full transition-transform duration-300"
          style={{ transform: `scale(${zoom})` }}
        >

          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1440 420"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <rect width="1440" height="420" fill="#eef2f8" />

            {/* Park & Water Regions */}
            <path
              d="M0 300 Q360 250 720 315 T1440 280 L1440 420 L0 420 Z"
              fill="#cde3fa"
            />

            <rect x="860" y="65" width="210" height="120" rx="16" fill="#d9f0df" />

            <rect x="240" y="95" width="175" height="95" rx="12" fill="#e1f3e5" />

            {/* City Roads */}
            <g stroke="#ffffff" strokeWidth="14" strokeLinecap="round">
              <line x1="0" y1="110" x2="1440" y2="145" />
              <line x1="0" y1="225" x2="1440" y2="195" />
              <line x1="460" y1="0" x2="420" y2="420" />
              <line x1="740" y1="0" x2="770" y2="420" />
              <line x1="1080" y1="0" x2="1040" y2="420" />
            </g>

            <g stroke="#d5dde9" strokeWidth="4">
              <line x1="180" y1="0" x2="210" y2="420" />
              <line x1="590" y1="0" x2="610" y2="420" />
              <line x1="910" y1="0" x2="890" y2="420" />
              <line x1="0" y1="52" x2="1440" y2="75" />
            </g>

            {/* Street Labels */}
            <text x="580" y="128" fill="#64748b" fontSize="13" fontWeight="500">
              Park Avenue
            </text>

            <text x="790" y="218" fill="#64748b" fontSize="13" fontWeight="500">
              Theatre Street
            </text>

          </svg>

          {/* Center Map Pin */}
          <div className="absolute left-[51%] top-[44%] flex -translate-x-1/2 -translate-y-full flex-col items-center">

            <div className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#4528dc] to-[#7c4fe0] text-white shadow-[0_10px_24px_rgba(69,40,220,0.38)]">

              <MapPin size={20} />

            </div>

            <div className="mt-1 h-1.5 w-3.5 rounded-full bg-black/25" />

          </div>

        </div>
      </section>

      {/* 4. Shared Footer */}
      <Footer onSelectStore={openStoreModal} />

      <ScrollTopButton />

      <ActionModal
        modalData={modalData}
        onClose={() => setModalData(null)}
      />

    </div>
  );
}