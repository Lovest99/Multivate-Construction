import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "../../content/site";
import { Button } from "../ui/Button";
import { ScrollProgressBar } from "../ui/ScrollProgressBar";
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
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  // Close mobile menu on route navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  // Subtle elevation shadow only after scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 h-[52px] md:h-[var(--header-h)] border-b border-[var(--color-border)] bg-[var(--color-surface)] transition-shadow duration-[var(--dur-fast)] ${
        scrolled ? "shadow-[var(--shadow-sm)]" : ""
      }`}
    >
      <Container className="flex h-full items-center justify-between gap-8">
        {/* Zone 1: Single clean brand mark */}
        <Link
          to="/"
          className="flex items-center whitespace-nowrap shrink-0"
          aria-label="Multivate Construction — Home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img
            src={SITE_CONFIG.logoPath}
            alt="Multivate Construction"
            className="h-8 md:h-10 w-auto object-contain"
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
            {/* Zone 2: 5 concise single-line text nav links with tactile active rail */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex h-full items-center gap-7"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  location.pathname === item.to ||
                  location.pathname.startsWith(`${item.to}/`);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative flex h-full items-center text-[var(--fs-small)] font-medium whitespace-nowrap shrink-0 transition-colors duration-[var(--dur-fast)] ${
                      isActive
                        ? "text-[var(--color-ink)] font-semibold"
                        : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : "mv-nav-indicator"}
                        transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[var(--color-brand)]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Zone 3: Single primary CTA + mobile drawer toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <Button asChild variant="primary" size="sm" className="hidden sm:inline-flex">
                <Link to="/cost-estimator">Get Cost Range</Link>
              </Button>
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="inline-flex md:hidden items-center justify-center min-h-[40px] min-w-[40px] rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--color-ink)] cursor-pointer hover:border-[var(--color-ink)] transition-colors"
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

      {/* Razor-thin architectural scroll progress rail */}
      {!minimal && <ScrollProgressBar />}

      {/* Smooth mobile navigation disclosure */}
      <AnimatePresence>
        {!minimal && mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
            className="md:hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 shadow-[var(--shadow-md)]"
          >
            <ul className="divide-y divide-[var(--color-border)]/70">
              {NAV_LINKS.map((item) => {
                const isActive =
                  location.pathname === item.to ||
                  location.pathname.startsWith(`${item.to}/`);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between text-[var(--fs-body)] font-medium ${
                        isActive
                          ? "text-[var(--color-brand)] font-semibold"
                          : "text-[var(--color-ink)] hover:text-[var(--color-brand)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="font-mono-num text-[var(--fs-micro)] text-[var(--color-muted)]">
                          Current
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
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
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
