import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "../../content/site";
import { Button } from "../ui/Button";
import { Container } from "./Container";

const NAV_LINKS = [
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Resources", to: "/resources" },
  { label: "Credentials", to: "/credentials" },
  { label: "Contact", to: "/contact" },
] as const;

export function Header({ minimal = false }: { minimal?: boolean }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-30 h-[var(--header-h)] border-b border-[var(--color-border)] bg-[var(--color-surface)]">
      <Container className="flex h-full items-center justify-between gap-8">
        {/* Zone 1: Single clean brand mark */}
        <Link
          to="/"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2"
          aria-label="Multivate Construction — Home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img
            src={SITE_CONFIG.logoPath}
            alt="Multivate Construction"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {minimal ? (
          <Link
            to="/"
            className="text-[var(--fs-small)] font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
          >
            Back to Home
          </Link>
        ) : (
          <>
            {/* Zone 2: 5 concise single-line text nav links */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  location.pathname === item.to ||
                  location.pathname.startsWith(`${item.to}/`);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`text-[var(--fs-small)] font-medium whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-[var(--dur-fast)] ${
                      isActive
                        ? "text-[var(--color-ink)] underline decoration-[var(--color-brand)] decoration-2"
                        : "text-[var(--color-muted)] hover:text-[var(--color-ink)] hover:underline"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Single primary CTA + mobile drawer button */}
            <div className="flex items-center gap-3 shrink-0">
              <Button asChild variant="primary" size="sm" className="hidden sm:inline-flex">
                <Link to="/cost-estimator">Get Cost Range</Link>
              </Button>
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="inline-flex md:hidden items-center justify-center min-h-[44px] min-w-[44px] rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--color-ink)] cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </>
        )}
      </Container>

      {/* Mobile navigation disclosure */}
      {!minimal && mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 shadow-[var(--shadow-md)]"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-[var(--fs-body)] font-medium text-[var(--color-ink)] hover:text-[var(--color-brand)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-[var(--fs-body)] font-medium text-[var(--color-ink)] hover:text-[var(--color-brand)]"
              >
                About Multivate
              </Link>
            </li>
          </ul>
          <div className="mt-4 pt-3 border-t border-[var(--color-border)]">
            <Button asChild variant="primary" size="md" fullWidth>
              <Link to="/cost-estimator" onClick={() => setMobileMenuOpen(false)}>
                Get 60-Second Cost Range
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
