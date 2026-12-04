import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { StickyMobileBar } from "./components/layout/StickyMobileBar";
import { Container } from "./components/layout/Container";
import { Button } from "./components/ui/Button";
import { LocalBusinessJsonLd } from "./components/seo/JsonLd";
import { captureUtmFromLocation } from "./lib/analytics/track";
import { HomePage } from "./pages/HomePage";
import { ServicesIndexPage } from "./pages/ServicesIndexPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { ProjectsIndexPage } from "./pages/ProjectsIndexPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { CostEstimatorPage } from "./pages/CostEstimatorPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { MagnetLandingPage } from "./pages/MagnetLandingPage";
import { CredentialsPage } from "./pages/CredentialsPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { ThankYouPage } from "./pages/ThankYouPage";
import { PrivacyPage, TermsPage } from "./pages/LegalPage";

function ScrollAndUtmManager() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    captureUtmFromLocation();
  }, [pathname, search]);
  return null;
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
