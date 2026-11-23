import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useContent } from '../content/pt';

const EASE = [0.22, 1, 0.36, 1];

export function FastTrackProcess() {
  const { process } = useContent();
  const prefersReducedMotion = useReducedMotion();
  const y = prefersReducedMotion ? 0 : 8;

  return (
    <section
      id="processo"
      aria-labelledby="process-heading"
      className="relative py-20 md:py-28 border-b border-hairline/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: EASE }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <span className="block text-sm text-fg-subtle mb-3">
            {process.eyebrow}
          </span>
          <h2
            id="process-heading"
            className="font-display font-medium text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-[-0.02em] text-fg mb-4"
          >
            {process.h2}
          </h2>
          <p className="text-base md:text-lg text-fg-muted leading-relaxed max-w-2xl">
            {process.subtitle}
          </p>
        </motion.div>

        <ol className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {process.steps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.4,
                delay: prefersReducedMotion ? 0 : index * 0.05,
                ease: EASE
              }}
              className="rounded-2xl bg-surface border border-hairline/10 p-6"
            >
              <span className="block font-mono text-xs text-fg-subtle tabular-nums mb-6">
                {step.number}
              </span>
              <h3 className="font-display font-medium text-lg text-fg mb-2">
                {step.title}
              </h3>
              <p className="text-sm md:text-base text-fg-muted leading-relaxed">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>

        <motion.div
          initial={{ opacity: 0, y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mt-12 md:mt-16 rounded-[20px] bg-surface border border-hairline/10 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="max-w-2xl">
            <h3 className="font-display font-medium text-2xl text-fg mb-2">
              {process.finalCta.title}
            </h3>
            <p className="text-sm md:text-base text-fg-muted leading-relaxed">
              {process.finalCta.subtitle}
            </p>
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[10px] bg-accent hover:bg-accent-strong text-accent-ink font-medium text-[15px] shadow-inner-glint transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian shrink-0"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            <span>{process.finalCta.buttonText}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
