import { Link } from "react-router-dom";
import { FEATURE_FLAGS } from "../../config/featureFlags.js";
import { assetUrl } from "../../utils/assetUrl.js";

// Add official IPSO social URLs here when ready (leave href empty until published).
const SOCIAL_LINKS = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/innovative-pharmaceutical-services-organisation-ipso/home/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    id: "x",
    label: "X (Twitter)",
    href: "",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
];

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
                src={assetUrl("/logos/ipso-navbar-logo.svg")}
                alt="IPSO — Innovative Pharmaceutical Services Organisation"
                className="h-8 w-auto object-contain"
              />
            </Link>

            <p className="text-[#D4E8D9] max-w-md">
              The credible collective voice of India’s Contract Research,
              Development and Manufacturing (CRDMO) industry.
            </p>

            <p className="text-[#B9D2BF]">
              Registered under the Telangana Societies Registration Act, 2001
              (Reg. No. 1138 of 2025)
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

          {/* Column 4: Secretariat & Social Links */}
          <div className="lg:col-span-3 space-y-2.5 font-technical">
            <h3 className="font-semibold text-white">Secretariat</h3>
            <a
              href="mailto:director@ipso.in"
              className="inline-block text-sm font-medium text-white hover:text-[#FBC8B4] transition-colors underline underline-offset-4 decoration-white/30"
            >
              director@ipso.in
            </a>
            <p className="text-[#D4E8D9]">
              #347, 3rd Floor, ALT.F Coworking, Mayur Marg, Begumpet, Hyderabad
              500016
            </p>

            <div className="pt-2">
              <span className="block text-xs font-medium uppercase tracking-wider text-[#B9D2BF] mb-2.5">
                Follow IPSO
              </span>
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((item) => {
                  const hasUrl = Boolean(item.href);
                  return (
                    <a
                      key={item.id}
                      href={hasUrl ? item.href : "#"}
                      target={hasUrl ? "_blank" : undefined}
                      rel={hasUrl ? "noopener noreferrer" : undefined}
                      onClick={hasUrl ? undefined : (e) => e.preventDefault()}
                      aria-label={
                        hasUrl
                          ? `IPSO on ${item.label}`
                          : `${item.label} (link coming soon)`
                      }
                      title={
                        hasUrl ? item.label : `${item.label} — link coming soon`
                      }
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#F26522] border border-white/15 hover:border-[#F26522] text-[#D4E8D9] hover:text-white transition-all duration-200 inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {item.icon}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="mt-10 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B9D2BF] font-technical text-center sm:text-left">
          <span>
            © 2026 IPSO - Innovative Pharmaceutical Services Organisation
          </span>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              to="/about#governance"
              className="hover:text-white transition-colors"
            >
              Governance
            </Link>
            <a
              href="#privacy-policy"
              onClick={(e) => e.preventDefault()}
              aria-label="Privacy Policy (coming soon)"
              title="Privacy Policy — coming soon"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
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
