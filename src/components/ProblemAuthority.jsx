import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { X, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useContent } from '../content/pt';

const EASE = [0.22, 1, 0.36, 1];

export function ProblemAuthority() {
  const { problemAuthority } = useContent();
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 8 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.4, delay: prefersReducedMotion ? 0 : delay, ease: EASE }
  });

  return (
    <section
      id="autoridade"
      aria-labelledby="problem-authority-heading"
      className="relative py-20 md:py-28 border-b border-hairline/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div {...reveal()} className="max-w-3xl mb-12 md:mb-16">
          <h2
            id="problem-authority-heading"
            className="font-display font-medium text-3xl md:text-4xl lg:text-[2.75rem] leading-[1.1] tracking-[-0.02em] text-fg mb-4"
          >
            {problemAuthority.h2}
          </h2>
          <p className="text-base md:text-lg text-fg-muted leading-relaxed max-w-2xl">
            {problemAuthority.subtitle}
          </p>
        </motion.div>

        {/* MOBILE & TABLET (< lg): two stacked blocks */}
        <div className="lg:hidden flex flex-col gap-4">
          {/* Without */}
          <div className="rounded-2xl bg-surface border border-hairline/10 p-5">
            <p className="flex items-center gap-2 text-sm text-fg-subtle mb-2">
              <X className="w-4 h-4 text-danger-muted" strokeWidth={1.5} />
              {problemAuthority.withoutHeader.badge}
            </p>
            <h3 className="font-display font-medium text-lg text-fg-muted mb-1">
              {problemAuthority.withoutHeader.title}
            </h3>
            <p className="text-sm text-fg-subtle leading-relaxed mb-5">
              {problemAuthority.withoutHeader.caption}
            </p>

            <div className="divide-y divide-hairline/10">
              {problemAuthority.pairs.map((pair) => (
                <div key={`mob-without-${pair.id}`} className="py-4 first:pt-0 last:pb-0">
                  <span className="font-mono text-xs text-fg-subtle block mb-1">
                    {pair.dimension}
                  </span>
                  <h4 className="font-medium text-sm text-fg-muted mb-1">
                    {pair.withoutTitle}
                  </h4>
                  <p className="text-sm text-fg-subtle leading-relaxed">
                    {pair.withoutDesc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* With */}
          <div className="rounded-2xl bg-surface-elevated border border-hairline/10 p-5">
            <p className="flex items-center gap-2 text-sm text-fg-muted mb-2">
              <Check className="w-4 h-4 text-accent" strokeWidth={1.5} />
              {problemAuthority.withHeader.badge}
            </p>
            <h3 className="font-display font-medium text-lg text-fg mb-1">
              {problemAuthority.withHeader.title}
            </h3>
            <p className="text-sm text-fg-muted leading-relaxed mb-5">
              {problemAuthority.withHeader.caption}
            </p>

            <div className="divide-y divide-hairline/10 mb-5">
              {problemAuthority.pairs.map((pair) => (
                <div key={`mob-with-${pair.id}`} className="py-4 first:pt-0 last:pb-0">
                  <span className="font-mono text-xs text-fg-subtle block mb-1">
                    {pair.dimension}
                  </span>
                  <h4 className="font-medium text-sm text-fg mb-1">{pair.withTitle}</h4>
                  <p className="text-sm text-fg-muted leading-relaxed">{pair.withDesc}</p>
                </div>
              ))}
            </div>

            <a
              href={buildWhatsAppUrl(
                'Olá! Vi a comparação e quero aplicar o Padrão Sobral Digital no meu negócio.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[10px] bg-accent hover:bg-accent-strong text-accent-ink font-medium text-[15px] shadow-inner-glint transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              <span>Aplicar no meu negócio</span>
            </a>
          </div>
        </div>

        {/* DESKTOP (lg+): side-by-side rows */}
        <motion.div {...reveal(0.05)} className="hidden lg:block">
          {/* Column headers */}
          <div className="grid grid-cols-2 gap-6 mb-6 px-6">
            <div>
              <p className="flex items-center gap-2 text-sm text-fg-subtle mb-2">
                <X className="w-4 h-4 text-danger-muted" strokeWidth={1.5} />
                {problemAuthority.withoutHeader.badge}
              </p>
              <h3 className="font-display font-medium text-lg text-fg-muted mb-1">
                {problemAuthority.withoutHeader.title}
              </h3>
              <p className="text-sm text-fg-subtle leading-relaxed">
                {problemAuthority.withoutHeader.caption}
              </p>
            </div>
            <div>
              <p className="flex items-center gap-2 text-sm text-fg-muted mb-2">
                <Check className="w-4 h-4 text-accent" strokeWidth={1.5} />
                {problemAuthority.withHeader.badge}
              </p>
              <h3 className="font-display font-medium text-lg text-fg mb-1">
                {problemAuthority.withHeader.title}
              </h3>
              <p className="text-sm text-fg-muted leading-relaxed">
                {problemAuthority.withHeader.caption}
              </p>
            </div>
          </div>

          {/* Comparison rows */}
          <div className="flex flex-col gap-4">
            {problemAuthority.pairs.map((pair) => (
              <div key={pair.id} className="grid grid-cols-2 gap-6 items-stretch">
                {/* Without */}
                <div className="rounded-2xl bg-surface border border-hairline/10 p-6">
                  <span className="font-mono text-xs text-fg-subtle block mb-3">
                    {pair.dimension}
                  </span>
                  <h4 className="font-medium text-lg text-fg-muted mb-2">
                    {pair.withoutTitle}
                  </h4>
                  <p className="text-sm text-fg-subtle leading-relaxed">{pair.withoutDesc}</p>
                </div>

                {/* With */}
                <div className="rounded-2xl bg-surface-elevated border border-hairline/10 p-6 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs text-fg-subtle block mb-3">
                      {pair.dimension}
                    </span>
                    <h4 className="font-medium text-lg text-fg mb-2">{pair.withTitle}</h4>
                    <p className="text-sm text-fg-muted leading-relaxed mb-4">{pair.withDesc}</p>
                  </div>

                  <div className="pt-4 border-t border-hairline/10 flex items-center justify-between">
                    <span className="font-mono text-xs text-fg-subtle">Padrão Sobral Digital</span>
                    <a
                      href={buildWhatsAppUrl(
                        `Olá! Quero resolver "${pair.dimension}" no meu negócio com uma página de alta conversão.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-fg hover:text-accent transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>Aplicar no meu negócio</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
