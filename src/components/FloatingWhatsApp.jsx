import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion
} from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useContent } from '../content/pt';

export function FloatingWhatsApp() {
  const { floatingWhatsApp } = useContent();
  const [isVisible, setIsVisible] = useState(false);
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (typeof window === 'undefined') return;
    const threshold = Math.min(window.innerHeight * 0.65, 520);
    setIsVisible(latest > threshold);
  });

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{
            bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
            right: 'calc(1.25rem + env(safe-area-inset-right, 0px))'
          }}
          className="fixed z-40"
        >
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={floatingWhatsApp.ariaLabel}
            className="inline-flex items-center gap-2 h-12 px-5 rounded-full bg-accent hover:bg-accent-strong text-accent-ink font-medium text-sm shadow-elevated-card transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            <span>{floatingWhatsApp.label}</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
