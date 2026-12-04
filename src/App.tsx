import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { StickyMobileBar } from "./components/layout/StickyMobileBar";
import { Container } from "./components/layout/Container";
import { Button } from "./components/ui/Button";
import { LocalBusinessJsonLd } from "./components/seo/JsonLd";
import { captureUtmFromLocation } from "./lib/analytics/track";
// HomePage stays eager for zero-latency LCP; secondary routes are code-split
import { HomePage } from "./pages/HomePage";

const ServicesIndexPage = lazy(() =>
  import("./pages/ServicesIndexPage").then((m) => ({ default: m.ServicesIndexPage }))
);
const ServiceDetailPage = lazy(() =>
  import("./pages/ServiceDetailPage").then((m) => ({ default: m.ServiceDetailPage }))
);
const ProjectsIndexPage = lazy(() =>
  import("./pages/ProjectsIndexPage").then((m) => ({ default: m.ProjectsIndexPage }))
);
const ProjectDetailPage = lazy(() =>
  import("./pages/ProjectDetailPage").then((m) => ({ default: m.ProjectDetailPage }))
);
const CostEstimatorPage = lazy(() =>
  import("./pages/CostEstimatorPage").then((m) => ({ default: m.CostEstimatorPage }))
);
const ResourcesPage = lazy(() =>
  import("./pages/ResourcesPage").then((m) => ({ default: m.ResourcesPage }))
);
const MagnetLandingPage = lazy(() =>
  import("./pages/MagnetLandingPage").then((m) => ({ default: m.MagnetLandingPage }))
);
const CredentialsPage = lazy(() =>
  import("./pages/CredentialsPage").then((m) => ({ default: m.CredentialsPage }))
);
const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);
const ThankYouPage = lazy(() =>
  import("./pages/ThankYouPage").then((m) => ({ default: m.ThankYouPage }))
);
const PrivacyPage = lazy(() =>
  import("./pages/LegalPage").then((m) => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import("./pages/LegalPage").then((m) => ({ default: m.TermsPage }))
);

function ScrollAndUtmManager() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    captureUtmFromLocation();
  }, [pathname, search]);
  return null;
}

function RouteFallback() {
  return (
    <section aria-busy="true" aria-label="Loading page" className="py-12 sm:py-16">
      <Container>
        <div className="space-y-4 max-w-2xl">
          <div className="h-3 w-32 rounded-[2px] bg-[var(--color-border)]" />
          <div className="h-10 w-3/4 rounded-[2px] bg-[var(--color-border)]" />
          <div className="h-4 w-full rounded-[2px] bg-[var(--color-paper-deep)]" />
        </div>
      </Container>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="py-16">
      <Container narrow>
        <p className="font-mono-num text-[var(--fs-small)] font-semibold text-[var(--color-brand)]">
          404
        </p>
        <h1 className="mt-2 text-[length:var(--fs-h1)] font-bold text-[var(--color-ink)]">
          Page not found
        </h1>
        <p className="mt-3 text-[var(--fs-body)] text-[var(--color-muted)]">
          The link you followed may have moved. Use our 60-second cost estimator or return to the
          homepage.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="primary">
            <Link to="/cost-estimator">Get 60-Second Cost Range</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}

function AppShell() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const isStandaloneEstimator = location.pathname.startsWith("/cost-estimator");

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <LocalBusinessJsonLd />
      <ScrollAndUtmManager />

      <Header minimal={isStandaloneEstimator} />

      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <motion.div
            key={location.pathname}
            initial={shouldReduceMotion ? false : { opacity: 0.01 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.14, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesIndexPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/projects" element={<ProjectsIndexPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/cost-estimator" element={<CostEstimatorPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route
                path="/resources/boq-teardown"
                element={<MagnetLandingPage magnetId="boq-teardown" />}
              />
              <Route
                path="/resources/praz-tender-checklist"
                element={<MagnetLandingPage magnetId="praz-checklist" />}
              />
              <Route path="/credentials" element={<CredentialsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/thank-you/:magnet" element={<ThankYouPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </Suspense>
      </main>

      {!isStandaloneEstimator && <Footer />}
      <StickyMobileBar />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
