import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Facebook, Github, Linkedin, Twitter } from 'lucide-react';
import { SAppLogo } from './SAppLogo';
import { StoreBadges } from './StoreBadges';

export function Footer({ onSelectStore }) {
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const linkClass =
    'block py-1 text-sm text-gray-400 transition hover:translate-x-1 hover:text-white';

  const headingClass =
    'mb-5 text-base font-semibold text-white';

  return (
    <footer className="bg-[#171526] px-5 pt-16 text-white sm:pt-20">

      <div className="mx-auto max-w-7xl">

        {/* Footer Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* Brand & Social Links */}
          <div>

            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <SAppLogo variant="gradient" size={42} />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              The Next-Level Solutions for Landing Pages. Perfect Touch Enhances your Business.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">

              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-300 transition hover:bg-[#7c4fe0] hover:text-white"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>

              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-300 transition hover:bg-[#7c4fe0] hover:text-white"
                aria-label="X"
              >
                <Twitter size={16} />
              </a>

              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-300 transition hover:bg-[#7c4fe0] hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>

              <a
                href="#github"
                onClick={(e) => e.preventDefault()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-300 transition hover:bg-[#7c4fe0] hover:text-white"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>

            </div>
          </div>

          {/* Useful Links */}
          <div>

            <h5 className={headingClass}>Useful Links</h5>

            <ul className="space-y-2">

              <li>
                <Link to="/" className={linkClass}>
                  Home
                </Link>
              </li>

              <li>
                <a
                  href="/#features"
                  className={linkClass}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('features');
                  }}
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="/#how-it-works"
                  className={linkClass}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('how-it-works');
                  }}
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="/#screenshots"
                  className={linkClass}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('screenshots');
                  }}
                >
                  Blog
                </a>
              </li>

              <li>
                <Link to="/learn-more" className={linkClass}>
                  Contact
                </Link>
              </li>

            </ul>
          </div>

          {/* Product Help */}
          <div>

            <h5 className={headingClass}>Product Help</h5>

            <ul className="space-y-2">

              <li>
                <a
                  href="/#faq"
                  className={linkClass}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo('faq');
                  }}
                >
                  FAQ
                </a>
              </li>

              <li>
                <Link to="/learn-more" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link to="/learn-more" className={linkClass}>
                  Support
                </Link>
              </li>

              <li>
                <Link to="/learn-more" className={linkClass}>
                  Terms &amp; Conditions
                </Link>
              </li>

              <li>
                <Link to="/learn-more" className={linkClass}>
                  Contact
                </Link>
              </li>

            </ul>
          </div>

          {/* Download */}
          <div>

            <h5 className={headingClass}>Download</h5>

            <div className="flex flex-col gap-3">
              <StoreBadges
                variant="dark"
                onSelectStore={onSelectStore}
              />
            </div>

          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-sm text-gray-400">
            &copy; 2020-2026 sApp | All rights reserved.
          </p>

          <p className="text-sm text-gray-400">
            Made with <span className="text-red-400">&hearts;</span> By{' '}
            <span className="font-semibold text-white">Aju &amp; sApp</span>
          </p>

        </div>

      </div>
    </footer>
  );
}