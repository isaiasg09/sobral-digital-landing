import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Lock, Star, CheckCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';
import { useContent } from '../content/pt';
import { ThreeHeroBackground } from './ThreeHeroBackground';

const EASE = [0.22, 1, 0.36, 1];

/** The business owner's WhatsApp receiving a lead from the site: the hero's one moment */
function LeadPhone({ className = '' }) {
  return (
    <div
      className={`w-64 p-2 rounded-[28px] bg-[#0e0d0c] border border-hairline/10 shadow-elevated-card ${className}`}
    >
      <div className="rounded-[20px] bg-obsidian overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 bg-surface-elevated border-b border-hairline/10">
          <div className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-xs font-medium text-fg-muted">
            MC
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-fg leading-tight">Mariana Costa</p>
            <p className="font-mono text-xs text-fg-subtle leading-tight mt-0.5">
              via Google · agora
            </p>
          </div>
        </div>

        <div className="px-3 py-4 space-y-2">
          <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-surface-elevated px-3 py-2">
            <p className="text-[13px] text-fg leading-snug">
              Oi, encontrei vocês no Google. Tem horário hoje à tarde?
            </p>
            <p className="font-mono text-[11px] text-fg-subtle text-right mt-1">14:32</p>
          </div>
          <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-md bg-accent/15 px-3 py-2">
            <p className="text-[13px] text-fg leading-snug">
              Temos às 16h. Posso confirmar para você?
            </p>
            <p className="flex items-center justify-end gap-1 font-mono text-[11px] text-fg-subtle mt-1">
              14:33
              <CheckCheck className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The client's site as it opens from Google */
function SiteWindow() {
  return (
    <div className="rounded-[20px] bg-surface border border-hairline/10 overflow-hidden">
      <div className="flex items-center gap-4 px-4 h-11 border-b border-hairline/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-fg/15" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="inline-flex items-center gap-1.5 h-7 px-3 rounded-md bg-obsidian font-mono text-xs text-fg-muted">
            <Lock className="w-3 h-3 text-fg-subtle" strokeWidth={1.5} />
            suaempresa.com.br
          </div>
        </div>
        <div className="w-[42px]" />
      </div>

      <div className="p-8 pb-24 min-h-[340px]">
        <div className="flex items-center gap-2 pb-4 border-b border-hairline/10">
          <div className="w-7 h-7 rounded-md bg-surface-elevated flex items-center justify-center text-xs font-medium text-fg">
            SE
          </div>
          <span className="text-sm font-medium text-fg">Sua Empresa</span>
          <span className="ml-auto font-mono text-xs text-fg-subtle">Centro · aberto até 20h</span>
        </div>

        <div className="mt-8 max-w-sm">
          <h3 className="text-2xl font-medium text-fg leading-tight tracking-[-0.01em]">
            A escolha nº 1 de quem busca seu serviço na cidade
          </h3>
          <p className="mt-3 text-sm text-fg-muted leading-relaxed">
            Seu espaço, seus serviços e seus preços, com um toque até o WhatsApp.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <span className="inline-flex items-center gap-2 h-9 px-4 rounded-[10px] bg-accent text-accent-ink text-sm font-medium">
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              Agendar no WhatsApp
            </span>
            <span className="inline-flex items-center gap-1 text-sm text-fg-muted tabular-nums">
              <Star className="w-4 h-4 text-fg-muted" strokeWidth={1.5} />
              5,0 no Google
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero({ onNavigatePortfolio }) {
  const { hero } = useContent();
  const prefersReducedMotion = useReducedMotion();
  const rise = (delay) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay, ease: EASE }
  });

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden border-b border-hairline/10"
    >
      <ThreeHeroBackground />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          <motion.div {...rise(0)} className="lg:col-span-6">
            <h1
              id="hero-heading"
              className="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.04] tracking-[-0.03em]"
            >
              <span className="block text-fg">{hero.h1Part1}</span>
              <span className="block text-fg-muted">{hero.h1Shimmer}</span>
            </h1>

            <p className="mt-6 text-lg text-fg-muted leading-relaxed max-w-[36rem]">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[10px] bg-accent hover:bg-accent-strong text-accent-ink font-medium text-[15px] shadow-inner-glint transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                {hero.secondaryCta}
              </a>
              <button
                type="button"
                onClick={onNavigatePortfolio}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[10px] bg-surface-elevated hover:bg-surface-elevated/70 text-fg border border-hairline/10 font-medium text-[15px] transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                {hero.primaryCta}
                <ArrowUpRight className="w-4 h-4 text-fg-muted" strokeWidth={1.5} />
              </button>
            </div>

            <p className="mt-4 font-mono text-xs text-fg-subtle">
              Entrega em 48h · Pensado para celular · Sem mensalidades ocultas
            </p>
          </motion.div>

          <motion.div {...rise(0.08)} className="lg:col-span-6">
            {/* Desktop: the client site with the owner's WhatsApp in front of it */}
            <div className="hidden sm:block relative pr-8 pb-8">
              <SiteWindow />
              <LeadPhone className="absolute right-0 bottom-0" />
            </div>
            {/* Mobile: only the conversation, the part that matters */}
            <LeadPhone className="sm:hidden mx-auto" />
          </motion.div>
        </div>

        {/* Results and figures */}
        <motion.dl
          {...rise(0.16)}
          className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-surface border border-hairline/10"
        >
          {hero.studioMetrics.map((metric, idx) => (
            <div
              key={metric.value}
              className={`p-5 md:p-6 border-hairline/10 ${idx % 2 === 1 ? 'border-l' : ''} ${
                idx > 1 ? 'border-t lg:border-t-0' : ''
              } ${idx === 2 ? 'lg:border-l' : ''}`}
            >
              <dt className="sr-only">{metric.label}</dt>
              <dd className="text-3xl md:text-4xl font-medium text-fg tabular-nums tracking-[-0.02em] leading-none">
                {metric.value}
              </dd>
              <dd className="mt-3 text-sm text-fg-muted leading-snug">{metric.label}</dd>
            </div>
          ))}
        </motion.dl>

        <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-2">
          {hero.floatingBadges.map((badge) => (
            <li key={badge.id} className="flex items-baseline gap-2 text-sm">
              <span className="text-fg">{badge.label}</span>
              <span className="text-fg-subtle">{badge.sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
