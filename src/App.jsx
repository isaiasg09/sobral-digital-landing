import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MessageCircle, Menu, X } from 'lucide-react';
import { buildWhatsAppUrl } from './config';
import { useContent } from './content/pt';
import { InteractiveLogo } from './components/InteractiveLogo';
import { Hero } from './components/Hero';
import { ProblemAuthority } from './components/ProblemAuthority';
import { AnatomySection } from './components/AnatomySection';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { FastTrackProcess } from './components/FastTrackProcess';
import { FAQSection } from './components/FAQSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';

export function App() {
  const { brand, nav } = useContent();
  const [activeView, setActiveView] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleNavigateView = useCallback((viewId) => {
    setMobileMenuOpen(false);
    setActiveView(viewId);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const ease = [0.22, 1, 0.36, 1];
  const viewMotionVariants = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 8 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
    exit: { opacity: 0, transition: { duration: 0.15, ease } }
  };

  return (
    <div className="relative min-h-[100dvh] bg-obsidian text-fg overflow-x-hidden">
      {/* Skip to Main Content for Keyboard Accessibility */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[10px] focus:px-4 focus:py-2 focus:bg-surface-elevated focus:text-fg focus:outline-none focus:ring-2 focus:ring-accent"
      >
        {nav.skipToContent}
      </a>

      <header className="fixed top-0 left-0 right-0 z-30 bg-obsidian/85 backdrop-blur-md border-b border-hairline/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Navegação principal"
            className="flex items-center justify-between gap-4 h-16"
          >
            <button
              type="button"
              onClick={() => handleNavigateView('home')}
              className="inline-flex items-center gap-3 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer shrink-0"
            >
              <InteractiveLogo size={28} />
              <span className="text-base font-medium text-fg leading-none">{brand.name}</span>
            </button>

            <div role="tablist" aria-label="Áreas do site" className="hidden md:flex items-center gap-1">
              {nav.views.map((view) => {
                const isCurrent = activeView === view.id;
                return (
                  <button
                    key={view.id}
                    role="tab"
                    type="button"
                    aria-selected={isCurrent}
                    onClick={() => handleNavigateView(view.id)}
                    className={`h-9 px-3 rounded-[10px] text-sm whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isCurrent
                        ? 'bg-surface-elevated text-fg shadow-inner-glint'
                        : 'text-fg-muted hover:text-fg'
                    }`}
                  >
                    {view.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 h-9 px-4 rounded-[10px] bg-accent hover:bg-accent-strong text-accent-ink text-sm font-medium shadow-inner-glint transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian shrink-0"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>{nav.ctaLabel}</span>
              </a>

              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden w-9 h-9 rounded-[10px] border border-hairline/10 flex items-center justify-center text-fg-muted hover:text-fg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" strokeWidth={1.5} />
                ) : (
                  <Menu className="w-4 h-4" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease }}
                className="md:hidden pb-3 flex flex-col gap-1"
              >
                {nav.views.map((view) => {
                  const isCurrent = activeView === view.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => handleNavigateView(view.id)}
                      className={`w-full text-left h-11 px-3 rounded-[10px] text-[15px] transition-colors cursor-pointer ${
                        isCurrent ? 'bg-surface-elevated text-fg' : 'text-fg-muted hover:text-fg'
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Multi-View Main Content Area with Blur-Reveal Spring Transitions */}
      <main id="conteudo-principal" className="relative z-10">
        <AnimatePresence mode="wait">
          {activeView === 'home' && (
            <motion.div
              key="view-home"
              variants={viewMotionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <Hero
                onNavigatePortfolio={() => handleNavigateView('portfolio')}
              />
              <ProblemAuthority />
              <AnatomySection />
              <PortfolioShowcase
                onNavigateFullPortfolio={() => handleNavigateView('portfolio')}
                isFullPage={false}
              />
              <FastTrackProcess />
              <FAQSection />
            </motion.div>
          )}

          {activeView === 'portfolio' && (
            <motion.div
              key="view-portfolio"
              variants={viewMotionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <PortfolioShowcase
                isFullPage={true}
              />
              <AnatomySection />
              <FastTrackProcess />
            </motion.div>
          )}

          {activeView === 'process' && (
            <motion.div
              key="view-process"
              variants={viewMotionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="pt-16"
            >
              <FastTrackProcess />
              <AnatomySection />
              <FAQSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer & Floating WhatsApp Concierge */}
      <Footer
        onNavigateView={handleNavigateView}
      />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
