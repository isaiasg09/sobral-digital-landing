import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ExternalLink,
  Coffee,
  Scissors,
  Utensils,
  Check,
  ArrowUpRight,
  MessageCircle
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useContent } from '../content/pt';

const ease = [0.22, 1, 0.36, 1];

const iconMap = {
  'cafe-e-prosa': Coffee,
  'gauchos-hair': Scissors,
  'estacao-da-comida': Utensils,
  'dluxo-hair': Scissors
};

const smallSecondary =
  'inline-flex items-center justify-center gap-2 h-9 px-4 rounded-[10px] bg-surface-elevated hover:bg-surface-elevated/70 text-fg text-sm font-medium border border-hairline/10 shadow-inner-glint transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian';

function PortfolioItemCard({ item, index, isFullPage }) {
  const prefersReducedMotion = useReducedMotion();
  const NicheIcon = iconMap[item.id] || ExternalLink;

  return (
    <motion.article
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.4,
        delay: prefersReducedMotion ? 0 : Math.min(index, 5) * 0.05,
        ease
      }}
      className="h-full rounded-2xl bg-surface border border-hairline/10 p-6 flex flex-col justify-between transition-colors hover:border-hairline/20"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-surface-elevated border border-hairline/10 text-fg-muted flex items-center justify-center shrink-0">
              <NicheIcon className="w-4 h-4" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-display font-medium text-lg text-fg leading-tight">
                {item.name}
              </h3>
              <span className="font-mono text-xs text-fg-subtle block mt-1">
                {item.niche}
              </span>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 font-mono text-xs text-fg-subtle shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            No ar
          </span>
        </div>

        <p className="text-sm font-medium text-fg mb-2 leading-snug">
          {item.headline}
        </p>
        <p className="text-sm text-fg-muted leading-relaxed mb-4">
          {item.summary}
        </p>

        <ul className="space-y-2 mb-6">
          {item.highlights.slice(0, isFullPage ? 3 : 2).map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-sm text-fg-muted"
            >
              <Check
                className="w-4 h-4 text-fg-subtle shrink-0 mt-0.5"
                strokeWidth={1.5}
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-hairline/10 flex flex-wrap items-center gap-2">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-1 sm:flex-none ${smallSecondary}`}
        >
          <span>Abrir em nova guia</span>
          <ExternalLink className="w-4 h-4 text-fg-muted" strokeWidth={1.5} />
        </a>

        <a
          href={buildWhatsAppUrl(
            `Olá! Vi o projeto ${item.name} (${item.niche}) no portfólio e quero um site desse nível para o meu negócio.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex-1 sm:flex-none ${smallSecondary}`}
        >
          <MessageCircle className="w-4 h-4 text-fg-muted" strokeWidth={1.5} />
          <span>Quero igual</span>
        </a>
      </div>
    </motion.article>
  );
}

export function PortfolioShowcase({
  onNavigateFullPortfolio,
  isFullPage = false
}) {
  const { portfolio } = useContent();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className={`relative ${
        isFullPage ? 'pt-24 sm:pt-28 md:pt-32 pb-20 md:pb-28' : 'py-20 md:py-28'
      } border-b border-hairline/10`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease }}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <span className="block text-sm text-fg-subtle mb-4">
            {portfolio.eyebrow}
          </span>
          <h2
            id="portfolio-heading"
            className="font-display font-medium text-3xl md:text-4xl lg:text-[2.75rem] tracking-[-0.02em] text-fg leading-[1.1] mb-4"
          >
            {portfolio.h2}
          </h2>
          <p className="text-base md:text-lg text-fg-muted leading-relaxed max-w-2xl">
            {portfolio.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {portfolio.items.map((item, index) => (
            <PortfolioItemCard
              key={item.id}
              item={item}
              index={index}
              isFullPage={isFullPage}
            />
          ))}
        </div>

        {!isFullPage && onNavigateFullPortfolio && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={onNavigateFullPortfolio}
              className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[10px] bg-surface-elevated hover:bg-surface-elevated/70 text-fg font-medium text-[15px] border border-hairline/10 shadow-inner-glint transition-colors active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              <span>{portfolio.viewAllPortfolioCta}</span>
              <ArrowUpRight className="w-4 h-4 text-fg-muted" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
