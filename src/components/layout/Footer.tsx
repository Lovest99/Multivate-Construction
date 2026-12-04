import { Link } from "react-router-dom";
import { SITE_CONFIG } from "../../content/site";
import { SERVICES } from "../../content/services";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] pt-12 pb-24 md:pb-12">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Masvingo HQ */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="Multivate Construction — Home">
              <img
                src={SITE_CONFIG.logoPath}
                alt="Multivate Construction"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-[var(--fs-small)] text-[var(--color-muted)] max-w-[36ch]">
              PRAZ-registered building and civil engineering contractor headquartered in Masvingo,
              delivering residential, commercial, renovation, and civil infrastructure across
              Zimbabwe.
            </p>
            <div className="space-y-1 text-[var(--fs-micro)] font-mono-num text-[var(--color-ink)]">
              <p>PRAZ: {SITE_CONFIG.stats.prazNumber}</p>
              <p>CIFOZ: {SITE_CONFIG.stats.cifozNumber}</p>
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
              Services
            </h2>
            <ul className="space-y-2 text-[var(--fs-small)] text-[var(--color-muted)]">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={s.href} className="hover:text-[var(--color-ink)] underline-offset-4 hover:underline">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/cost-estimator"
                  className="font-medium text-[var(--color-brand)] hover:underline underline-offset-4"
                >
                  60-Second Cost Estimator
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Proof */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
              Company
            </h2>
            <ul className="space-y-2 text-[var(--fs-small)] text-[var(--color-muted)]">
              <li>
                <Link to="/projects" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
                  BOQ & PRAZ Guides
                </Link>
              </li>
              <li>
                <Link to="/credentials" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
                  Credentials
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
                  Contact Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Office & Contact */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[var(--fs-small)] font-semibold text-[var(--color-ink)]">
              Masvingo Office
            </h2>
            <address className="not-italic space-y-2 text-[var(--fs-small)] text-[var(--color-muted)]">
              <p>
                {SITE_CONFIG.addressLine1}
                <br />
                {SITE_CONFIG.addressLine2}
              </p>
              <p className="text-[var(--fs-micro)]">{SITE_CONFIG.hours}</p>
              <p className="pt-1 font-mono-num text-[var(--color-ink)]">
                <a href={`tel:${SITE_CONFIG.phoneTel}`} className="hover:text-[var(--color-brand)]">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="font-mono-num text-[var(--color-ink)]">
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:text-[var(--color-brand)]">
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[var(--color-border)] pt-6 text-[var(--fs-micro)] text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[var(--color-ink)] hover:underline underline-offset-4">
              Terms of Use
            </Link>
            <a
              href="/sitemap.xml"
              className="hover:text-[var(--color-ink)] hover:underline underline-offset-4"
            >
              Sitemap
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
