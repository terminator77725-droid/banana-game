import { useState } from 'react';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { BonusSection } from './components/BonusSection';
import { Footer } from './components/Footer';
import { CookieConsent } from './components/CookieConsent';
import { FloatingCTA } from './components/FloatingCTA';

export default function App() {
  const [showFloatingCTA, setShowFloatingCTA] = useState(false);

  // Show floating CTA after scrolling
  const handleScroll = () => {
    if (window.scrollY > 800 && !showFloatingCTA) {
      setShowFloatingCTA(true);
    } else if (window.scrollY <= 800 && showFloatingCTA) {
      setShowFloatingCTA(false);
    }
  };

  // Add scroll listener
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-indigo-900">
      <Hero />
      <BonusSection />
      <Features />
      <Footer />
      <CookieConsent />
      {showFloatingCTA && <FloatingCTA />}
    </div>
  );
}