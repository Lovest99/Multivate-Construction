import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "../../content/site";
import { SERVICES } from "../../content/services";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[var(--color-ink)] text-[#F7F4EE] pt-14 pb-24 md:pb-12">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Masvingo HQ */}
          <div className="md:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-flex items-center rounded-[var(--radius-md)] bg-white px-4 py-2.5 shadow-[var(--shadow-sm)]"
              aria-label="Multivate Construction — Home"
            >
              <img
                src={SITE_CONFIG.logoPath}
                alt="Multivate Construction"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-[var(--fs-small)] text-[#B8B2A8] max-w-[36ch] leading-[var(--lh-body)]">
              PRAZ-registered building and civil engineering contractor headquartered in Masvingo,
              delivering residential, commercial, renovation, and civil infrastructure across
              Zimbabwe.
            </p>
            <div className="space-y-1 border-t border-white/12 pt-4 text-[var(--fs-micro)] font-mono-num text-[#F7F4EE]">
              <p>PRAZ: {SITE_CONFIG.stats.prazNumber}</p>
              <p>CIFOZ: {SITE_CONFIG.stats.cifozNumber}</p>
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[var(--fs-small)] font-semibold text-white">
              Services
            </h2>
            <ul className="space-y-2.5 text-[var(--fs-small)] text-[#B8B2A8]">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={s.href}
                    className="hover:text-white underline-offset-4 hover:underline transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/cost-estimator"
                  className="inline-flex items-center gap-1 font-semibold text-[#F06A42] hover:underline underline-offset-4"
                >
                  <span>60-Second Cost Estimator</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Proof */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-[var(--fs-small)] font-semibold text-white">
              Company
            </h2>
            <ul className="space-y-2.5 text-[var(--fs-small)] text-[#B8B2A8]">
              <li>
                <Link to="/projects" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  BOQ & PRAZ Guides
                </Link>
              </li>
              <li>
                <Link to="/credentials" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  Credentials
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  Contact Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Office & Contact */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[var(--fs-small)] font-semibold text-white">
              Masvingo Head Office
            </h2>
            <address className="not-italic space-y-2 text-[var(--fs-small)] text-[#B8B2A8]">
              <p>
                {SITE_CONFIG.addressLine1}
                <br />
                {SITE_CONFIG.addressLine2}
              </p>
              <p className="text-[var(--fs-micro)]">{SITE_CONFIG.hours}</p>
              <p className="pt-1 font-mono-num text-white">
                <a href={`tel:${SITE_CONFIG.phoneTel}`} className="hover:text-[#F06A42] transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="font-mono-num text-white">
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:text-[#F06A42] transition-colors">
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-6 text-[var(--fs-micro)] text-[#B8B2A8] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.</p>
            <span className="hidden sm:inline text-white/25" aria-hidden="true">·</span>
            <p className="inline-flex items-center gap-1.5 text-[#D5CFC6]">
              <span>Made with</span>
              <span role="img" aria-label="love" className="text-[13px] leading-none">
                ❤️
              </span>
              <span>
                by <span className="font-semibold text-white">Bright Cheteni</span>
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-white hover:underline underline-offset-4 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white hover:underline underline-offset-4 transition-colors">
              Terms of Use
            </Link>
            <a
              href="/sitemap.xml"
              className="hover:text-white hover:underline underline-offset-4 transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
