import { Link } from 'react-router-dom';
import { FEATURE_FLAGS } from '../../config/featureFlags.js';
import { assetUrl } from '../../utils/assetUrl.js';

export function Footer() {
  return (
    <footer className="bg-[#164422] text-[#D4E8D9]">
      {/* Two-tone IPSO brand ribbon */}
      <div
        className="h-1.5 w-full bg-[linear-gradient(90deg,#F26522_0%_30%,#1E5F2F_30%_100%)]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-7 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Identity & Registration */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              to="/"
              className="inline-block bg-white rounded-xl px-3.5 py-2.5 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="IPSO Home"
            >
              <img
                src={assetUrl('/logos/ipso-navbar-logo.svg')}
                alt="IPSO — Innovative Pharmaceutical Services Organisation"
                className="h-8 w-auto object-contain"
              />
            </Link>

            <p className="text-[#D4E8D9] max-w-md">
              The credible collective voice of India’s Contract Research, Development and
              Manufacturing (CRDMO) industry.
            </p>

            <p className="text-[#B9D2BF]">
              Registered under the Telangana Societies Registration Act, 2001 (Reg. No. 1138 of 2025)
            </p>
          </div>

          {/* Columns 2 & 3: Organisation + Our work (1 row on mobile, wraps 1-by-1 if space is insufficient) */}
          <div className="lg:col-span-4 grid grid-cols-[repeat(auto-fit,minmax(145px,1fr))] gap-6 sm:gap-8">
            <div className="space-y-3">
              <h3 className="font-semibold text-white">Organisation</h3>
              <ul className="space-y-1.5 text-sm font-technical">
                <li>
                  <Link
                    to="/about"
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    About IPSO
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about#leadership"
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    Leadership
                  </Link>
                </li>
                <li>
                  <Link
                    to="/membership"
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    Membership
                  </Link>
                </li>
                <li>
                  <Link
                    to="/events"
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    Events
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-white">Our work</h3>
              <ul className="space-y-1.5 text-sm font-technical">
                {FEATURE_FLAGS.showFocusAreasPage && (
                  <li>
                    <Link
                      to="/focus-areas"
                      className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                    >
                      Focus Areas
                    </Link>
                  </li>
                )}
                <li>
                  <Link
                    to="/insights#policy"
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    Policy engagement
                  </Link>
                </li>
                <li>
                  <Link
                    to="/insights#publications"
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    Publications
                  </Link>
                </li>
                <li>
                  <Link
                    to="/insights#news"
                    className="inline-block py-0.5 text-[#D4E8D9] hover:text-white transition-colors"
                  >
                    News
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: Secretariat */}
          <div className="lg:col-span-3 space-y-2.5 font-technical">
            <h3 className="font-semibold text-white">Secretariat</h3>
            <a
              href="mailto:director@ipso.in"
              className="inline-block text-sm font-medium text-white hover:text-[#FBC8B4] transition-colors underline underline-offset-4 decoration-white/30"
            >
              director@ipso.in
            </a>
            <p className="text-[#D4E8D9]">
              #347, 3rd Floor, ALT.F Coworking, Mayur Marg, Begumpet, Hyderabad 500016
            </p>
            <p className="text-[#B9D2BF]">
              We aim to respond within three working days.
            </p>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="mt-10 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B9D2BF] font-technical text-center sm:text-left">
          <span>© 2026 IPSO — Innovative Pharmaceutical Services Organisation</span>
          <div className="flex items-center gap-5">
            <Link to="/about#governance" className="hover:text-white transition-colors">
              Governance
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
