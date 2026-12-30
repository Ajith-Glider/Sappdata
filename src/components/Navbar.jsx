import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';

const logo = "https://theme-land.com/sapp/demo/assets/img/logo/logo.png";

const SEARCH_ITEMS = [
  { label: 'Hero & App Download', target: '/#home' },
  { label: 'What Makes sApp Different? (Features)', target: '/#features' },
  { label: 'How sApp Works', target: '/#how-it-works' },
  { label: 'Simple & Beautiful Interface (Screenshots)', target: '/#screenshots' },
  { label: 'Customer Reviews', target: '/#review' },
  { label: 'Pricing Plans ($49 Basic / $129 Pro)', target: '/#pricing' },
  { label: 'Frequently Asked Questions', target: '/#faq' },
  { label: 'Learn More / Contact Us Page', target: '/learn-more' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavTarget = (target) => {
    setMobileOpen(false);
    setSearchOpen(false);

    if (target.startsWith('/#')) {
      const id = target.slice(2);

      if (location.pathname !== '/') {
        navigate('/');

        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
          });
        }, 120);
      } else {
        document.getElementById(id)?.scrollIntoView({
          behavior: 'smooth',
        });
      }

      return;
    }

    navigate(target);
  };

  const filteredResults = SEARCH_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const navLinkClass = `inline-flex items-center gap-1 text-[15px] font-medium transition-colors duration-300 ${
    scrolled
      ? 'text-[#121117] hover:text-[#7c4fe0]'
      : 'text-white hover:text-white/75'
  }`;

  return (
    <>
      {/* Navbar */}

      <header
        className={`fixed top-0 left-0 z-[1000] w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 py-3 shadow-[0_4px_24px_rgba(18,17,23,0.08)] backdrop-blur-md'
            : 'bg-transparent py-[18px]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5">

          {/* Logo */}

          <Link
            to="/"
            className="inline-flex shrink-0 items-center"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          >
            <img
              src={logo}
              alt="sApp Logo"
              className={`h-10 w-10 object-contain ${
                !scrolled ? 'brightness-0 invert' : ''
              }`}
            />
          </Link>

          {/* Desktop Navigation */}

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary navigation"
          >

            {/* Home Dropdown */}

            <div className="group relative">
              <button
                type="button"
                className={navLinkClass}
                onClick={() => handleNavTarget('/#home')}
              >
                Home
                <ChevronDown size={15} />
              </button>

              <div className="invisible absolute left-0 top-full z-50 mt-3 w-52 translate-y-2 rounded-xl bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

                <button
                  onClick={() => handleNavTarget('/#home')}
                  className="block w-full rounded-lg px-4 py-3 text-left text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                >
                  Home Landing
                </button>

                <button
                  onClick={() => handleNavTarget('/#how-it-works')}
                  className="block w-full rounded-lg px-4 py-3 text-left text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                >
                  How It Works
                </button>

                <button
                  onClick={() => handleNavTarget('/#review')}
                  className="block w-full rounded-lg px-4 py-3 text-left text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                >
                  Reviews
                </button>

              </div>
            </div>

            {/* Features */}

            <button
              onClick={() => handleNavTarget('/#features')}
              className={navLinkClass}
            >
              Features
            </button>

            {/* Pages Dropdown */}

            <div className="group relative">
              <button
                type="button"
                className={navLinkClass}
                onClick={() => handleNavTarget('/learn-more')}
              >
                Pages
                <ChevronDown size={15} />
              </button>

              <div className="invisible absolute left-0 top-full z-50 mt-3 w-52 translate-y-2 rounded-xl bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

                <Link
                  to="/learn-more"
                  className="block rounded-lg px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                >
                  Learn More / Contact
                </Link>

                <button
                  onClick={() => handleNavTarget('/#faq')}
                  className="block w-full rounded-lg px-4 py-3 text-left text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                >
                  FAQ
                </button>

                <button
                  onClick={() => handleNavTarget('/#team')}
                  className="block w-full rounded-lg px-4 py-3 text-left text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                >
                  Team Experts
                </button>

              </div>
            </div>

            {/* Screenshots */}

            <button
              onClick={() => handleNavTarget('/#screenshots')}
              className={navLinkClass}
            >
              Screenshots
            </button>

            {/* Pricing */}

            <button
              onClick={() => handleNavTarget('/#pricing')}
              className={navLinkClass}
            >
              Pricing
            </button>

            {/* Contact */}

            <Link
              to="/learn-more"
              className={`${navLinkClass} ${
                location.pathname === '/learn-more' ||
                location.pathname === '/contact'
                  ? 'text-[#7c4fe0]'
                  : ''
              }`}
            >
              Contact
            </Link>

          </nav>

          {/* Navbar Actions */}

          <div className="flex shrink-0 items-center gap-3">

            {/* Search Button */}

            <button
              type="button"
              aria-label="Open search"
              onClick={() => setSearchOpen(true)}
              className={`rounded-full p-2 transition-colors ${
                scrolled
                  ? 'text-gray-800 hover:bg-purple-50 hover:text-purple-600'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Search size={20} />
            </button>

            {/* Mobile Menu Button */}

            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className={`rounded-lg p-2 lg:hidden ${
                scrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              <Menu size={23} />
            </button>

          </div>
        </div>
      </header>

      {/* Mobile Drawer */}

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[1100] bg-black/50"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="ml-auto flex h-full w-[300px] max-w-[85%] flex-col bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Drawer Header */}

            <div className="mb-8 flex items-center justify-between">

              <img
                src={logo}
                alt="sApp Logo"
                className="h-9 w-9 object-contain"
              />

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="rounded-full bg-gray-100 p-2 text-gray-700 hover:bg-purple-100"
              >
                <X size={19} />
              </button>

            </div>

            {/* Drawer Links */}

            <div className="flex flex-col gap-1">

              {[
                ['Home', '/#home'],
                ['Features', '/#features'],
                ['Screenshots', '/#screenshots'],
                ['Pricing', '/#pricing'],
                ['FAQ', '/#faq'],
                ['Learn More / Contact Us', '/learn-more'],
              ].map(([label, target]) => (
                <button
                  key={target}
                  onClick={() => handleNavTarget(target)}
                  className="rounded-lg px-4 py-3 text-left text-[15px] font-medium text-gray-700 transition-colors hover:bg-purple-50 hover:text-purple-600"
                >
                  {label}
                </button>
              ))}

            </div>
          </div>
        </div>
      )}

      {/* Search Modal */}

      {searchOpen && (
        <div
          className="fixed inset-0 z-[1200] flex items-start justify-center bg-black/60 px-4 pt-24"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="relative w-full max-w-xl rounded-2xl bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close Button */}

            <button
              type="button"
              aria-label="Close search"
              onClick={() => setSearchOpen(false)}
              className="absolute right-4 top-4 rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-purple-100 hover:text-purple-600"
            >
              <X size={18} />
            </button>

            <h3 className="mb-4 text-xl font-semibold text-gray-900">
              Quick Search
            </h3>

            {/* Search Input */}

            <input
              type="text"
              placeholder="Search sections, features, pricing, or Contact..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
            />

            {/* Search Results */}

            <div className="mt-4 flex max-h-72 flex-col gap-2 overflow-y-auto">

              {filteredResults.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleNavTarget(item.target)}
                  className="rounded-lg bg-[#f6f9fe] px-4 py-3 text-left text-sm font-medium text-gray-800 transition-colors hover:bg-purple-100 hover:text-purple-700"
                >
                  {item.label}
                </button>
              ))}

              {filteredResults.length === 0 && (
                <p className="px-2 py-3 text-sm text-gray-500">
                  No matching sections found.
                </p>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  );
}