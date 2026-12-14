import { MotionConfig } from 'framer-motion';
import { ErrorBoundary } from 'react-error-boundary';
import { Analytics } from '@vercel/analytics/react';
import Navigation from './components/navigation';
import Hero from './components/sections/Hero';
import Statement from './components/sections/Statement';
import UseCases from './components/sections/UseCases';
import WhyMe from './components/sections/WhyMe';
import Proof from './components/sections/Proof';
import Backdrop from './components/fx/Backdrop';
import Work from './components/Projects/Work';
import Services from './components/sections/Services';
import HowIWork from './components/sections/HowIWork';
import Testimonials from './components/sections/Testimonials';
import About from './components/sections/About';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import MobileCTA from './components/ui/MobileCTA';
import ErrorFallback from './components/ui/ErrorFallback';
import { useLenis } from './hooks/useLenis';

/**
 * Page order follows the buyer's questions:
 * what do you do (hero) → can you do it (work) → how do I buy it (services)
 * → how does it run (process) → do others trust you (clients) → who are you
 * (about) → objections (FAQ) → next step (contact).
 */
function App() {
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Backdrop />
      <Navigation />
      <main id="main">
        <Hero />
        <ErrorBoundary FallbackComponent={ErrorFallback}>
          <Statement />
          <UseCases />
          <Work />
          <Proof />
          <WhyMe />
          <Services />
          <HowIWork />
          <Testimonials />
          <About />
          <FAQ />
          <Contact />
        </ErrorBoundary>
      </main>
      <Footer />
      <MobileCTA />
      <Analytics />
    </MotionConfig>
  );
}

export default App;
